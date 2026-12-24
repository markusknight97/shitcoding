@echo off
setlocal
cd /d "%~dp0"
node --version >nul 2>&1
if errorlevel 1 (
  echo Potrzebny jest Node.js 22 lub nowszy, tak jak do budowania paczek.
  pause
  exit /b 1
)
echo.
echo 1 - Testuj aktualny kod zrodlowy. Po zapisaniu zmian odswiez strone.
echo 2 - Testuj najnowszy gotowy ZIP Cloudflare, bez jego publikowania.
echo.
choice /C 12 /N /M "Wybierz 1 lub 2: "
if errorlevel 2 (
  node "%~dp0narzedzia-pages\preview.cjs" --package
) else (
  node "%~dp0narzedzia-pages\preview.cjs" --source
)
pause
