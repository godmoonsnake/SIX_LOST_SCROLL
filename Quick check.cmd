@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1 || (echo Node.js 22 or 24 is required for automation only. & pause & exit /b 1)
node check.cjs
pause
