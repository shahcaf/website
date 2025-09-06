@echo off
echo Installing dependencies for Website Testing Simulator...
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

:: Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: npm is not installed or not in PATH.
    echo Please install Node.js which includes npm from https://nodejs.org/
    pause
    exit /b 1
)

echo Installing dependencies using npm...
echo This may take a few minutes...
echo.

:: Run npm install
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: Failed to install dependencies.
    echo Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo ==================================================
echo Dependencies installed successfully!
echo You can now start the development server with:
echo.
echo    npm run dev
echo.
echo ==================================================
pause
