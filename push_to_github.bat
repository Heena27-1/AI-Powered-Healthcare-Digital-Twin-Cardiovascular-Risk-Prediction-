@echo off
title Pushing to GitHub (digital-Twin-with-Explainable-Ai)
echo ===================================================
echo   Pushing to GitHub: ruchitha0424/digital-Twin-with-Explainable-Ai
echo ===================================================
git remote set-url origin https://github.com/ruchitha0424/digital-Twin-with-Explainable-Ai.git
git branch -M main
git push -u origin main
echo.
echo ===================================================
echo Done! If asked to sign in, authorize in the browser.
echo ===================================================
pause
