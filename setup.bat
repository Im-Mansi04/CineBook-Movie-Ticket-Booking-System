@echo off
setlocal
cd /d "%~dp0"
echo ======================================
echo   CineBook - First Time Setup
echo ======================================
if not exist "backend\.env" (
  copy "backend\.env.example" "backend\.env" >nul
  echo Created backend\.env from template.
  echo Please edit backend\.env and add your MongoDB URI and admin credentials.
)
echo Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 goto failed
cd ..\frontend
echo Installing frontend dependencies...
call npm install
if errorlevel 1 goto failed
cd ..
echo.
echo Setup finished. Next steps:
echo 1. Edit backend\.env
echo 2. Run: cd backend ^&^& npm run seed
echo 3. Start the app using RUN-ME.bat
pause
exit /b 0
:failed
echo Setup failed. Check your internet connection and Node.js/npm installation.
pause
exit /b 1
