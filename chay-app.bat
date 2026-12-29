@echo off
title Hanni's English
cd /d "%~dp0"
set "PATH=%PATH%;%ProgramFiles%\nodejs"
where node >nul 2>nul
if errorlevel 1 (
  echo Chua co Node.js. Hay cai ban LTS tai https://nodejs.org roi mo lai file nay.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Lan dau chay: dang cai thu vien...
  call npm ci
  if errorlevel 1 (
    echo Cai thu vien khong thanh cong. Hay kiem tra mang roi mo lai file nay.
    pause
    exit /b 1
  )
)
set OPEN_BROWSER=1
node server/index.js
pause
