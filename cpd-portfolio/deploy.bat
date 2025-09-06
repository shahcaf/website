@echo off
echo Deploying to Netlify...
echo.
echo Step 1: Create a zip file of your project
powershell Compress-Archive -Path "*" -DestinationPath "deploy.zip" -Force

echo.
echo Step 2: Deployment Instructions
echo.
echo 1. Go to https://app.netlify.com/drop
echo 2. Drag and drop the 'deploy.zip' file onto the Netlify Drop zone
echo 3. Wait for the deployment to complete
echo 4. Your site will be available at the provided URL
echo.
pause
