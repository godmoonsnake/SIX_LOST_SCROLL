@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1 || (echo Install Node.js 22 or 24 first. & pause & exit /b 1)
where pwsh.exe >nul 2>&1 || (echo Install PowerShell 7 first. & pause & exit /b 1)
if not exist "Nalanda Edition\SixLostScrolls.exe" (echo Extract beside the Windows game folder. & pause & exit /b 1)
node measure.cjs check
if errorlevel 1 (echo No usable discharge reading. & pause & exit /b 1)
echo Six 15-minute Hampi trials will run offline. Do not switch apps or plug in AC during the test.
echo A = automatic device, C = CPU, G = eligible Intel integrated GPU, N = eligible Intel NPU, Q = cancel.
choice /c ACGNQ
if errorlevel 5 exit /b 0
set "device=Auto"
if errorlevel 2 set "device=CPU"
if errorlevel 3 set "device=GPU"
if errorlevel 4 set "device=NPU"
node measure.cjs battery "Nalanda Edition\SixLostScrolls.exe" "%device%"
pause
