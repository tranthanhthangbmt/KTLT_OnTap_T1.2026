@echo off
git init
git add .
git commit -m "Initial commit for KTLT Review Site"
git branch -M main
git remote remove origin
git remote add origin https://github.com/tranthanhthangbmt/KTLT_OnTap_T1.2026.git
git push -u origin main
pause
