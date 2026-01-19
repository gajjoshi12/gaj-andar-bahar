@echo off
echo Starting Casino Andar Bahar Application...
echo.

REM Set the project directory
set PROJECT_DIR=C:\Users\Gaming\Desktop\Casino--Andar-Bahar

REM Start Python server in a new window
echo Starting Python Server...
start "Python Server" cmd /k "cd /d %PROJECT_DIR% && python server.py"

REM Wait a moment for the server to initialize
timeout /t 2 /nobreak > nul

REM Start Node app in a new window
echo Starting Node App...
start "Node App" cmd /k "cd /d %PROJECT_DIR%\webchat-app && npm run dev"

echo.
echo Both servers are starting!
echo - Python server running on port 6789
echo - Node app running on port 3000
echo.
echo You can close this window.
timeout /t 5
