"""Build an installable Chromium archive from an explicit file list."""
import json
import os
import re
import sys
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / 'manifest.json').read_text('utf-8'))
version = manifest['version']
assert re.fullmatch(r'\d+\.\d+\.\d+', version)
if os.getenv('GITHUB_REF_TYPE') == 'tag':
    assert os.environ['GITHUB_REF_NAME'] == 'v' + version
files = [
    'manifest.json', 'content.js', 'background.js', 'telegram.js',
    'center.html', 'center.css', 'center.js', 'modules/core.js',
    'modules/desk.js', 'modules/network.js', 'modules/publications.js', 'modules/catalog.js',
    'modules/sources.js', 'modules/discovery.js',
    'README.md', 'CHANGELOG.md', 'LICENSE', 'ArtSaver-Convert-7.py'
]
for key in (manifest['options_page'], manifest['background']['service_worker']):
    assert key in files
for script in manifest['content_scripts']:
    assert set(script['js']).issubset(files)
assert version in (root / 'RELEASE.md').read_text('utf-8')
target = Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist'
target.mkdir(parents=True, exist_ok=True)
archive = target / ('Universal-Art-Saver-' + version + '.zip')
with ZipFile(archive, 'x') as out:
    for name in files:
        raw = (root / name).read_bytes().replace(b'\r\n', b'\n')
        info = ZipInfo(name, (2026, 1, 1, 0, 0, 0))
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        out.writestr(info, raw, ZIP_DEFLATED, compresslevel=9)
with ZipFile(archive) as z:
    assert not z.testzip() and z.namelist()==files
print(archive.name, len(files), 'files')
