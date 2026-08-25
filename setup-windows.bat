@echo off
echo ==========================================
echo DevFolio - Angular Bootstrap Setup
echo ==========================================
echo.
echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo.
  echo npm install failed. Check the error above.
  pause
  exit /b 1
)
echo.
echo Starting Angular development server...
call npm start
