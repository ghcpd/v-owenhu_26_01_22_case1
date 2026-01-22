@echo off
setlocal
if not exist pnpm-lock.yaml (
  echo Installing dependencies via pnpm...
  call pnpm install
) else (
  echo Dependencies already installed. Skipping install.
)
echo Launching GameVault Development Server...
start "" "http://localhost:5173"
pnpm dev
