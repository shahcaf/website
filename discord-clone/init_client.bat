@echo off
echo Initializing client project...
cd client

:: Install dependencies
call npm install

:: Create required directories
if not exist src\components mkdir src\components
if not exist src\features mkdir src\features
if not exist src\app mkdir src\app
if not exist public\images mkdir public\images

echo.
echo Client project initialized successfully!
echo Run 'npm start' to start the development server.
pause
