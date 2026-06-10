@echo off
title GYMPIRE FITNESS Local Server
echo ===================================================================
echo   GYMPIRE FITNESS - Premium Local Server Control
echo ===================================================================
echo   Starting Python server on port 8080...

:: Start the Python server in the background
start /b python -m http.server 8080

:: Wait 2 seconds for the server to initialize
echo   Waiting for server to initialize...
timeout /t 2 /nobreak > nul

:: Open Chrome to the local address
echo   Opening Chrome at http://localhost:8080...
start chrome http://localhost:8080

echo ===================================================================
echo   Server is running successfully!
echo   Address: http://localhost:8080
echo   -----------------------------------------------------------------
echo   IMPORTANT: Keep this command window open while viewing the site.
echo   Press Ctrl+C or close this window to shut down the server.
echo ===================================================================

:: Keep command window open
pause > nul
