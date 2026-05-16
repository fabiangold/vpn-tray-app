@echo off
setlocal

where node >nul 2>&1 || (echo Node.js not found. Install Node.js 18+ first. & exit /b 1)
where npm >nul 2>&1 || (echo npm not found. Install npm first. & exit /b 1)

if not exist package.json (
  echo Run this script from repository root.
  exit /b 1
)

echo Installing npm dependencies...
call npm install || exit /b 1

if not exist .env (
  if exist .env.example (
    copy .env.example .env >nul
    echo Created .env from .env.example
  )
)

echo Install complete.
echo Next: edit .env and provide your own OpenVPN/auth files.
endlocal
