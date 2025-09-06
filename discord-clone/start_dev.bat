@echo off
echo Starting development environment...

:: Start client in a new window
start "Discord Clone Client" /D "%CD%\client" cmd /k "npm start"

:: Start server in a new window
start "Discord Clone Server" /D "%CD%\server" cmd /k "npm run dev"

echo Development environment started!
echo Client: http://localhost:3000
echo Server: http://localhost:5000
pause
