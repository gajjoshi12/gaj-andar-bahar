@echo off

REM ===== EDIT THESE =====
set PYTHON_DIR=E:\new\Casino--Andar-Bahar
set NODE_DIR=E:\new\Casino--Andar-Bahar\webchat-app
set URL=http://localhost:3000
REM =====================

cd /d "%PYTHON_DIR%"
start cmd /k python server.py

timeout /t 5 /nobreak >nul

cd /d "%NODE_DIR%"
start cmd /k npm run dev

timeout /t 5 /nobreak >nul

start msedge --start-fullscreen "%URL%"

:WAIT
timeout /t 2 >nul
tasklist | find /i "msedge.exe" >nul
if errorlevel 1 goto END
goto WAIT

:END
taskkill /IM node.exe /F >nul 2>&1
taskkill /IM python.exe /F >nul 2>&1
exit
