@echo off
setlocal
cd /d "%~dp0"
start "CineBook Backend" cmd /k "cd /d ""%~dp0backend"" ^&^& npm run dev"
timeout /t 2 /nobreak >nul
start "CineBook Frontend" cmd /k "cd /d ""%~dp0frontend"" ^&^& npm run dev"
echo CineBook starting. Open http://localhost:5173
