@echo off
setlocal
set "SCROLLS_LOCAL_HINTS=1"
set "SCROLLS_PROOF_OFFLINE=1"
start "" "%~dp0Nalanda Edition\SixLostScrolls.exe" "--user-data-dir=%LOCALAPPDATA%\Leathmind\Part11Review"
endlocal
