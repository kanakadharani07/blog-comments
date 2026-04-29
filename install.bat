@echo off
echo ========================================
echo   Blogify - MERN Blog Platform Setup
echo ========================================
echo.

echo [1/3] Installing Backend Dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b %errorlevel%
)
cd ..
echo Backend dependencies installed successfully!
echo.

echo [2/3] Installing Frontend Dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b %errorlevel%
)
cd ..
echo Frontend dependencies installed successfully!
echo.

echo [3/3] Setup Complete!
echo.
echo ========================================
echo   Installation Successful!
echo ========================================
echo.
echo Next Steps:
echo 1. Make sure MongoDB is running
echo 2. Open TWO terminal windows
echo 3. In first terminal: cd server ^&^& npm run dev
echo 4. In second terminal: cd client ^&^& npm start
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo Read QUICKSTART.md for detailed instructions
echo.
pause
