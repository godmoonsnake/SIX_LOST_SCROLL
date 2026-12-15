@echo off
setlocal
cd /d "%~dp0"
set "SCROLLS_LOCAL_HINTS=0"
set "SCROLLS_PROOF_OFFLINE=1"
set "SCROLLS_PROOF_DEVICE="
set "SCROLLS_DIAGNOSTICS=log"
start "" "Nalanda Edition\SixLostScrolls.exe" "--user-data-dir=%LOCALAPPDATA%\Leathmind\i7-Offline"
endlocal
