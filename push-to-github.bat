@echo off
cd /d "%~dp0"
title Push Birthday Surprise to GitHub

where git >nul 2>nul
if errorlevel 1 (
  echo.
  echo ERROR: Git is not installed on this PC.
  echo Download Git for Windows from https://git-scm.com/download/win then run this again.
  echo.
  pause
  exit /b 1
)

if not exist ".git" (
  echo Initializing Git repository...
  git init
  git branch -M main
)

git remote get-url origin >nul 2>nul
if errorlevel 1 (
  git remote add origin https://github.com/sasidharreddy766-ops/Birthday-Wishess.git
) else (
  git remote set-url origin https://github.com/sasidharreddy766-ops/Birthday-Wishess.git
)

echo Staging files...
git add .

git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Build multi-theme Birthday Surprise website"
) else (
  echo No new changes to commit.
)

echo Pushing to https://github.com/sasidharreddy766-ops/Birthday-Wishess.git ...
echo ^(If a GitHub sign-in window pops up, sign in as sasidharreddy766-ops^)
git push -u origin main

if errorlevel 1 (
  echo.
  echo Push did not complete. If the repo already has an initial commit on GitHub,
  echo try running: git pull --rebase origin main ^&^& git push -u origin main
  echo.
) else (
  echo.
  echo Successfully pushed to GitHub!
  echo.
)
pause
