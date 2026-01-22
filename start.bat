@echo off
echo ============================================
echo    GameVault - Equipment Database
echo    Starting Development Environment
echo ============================================
echo.

echo [1/3] Installing dependencies via pnpm...
call pnpm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Failed to install dependencies!
    echo Please make sure pnpm is installed: npm install -g pnpm
    pause
    exit /b 1
)

echo.
echo [2/3] Dependencies installed successfully!
echo.

echo [3/3] Launching GameVault Development Server...
echo.
echo Server will start at: http://localhost:5173
echo.
echo Opening browser in 3 seconds...
timeout /t 3 /nobreak > nul

start "" "http://localhost:5173"

echo.
echo ============================================
echo    Server is starting...
echo    Press Ctrl+C to stop the server
echo ============================================
echo.

pnpm dev
