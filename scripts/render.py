#!/usr/bin/env python3
"""Build a tutorial from the two native projects. No previous MOV or MP4 is an input."""

import argparse
import json
import shutil
import struct
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TICKS_PER_FRAME = 254_016_000_000 // 30
PRESET = "Match Source – Adaptive High Bitrate"
SETTINGS = {
    "adaptiveBitrate": None,
    "bitrateKbps": 20_000,
    "maxBitrateKbps": 30_000,
    "bitrateMode": "vbr1Pass",
}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def source(folder, name):
    """Only copy source files within this checkout, never media from another project."""
    path = folder / name
    require(not Path(name).is_absolute() and path.resolve().is_relative_to(ROOT),
            f"Nicht portabler Quellpfad: {name}")
    require(path.is_file(), f"Quelle fehlt: {path}")
    return path.resolve()


def inspect(folder):
    stem = folder.name[:8]
    ec = folder / (stem + ".ecproj")
    fc = folder / (stem + ".fcproj")
    effects = json.loads(ec.read_text(encoding="utf-8"))
    edit = json.loads(fc.read_text(encoding="utf-8"))["project"]["items"]
    sources = {ec, fc}
    for item in effects["items"].values():
        image = item["kind"]
        if image["type"] != "Footage":
            continue
        path = source(folder, image["path"])
        with path.open("rb") as file:
            header = file.read(24)
        require(header.startswith(b"\x89PNG\r\n\x1a\n"), f"PNG fehlt oder ist defekt: {path}")
        require(struct.unpack(">II", header[16:]) == (image["width"], image["height"]),
                f"Bildgröße stimmt nicht mit EffectCraft überein: {path}")
        sources.add(path)

    queue = {}
    for job in effects["render_queue"]:
        out = job["output"]
        path = Path(out["output"])
        require(path.parent == Path("media") and path.suffix == ".mov" and
                path not in queue and out["format"] == "ProRes" and job["render"] and
                job["status"] == "Queued" and not job.get("extra_outputs"),
                f"Ungültiger oder inaktiver Renderauftrag: {path}")
        span = job["settings"]["time_span"]
        comp = effects["items"][str(job["comp"])]["kind"]
        if span["kind"] == "Custom":  # Folge 01 includes separate transition clips.
            ticks = span["end"] - span["start"]
        elif span["kind"] == "WorkArea":
            start, end = comp["work_area"]
            ticks = end - start
        else:
            raise ValueError(f"Unbekannter Zeitbereich: {span}")
        frames, remainder = divmod(ticks, TICKS_PER_FRAME)
        require(frames > 0 and not remainder, f"Ungültige Bilddauer: {path}")
        queue[path] = frames

    def media(clip):
        return edit[str(clip["item"])]["kind"]["Media"]["media"]["File"]["path"]

    sequence, = [v["kind"]["Sequence"] for v in edit.values() if "Sequence" in v["kind"]]
    track, = sequence["video_tracks"]
    require(len(track["items"]) == len(queue) > 0, f"Schnitt und Renderliste weichen ab: {fc}")
    ticks = 0
    for clip, (path, frames) in zip(track["items"], queue.items()):
        require(Path(media(clip)) == path and clip["duration"] == frames * TICKS_PER_FRAME
                and clip["start"] == ticks and not clip["source_in"] and clip["enabled"],
                f"FilmCraft-Schnitt stimmt nicht mit Renderauftrag überein: {path}")
        ticks += clip["duration"]
    require(len(sequence["audio_tracks"]) == 3, f"Tonspuren fehlen: {fc}")
    for track in sequence["audio_tracks"]:
        clip, = track["items"]
        path = source(folder, media(clip))
        with path.open("rb") as file:
            header = file.read(12)
        require(header[:4] == b"RIFF" and header[8:] == b"WAVE",
                f"WAV fehlt oder enthält einen Git-LFS-Zeiger: {path}")
        require(clip["duration"] == ticks and not clip["start"] and clip["enabled"],
                f"Tonspur passt nicht zur Videolänge: {path}")
        sources.add(path)
    return sources, queue


def cli(tool, sandbox):
    name = tool + "-cli"
    if shutil.which(name):
        return [name]
    if shutil.which("flatpak"):
        return ["flatpak", "run", "--unshare=network", f"--filesystem={sandbox}",
                f"--command={name}", f"ai.storyteller.{tool}"]
    raise ValueError(f"{name} nicht gefunden. Bitte die CLI oder das Flatpak installieren.")


