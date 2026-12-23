@echo off
echo Starting Node.js Server...
echo.
start "" node server.js
echo.
echo Server is starting...
timeout /t 3 /nobreak >nul
echo Opening browser...
start http://localhost:3005
echo Server started and browser opened!
pause
