@echo off
title Lohith portfolio - keep this window open
cd /d "%~dp0"
set "PY=%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
if not exist "%PY%" set "PY=python"
echo.
echo   Your site:  http://localhost:5173
echo   Keep this window open. Close it to stop the site.
echo.
start "" /min cmd /c "ping -n 3 127.0.0.1 >nul & start http://localhost:5173/"
"%PY%" -m http.server 5173 --bind 127.0.0.1
echo.
echo   The server stopped. If there is an error above, send it to Claude.
pause
