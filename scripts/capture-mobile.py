"""Reproduce the mobile frames with Flutter's widget test renderer."""

import argparse
import os
import pathlib
import shutil
import struct
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
SCENES = {
    'folge-01-erklaervideo': ((1280, 2856), ['15-android-app-lesen']),
    'folge-17-app-rundgang': ((828, 1700), [
        '01-lesen', '02-buch-und-kapitel', '03-tabs', '04-suchen',
        '05-wortstudie', '06-notizen', '07-filter',
    ]),
    'folge-18-eink-reader': ((1320, 1800), [
        '01-lesen-hell', '02-mehr', '03-darstellung', '04-eink-aktiv',
        '05-lesen-eink', '06-leseschrift', '07-textdarstellung',
    ]),
    'folge-20-leseplan-app': ((828, 1700), [
        '03-mehr', '04-plaene', '05-abschnitte', '06-johannes', '07-details', '08-gelesen',
    ]),
    'folge-21-lesetag-nachholen': ((828, 1700), ['09-verlauf']),
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('app', type=pathlib.Path, help='Pfad zum Flutter-Checkout')
    parser.add_argument('--offline', action='store_true', help='Nur Pakete aus dem lokalen Cache verwenden')
    parser.add_argument('--output', type=pathlib.Path, default=ROOT, help='Alternativer Stammordner zur Kontrolle')
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix='akribos-mobile-') as scratch:
        project = pathlib.Path(scratch)
        for folder in ('lib', 'assets', 'test/fixtures'):
            shutil.copytree(args.app / folder, project / folder)
        for filename in ('pubspec.yaml', 'pubspec.lock'):
            shutil.copy2(args.app / filename, project)
        # The Flutter test engine substitutes Ahem blocks for the implicit
        # Android system font on Chip labels. Resolve that one implicit
        # family in the disposable copy. No product file is ever written.
        theme = project / 'lib/theme/akribos_theme.dart'
        marker = '    chipTheme: ChipThemeData('
        text = theme.read_text(encoding='utf-8')
        if text.count(marker) != 1:
            raise RuntimeError('Das Chip-Theme hat sich geändert. Bitte die Systemschrift prüfen.')
        start = text.index('labelStyle: TextStyle(', text.index(marker)) + len('labelStyle: TextStyle(')
        if 'fontFamily:' not in text[start:text.index(')', start)]:
            theme.write_text(text[:start] + "fontFamily: 'Roboto'," + text[start:], encoding='utf-8')
        # Keep the seven-day history on the same Saturday as the browser demo.
        # Only the disposable test application receives the fixed clock.
        history = project / 'lib/features/reading_plan_preview/reading_history.dart'
        text = history.read_text(encoding='utf-8')
        current_time = 'final now = DateTime.now();'
        if text.count(current_time) != 1:
            raise RuntimeError('Die Uhr für den Leseverlauf muss neu geprüft werden.')
        history.write_text(text.replace(current_time, 'final now = DateTime(2026, 12, 19, 10, 12);'),
                           encoding='utf-8')
        flutter = pathlib.Path(shutil.which('flutter')).resolve().parent.parent
        for weight in ('Regular', 'Medium'):
            shutil.copy2(flutter / f'engine/src/flutter/txt/third_party/fonts/Roboto-{weight}.ttf', project)
        shutil.copy2(ROOT / 'scripts/capture-mobile.json', project)
        shutil.copy2(ROOT / 'scripts/capture-mobile.dart', project / 'test/capture_test.dart')
        subprocess.run(['flutter', '--suppress-analytics', 'pub', 'get', '--enforce-lockfile',
                        *(['--offline'] if args.offline else [])], cwd=project, check=True)
        subprocess.run(['flutter', '--suppress-analytics', 'test', '--no-pub',
                        'test/capture_test.dart', '--reporter', 'expanded'], cwd=project, check=True,
                       env={**os.environ, 'TZ': 'Europe/Berlin'})
        outputs = []
        for episode, (size, scenes) in SCENES.items():
            for scene in scenes:
                image = project / f'{episode[6:8]}-{scene}.png'
                with image.open('rb') as stream:
                    header = stream.read(24)
                if not header.startswith(b'\x89PNG\r\n\x1a\n') or struct.unpack('>II', header[16:24]) != size:
                    raise ValueError(f'Falsche PNG-Abmessungen für {episode} / {scene}')
                outputs.append((image, args.output / episode / 'screenshots' / f'{scene}.png'))
        for source, target in outputs:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)
        print(f'{len(outputs)} App-Aufnahmen unter {args.output}')


if __name__ == '__main__':
    main()
