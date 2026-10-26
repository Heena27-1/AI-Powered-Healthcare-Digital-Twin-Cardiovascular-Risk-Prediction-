@echo off
title Pushing to GitHub (AI-Digital-Twin)
echo ===================================================
echo   Pushing AI-Digital-Twin to GitHub (ruchitha0424)
echo ===================================================
git remote set-url origin https://github.com/ruchitha0424/AI-Digital-Twin.git
git branch -M main
git push -u origin main
echo.
echo ===================================================
echo Done! If asked to sign in, authorize in the browser.
echo ===================================================
pause
