@echo off
SETLOCAL EnableDelayedExpansion

:: --- CONFIGURATION ---
SET "PROJECT_DIR=D:\Arman_Projects\arman-ai-portfolio"
SET "PORT=3000"

title Arman K. Portfolio - AI Launchpad

echo.
echo  ##########################################################
echo  #                                                        #
echo  #    ARMAN K. - ULTRA-PREMIUM AI ENGINEER PORTFOLIO      #
echo  #             Launching Cinematic Environment...          #
echo  #                                                        #
echo  ##########################################################
echo.

cd /d "%PROJECT_DIR%"

:: Check if node_modules exists
if not exist "node_modules\" (
    echo [SYSTEM] Node modules not found. Installing dependencies...
    call npm.cmd install
)

:: Check for .env.local
if not exist ".env.local" (
    echo [WARNING] .env.local is missing! Please configure your MongoDB URI.
    echo [SYSTEM] Creating a template .env.local...
    (
        echo MONGODB_URI=your_mongodb_uri_here
        echo NEXTAUTH_SECRET=%RANDOM%%RANDOM%%RANDOM%
        echo NEXTAUTH_URL=http://localhost:%PORT%
    ) > .env.local
    pause
    exit /b
)

:: Seed the admin user (Safe to run multiple times)
echo [SYSTEM] Syncing Admin Database...
node src/lib/seed.js

echo.
echo [SUCCESS] Environment Ready!
echo [SYSTEM] Starting Portfolio Server at http://localhost:%PORT%
echo [HINT] Press Ctrl+C to stop the server.
echo.

:: Launch the browser after a short delay
start "" "http://localhost:%PORT%"

:: Run the development server
call npm.cmd run dev

pause
