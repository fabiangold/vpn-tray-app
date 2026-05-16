@echo off
setlocal

REM Windows build helper for Electron package
REM Note: App logic is currently Linux-focused (pkexec/ip/killall).

where node >nul 2>&1 || (echo Node.js not found. & exit /b 1)
where npm >nul 2>&1 || (echo npm not found. & exit /b 1)

if not exist package.json (
  echo Run this script from repository root.
  exit /b 1
)

call npm ci || exit /b 1

REM Creates Windows package and excludes sensitive/config material
call npx electron-packager . vpn-tray-app ^
  --platform=win32 ^
  --arch=x64 ^
  --overwrite ^
  --prune=true ^
  --out=dist ^
  --ignore="(^/config)|(^/.env$)|(^/.env\..*)|(\.ovpn$)|(\.crt$)|(\.pem$)|(\.key$)|(\.p12$)|(\.pfx$)|(\.ta$)|(\.tls$)"

if errorlevel 1 (
  echo Build failed.
  exit /b 1
)

echo Build complete. Output in dist\
endlocal
