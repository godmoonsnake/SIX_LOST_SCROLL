@echo off
setlocal
cd /d "%~dp0"
if exist "Six Lost Scrolls\Launchpad.exe" goto ready
echo Preparing the offline game. Please wait...
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $z=Join-Path $pwd 'releases\R8.zip'; $out=[IO.File]::Create($z); try {foreach($n in 1..9){$s=[IO.File]::OpenRead((Join-Path $pwd ('releases\R8.part{0:D2}' -f $n))); try{$s.CopyTo($out)}finally{$s.Dispose()}}}finally{$out.Dispose()}; $infile=[IO.File]::OpenRead($z);try{$hash=[BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($infile)).Replace(([char]45).ToString(),[string]::Empty)}finally{$infile.Dispose()}; if($hash -ne '700A1D59067F015A61FFB6CD286362FAA57E47524D9A1EF67BE1689C86CBF3CE'){throw 'Incomplete download. Extract the complete repository again.'}; [void][Reflection.Assembly]::LoadWithPartialName('System.IO.Compression.FileSystem'); $stage=Join-Path $pwd ('setup-'+[Guid]::NewGuid());[IO.Compression.ZipFile]::ExtractToDirectory($z,$stage);Move-Item -LiteralPath (Join-Path $stage 'Six Lost Scrolls') -Destination $pwd.Path;Remove-Item -LiteralPath $stage;Remove-Item -LiteralPath $z"
if errorlevel 1 goto failed
:ready
if not exist "Six Lost Scrolls\Game\resources\app.asar" goto failed
if not exist "Six Lost Scrolls\Game\resources\chotu\model\openvino_model.bin" goto failed
if /i "%~1"=="--prepare" exit /b 0
start "" "%~dp0Six Lost Scrolls\Launchpad.exe"
exit /b 0
:failed
echo Setup failed. Extract the complete download into a short writable folder such as C:\Games and retry.
if /i not "%~1"=="--prepare" pause
exit /b 1

