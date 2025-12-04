@echo off
title BitNexus Prototype Startup
color 0A

echo ========================================
echo   BitNexus Prototype Startup Script
echo ========================================
echo.

REM Get the script directory
set SCRIPT_DIR=%~dp0
set SERVER_DIR=%SCRIPT_DIR%
set APP_DIR=%SCRIPT_DIR%..

REM Check if server dependencies are installed
cd /d "%SERVER_DIR%"
if not exist "node_modules" (
    echo [ERROR] Server dependencies not found!
    echo Installing server dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install server dependencies!
        pause
        exit /b 1
    )
)

REM Check if app dependencies are installed
cd /d "%APP_DIR%"
if not exist "node_modules" (
    echo [WARNING] React app dependencies not found!
    echo Installing React app dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install React app dependencies!
        pause
        exit /b 1
    )
)

REM Change to server directory
cd /d "%SERVER_DIR%"

echo [1/4] Starting BitNexus Server on port 3001...
start "BitNexus Server" cmd /k "title BitNexus Server && npm run dev"
timeout /t 3 /nobreak >nul

echo [2/4] Starting React App on port 5173...
cd /d "%APP_DIR%"
start "BitNexus React App" cmd /k "title BitNexus React App && npm run dev"
timeout /t 5 /nobreak >nul

echo [3/4] Waiting for services to initialize...
timeout /t 3 /nobreak >nul

echo [4/4] Opening browser...
timeout /t 2 /nobreak >nul
start http://localhost:5173

echo.
echo ========================================
echo   System Started Successfully!
echo ========================================
echo.
echo Server API:    http://localhost:3001/api/v1
echo React App:     http://localhost:5173
echo.
echo Demo Credentials:
echo   Email:    demo@bitnexus.com
echo   Password: demo123
echo   Tenant:   Main Tenant
echo.
echo Both services are running in separate windows.
echo Close those windows to stop the services.
echo.
echo Press any key to close this window...
pause >nul