def verify(path, frames):
    data = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(path)], text=True
    )
    streams = json.loads(data)["streams"]
    video, = [s for s in streams if s["codec_type"] == "video"]
    movie = path.suffix == ".mp4"
    require(video["codec_name"] == ("h264" if movie else "prores")
            and (video["width"], video["height"]) == (1920, 1080)
            and video["avg_frame_rate"] == "30/1" and int(video["nb_frames"]) == frames,
            f"Falsches Videoformat oder Bildzahl: {path}")
    if movie:
        audio, = [s for s in streams if s["codec_type"] == "audio"]
        require(audio["codec_name"] == "aac" and audio["sample_rate"] == "48000"
                and audio["channels"] == 2 and abs(float(audio["duration"]) - frames / 30) < 0.05,
                f"Tonspur ist unvollständig oder im falschen Format: {path}")


def render(folder, sources, queue, args):
    stem = folder.name[:8]
    total = sum(queue.values())
    print(f"{folder.name} · {len(queue)} MOVs · {total} Bilder", flush=True)
    if args.check:
        return
    movie = Path(stem + ".mp4")
    dest = args.output.resolve() / folder.name
    if args.verify:
        if not args.mp4_only:
            for path, frames in queue.items():
                verify(dest / path, frames)
        verify(dest / movie, total)
        return
    outputs = [movie] if args.mp4_only else [*queue, movie]
    if not args.replace:
        for path in outputs:
            require(not (dest / path).exists(), f"Existiert bereits: {dest / path} (Option --replace)")
    dest.mkdir(parents=True, exist_ok=True)
    # Isolate all inputs, including the shared ../seriengrafik files. Failures must not
    # leave half-written projects, stale clips or a truncated replacement for a good MP4.
    started = time.monotonic()
    with tempfile.TemporaryDirectory(prefix=".render-", dir=dest) as tmp:
        sandbox = Path(tmp)
        stage = sandbox / folder.name
        for path in sources:
            copied = sandbox / path.relative_to(ROOT)
            copied.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(path, copied)
        (stage / "media").mkdir()
        subprocess.run([*cli("effectcraft", sandbox), "--project", str(stage / (stem + ".ecproj")),
                        "render", "--queue", "--progress"], cwd=stage, check=True)
        for path, frames in queue.items():
            verify(stage / path, frames)
        subprocess.run([*cli("filmcraft", sandbox), "--project", str(stage / (stem + ".fcproj")),
                        "export", str(stage / movie), "--preset", PRESET,
                        "--gpu-rendering", "off", "--range", "entire", "--settings", json.dumps(SETTINGS)],
                       cwd=stage, check=True)
        verify(stage / movie, total)
        for path in outputs:
            (dest / path).parent.mkdir(exist_ok=True)
            (stage / path).replace(dest / path)
    print(f"Fertig in {time.monotonic()-started:.1f} s · {dest / movie}", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("episodes", nargs="*", type=int, help="Folgennummern, ohne Angabe alle")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--check", action="store_true", help="Nur Quellmedien und Schnittzeiten prüfen")
    mode.add_argument("--verify", action="store_true", help="Alle vorhandenen MOVs und MP4s prüfen")
    parser.add_argument("--mp4-only", action="store_true", help="Nur MP4 behalten bzw. prüfen")
    parser.add_argument("--replace", action="store_true", help="Geprüfte Ausgaben lokal ersetzen")
    parser.add_argument("--output", type=Path, default=ROOT, help="Zielordner mit Unterordner pro Folge")
    args = parser.parse_args()
    folders = {int(p.name[6:8]): p for p in sorted(ROOT.glob("folge-[0-9][0-9]-*/"))}
    selected = args.episodes or list(folders)
    require(selected and set(selected) <= folders.keys(), "Unbekannte oder fehlende Folgennummer")
    plans = [(folders[n], *inspect(folders[n])) for n in dict.fromkeys(selected)]
    for folder, sources, queue in plans:
        render(folder, sources, queue, args)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, KeyError, OSError, subprocess.CalledProcessError) as error:
        sys.exit(f"Fehler beim Rendern: {error}")
