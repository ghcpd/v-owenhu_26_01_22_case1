@echo off
echo ============================================
echo    GameVault - Equipment Database Setup
echo ============================================
echo.
echo Installing dependencies via pnpm...
call pnpm install
echo.
echo Launching GameVault Development Server...
start "" "http://localhost:5173"
pnpm dev
