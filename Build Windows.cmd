@echo off
setlocal
cd /d "%~dp0"
if not exist "Nalanda Edition\SixLostScrolls.exe" (
  echo Extract the R3 ZIP and copy its Game folder to "Nalanda Edition" here first.
  exit /b 1
)
node NalandaSource\build.cjs || exit /b 1
for %%F in (coach.json observations.json rank.cjs story.json lessons.json package.json package-lock.json) do copy /Y "chotu\%%F" "Nalanda Edition\resources\chotu\%%F" >nul || exit /b 1
if not exist "Six Lost Scrolls" mkdir "Six Lost Scrolls"
"%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 /win32icon:NalandaSource\launch.ico /resource:NalandaSource\launch.png,Courtyard /out:"Six Lost Scrolls\Launchpad.exe" /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:Microsoft.CSharp.dll NalandaSource\Launchpad.cs || exit /b 1
copy /Y "docs\START HERE.txt" "Six Lost Scrolls\START HERE.txt" >nul || exit /b 1
copy /Y "docs\Judge Desk.html" "Six Lost Scrolls\Judge Desk.html" >nul || exit /b 1
robocopy "Nalanda Edition" "Six Lost Scrolls\Game" /E /R:1 /W:1 /NFL /NDL /NJH /NJS
if errorlevel 8 exit /b 1
echo Ready. Run "Six Lost Scrolls\Launchpad.exe".
exit /b 0
