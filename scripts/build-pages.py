#!/usr/bin/env python3
"""Sync root source assets to dist/ (with --sync) and build GitHub Pages _site/ copy."""
from pathlib import Path
import re
import shutil
import sys

BASE = '/matematikon-5/'
ROOT = Path('.')
SOURCE = Path('dist')
DEST = Path('_site')
ASSET_EXTS = {'.html', '.js', '.css', '.svg', '.png', '.webmanifest'}
REWRITE_EXTS = {'.html', '.js', '.css'}
ASSET_PATTERN = re.compile(
    r'''(?P<quote>["'`])/(?P<name>[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:html|js|css|svg|png|webmanifest))(?=[?"'`#])'''
)


def sync_root_to_dist() -> int:
    SOURCE.mkdir(exist_ok=True)
    root_files = {
        p.name: p for p in ROOT.iterdir()
        if p.is_file() and p.suffix in ASSET_EXTS
    }
    for existing in list(SOURCE.iterdir()):
        if existing.is_file() and existing.name not in root_files:
            existing.unlink()
    for name, src in sorted(root_files.items()):
        shutil.copy2(src, SOURCE / name)
    return len(root_files)


def main() -> None:
    if '--sync' in sys.argv:
        synced = sync_root_to_dist()
        print(f'Synced {synced} source files from root -> dist/')

    if not (SOURCE / 'index.html').is_file():
        sys.exit('Missing dist/index.html')
    if DEST.exists():
        shutil.rmtree(DEST)
    shutil.copytree(SOURCE, DEST)
    audio_src = ROOT / 'audio'
    audio_count = 0
    if audio_src.is_dir():
        shutil.copytree(audio_src, DEST / 'audio')
        audio_count = sum(1 for p in (DEST / 'audio').rglob('*.mp3'))
    filenames = {path.name for path in SOURCE.iterdir() if path.is_file()}
    changed = 0
    for file in DEST.iterdir():
        if file.suffix not in REWRITE_EXTS:
            continue
        original = file.read_text(encoding='utf-8')

        def rewrite(match: re.Match) -> str:
            if match.group('name') in filenames:
                return match.group('quote') + BASE + match.group('name')
            return match.group(0)

        output = ASSET_PATTERN.sub(rewrite, original)
        output = output.replace('href="/"', f'href="{BASE}"')
        output = output.replace("location.replace('/')", f"location.replace('{BASE}')")
        if output != original:
            changed += 1
        file.write_text(output, encoding='utf-8')

    (DEST / '.nojekyll').write_text('', encoding='utf-8')
    problems = []
    for file in DEST.iterdir():
        if file.suffix not in REWRITE_EXTS:
            continue
        content = file.read_text(encoding='utf-8')
        if 'href="/"' in content or "location.replace('/')" in content:
            problems.append(f'{file.name}: unconverted home navigation')
        for match in ASSET_PATTERN.finditer(content):
            if match.group('name') in filenames:
                problems.append(f'{file.name}: root-local asset {match.group(0)}')
        for match in re.finditer(r'/matematikon-5/([a-zA-Z0-9._-]+\.(?:html|js|css|svg|png|webmanifest))', content):
            if match.group(1) not in filenames:
                problems.append(f'{file.name}: missing asset {match.group(1)}')
    if problems:
        sys.exit('\n'.join(problems))
    if len([p for p in DEST.iterdir() if p.is_file()]) != len(filenames) + 1:
        sys.exit('Unexpected published file count')
    print(f'GitHub Pages build OK: {len(filenames)} source files, {changed} rewritten files, {audio_count} audio clips')


if __name__ == '__main__':
    main()
