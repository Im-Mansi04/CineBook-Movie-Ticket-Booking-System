@echo off
setlocal
cd /d "%~dp0"
if not exist "backend\node_modules" (
  echo Dependencies are not installed. Running setup first...
  call setup.bat
)
if not exist "backend\.env" copy "backend\.env.example" "backend\.env" >nul
start "CineBook Backend" cmd /k "cd /d ""%~dp0backend"" ^&^& npm run dev"
timeout /t 2 /nobreak >nul
start "CineBook Frontend" cmd /k "cd /d ""%~dp0frontend"" ^&^& npm run dev"
echo.
echo Open http://localhost:5173 after both servers start.
echo First run only: configure backend\.env and run npm run seed in backend.
