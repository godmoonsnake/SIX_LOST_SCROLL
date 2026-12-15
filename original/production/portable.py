"""Build and verify the Windows x64 distribution from the Forge output."""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZIP_DEFLATED
import json, sys
from urllib.parse import unquote
root = Path(__file__).resolve().parents[1]
version = json.loads((root/'package.json').read_text())['version']
src = root/'out/The Six Lost Scrolls-win32-x64'
out = root/'out/make/squirrel.windows/x64'
setup = out/'SixLostScrolls-Setup.exe'
full = out/f'SixLostScrolls-{version}-full.nupkg'
dest = root/f'out/SixLostScrolls-{version}-Portable-x64.zip'
files = sorted(f for f in src.rglob('*') if f.is_file())
def digest(f):
    with f.open('rb') as s:
        return sha256_stream(s)
def sha256_stream(s):
    h=sha256()
    for b in iter(lambda:s.read(1048576), b''): h.update(b)
    return h.hexdigest()
def require(condition,message):
    if not condition: raise RuntimeError(message)
require(setup.is_file() and (src/'resources/chotu/model/openvino_model.bin').is_file(),'Build the full release with local hints first')
hashes={f.relative_to(src).as_posix():digest(f) for f in files}
with ZipFile(full) as package:
    members = {unquote(k): k for k in package.namelist()}
    common = 0
    for name, expected in hashes.items():
        if name in ('version','LICENSES.chromium.html') and 'lib/net45/'+name not in members:
            print('Portable-only metadata',name)
            continue
        with package.open(members['lib/net45/'+name]) as f:
            require(sha256_stream(f)==expected,name+' differs from the installer package')
        common += 1
print('Verified',common,'common files')
launcher='@echo off\r\nsetlocal\r\nstart "" "%~dp0SixLostScrolls.exe" "--user-data-dir=%~dp0PlayerData"\r\n'
guide=f"""THE SIX LOST SCROLLS  {version}   |   Portable for Windows x64

Extract the entire ZIP into a short, writable local path such as C:\\Games.
Open the Scrolls folder and double-click Play Portable.cmd.
Keep all files together. Launching SixLostScrolls.exe directly uses the normal
Windows game profile and may share saves with an installed copy.

Play Portable.cmd keeps your settings and saves in Scrolls\\PlayerData.
Close the game before moving it or backing up your data. For an upgrade, extract
to a new folder and copy your PlayerData there. Keep a backup before removing
the old folder. No installation or separate model download is needed.

Music and local Chotu hints are included. Leave Online hints off for offline
play. External Heritage Card links need internet access.
For a demo, choose Demo on the title screen. Select Canvas quality before
starting. For lower-powered integrated graphics, try LOW.

Unsigned release. Compare the ZIP hash with the supplied SHA-256 list.
"""
extra={'Play Portable.cmd':launcher.encode('ascii'),'Read me.txt':guide.replace('\n','\r\n').encode('utf-8')}
with ZipFile(dest,'w',ZIP_DEFLATED,compresslevel=4) as z:
    for f in files:z.write(f,'Scrolls/'+f.relative_to(src).as_posix())
    for k,b in extra.items():z.writestr('Scrolls/'+k,b)
check={**hashes,**{k:sha256(b).hexdigest() for k,b in extra.items()}}
with ZipFile(dest) as z:
    require(len(z.namelist())==len(check),'Unexpected ZIP entries')
    for k,h in check.items():
        with z.open('Scrolls/'+k) as f:require(sha256_stream(f)==h,k)
if len(sys.argv)>1:
    where=Path(sys.argv[1]).resolve()
    require(not where.exists(),'Extraction folder already exists')
    with ZipFile(dest) as z:z.extractall(where)
    for k,h in check.items():require(digest(where/'Scrolls'/k)==h,k)
print('ZIP integrity verified',len(check),dest.stat().st_size,'bytes, extracted',sum(f.stat().st_size for f in files)+sum(map(len,extra.values())))
print('SHA256',digest(dest))

