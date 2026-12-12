#!/usr/bin/env python3
"""Check that the tracked tutorials are self-contained and have no video exports."""

import json
import re
import struct
import subprocess
import sys
from pathlib import Path

from render import ROOT, inspect

VIDEO = {".mov", ".mp4", ".m4v", ".webm", ".mkv", ".avi", ".ogv", ".mpeg",
         ".mpg", ".mxf", ".flv", ".mts", ".m2ts", ".3gp", ".wmv", ".vob"}
POINTER = b"version https://git-lfs.github.com/spec/v1"


def check():
    index = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT)
    tracked = {ROOT / name for name in index.decode().split("\0") if name}
    problems = []
    for path in sorted(tracked):
        if path.suffix.lower() in VIDEO:
            problems.append(f"Video im Git-Index: {path.relative_to(ROOT)}")
        with path.open("rb") as f:
            if f.read(len(POINTER)) == POINTER:
                problems.append(f"LFS-Zeiger: {path.relative_to(ROOT)}")

    folders = {ROOT / name for name in re.findall(
        r"\((folge-\d\d-[^/)]+)/README\.md\)", (ROOT / "README.md").read_text())}
    projects = {p.parent for p in tracked if p.suffix == ".fcproj"}
    if not folders or folders != projects:
        problems.append("Folgenliste und FilmCraft-Projekte stimmen nicht überein.")
    for folder in sorted(projects):
        sources, _ = inspect(folder)
        sources.update([folder / "README.md", folder / "youtube-thumbnail.jpg",
                        folder / "voiceover/untertitel.srt"])
        if not folder.name.startswith("folge-01-"):
            spec = folder / "episode.json"
            sources.add(spec)
            for scene in json.loads(spec.read_text())["scenes"]:
                image = folder / scene["image"]
                sources.add(image)
                if scene.get("point"):
                    with image.open("rb") as f:
                        width, height = struct.unpack(">II", f.read(24)[16:])
                    x, y = scene["point"]
                    if not (0 <= x < width and 0 <= y < height):
                        problems.append(f"Klickpunkt außerhalb des Bildes: {image}")
        for missing in sorted(sources - tracked):
            problems.append(f"Quelle fehlt im Git-Index: {missing.relative_to(ROOT)}")

    if problems:
        sys.exit("\n".join(problems))
    print(f"{len(projects)} Folgen mit lokalen Quellen, keine Videodateien oder LFS-Zeiger.")


if __name__ == "__main__":
    check()
