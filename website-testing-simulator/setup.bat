@echo off
echo Setting up Website Testing Simulator...
echo ======================================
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

echo Cleaning up previous installations...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo.
echo Installing project dependencies...
echo This may take a few minutes...
echo ======================================
call npm install --legacy-peer-deps

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: Failed to install dependencies.
    pause
    exit /b 1
)

echo.
echo Installing TypeScript and type definitions...
echo ======================================
call npm install --save-dev typescript @types/node @types/react @types/react-dom @typescript-eslint/parser @typescript-eslint/eslint-plugin

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: Failed to install TypeScript dependencies.
    pause
    exit /b 1
)

echo.
echo Installing Vite and React...
echo ======================================
call npm install --save-dev vite @vitejs/plugin-react vite-tsconfig-paths

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: Failed to install Vite and React dependencies.
    pause
    exit /b 1
)

echo.
echo Setting up Tailwind CSS...
echo ======================================
call npm install --save-dev tailwindcss postcss autoprefixer
call npx tailwindcss init -p

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: Failed to set up Tailwind CSS.
    pause
    exit /b 1
)

echo.
echo Installing React dependencies...
echo ======================================
call npm install react react-dom react-icons react-json-view
call npm install --save-dev @emotion/react @emotion/babel-plugin

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: Failed to install React dependencies.
    pause
    exit /b 1
)

echo.
echo ======================================
echo Setup completed successfully!
echo ======================================
echo.
echo To start the development server, run:
echo    npm run dev
echo.
echo Then open http://localhost:3000 in your browser
echo.

set /p START_DEV=Would you like to start the development server now? (y/n): 
if /i "%START_DEV%"=="y" (
    call npm run dev
) else (
    echo.
    echo You can start the development server later by running 'npm run dev'
)

pause
