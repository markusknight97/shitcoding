@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0narzedzia-pages\Zbuduj-pages.ps1" %*
if errorlevel 1 echo BLAD: sprawdz komunikat powyzej; nie wysylaj niekompletnej paczki.
pause
