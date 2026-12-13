@echo off
title Publish Website WTK ke Vercel
cd /d "%~dp0"
echo ====================================================
echo   PT WARNA TIMUR KREASINDO (WTK) - PUBLISH ONLINE
echo ====================================================
echo.
echo 1. Menyimpan seluruh perubahan konten dan gambar...
git add .
git commit -m "Update konten website WTK via Admin CMS"
echo.
echo 2. Mengirim pembaruan ke GitHub (Vercel akan otomatis deploy)...
git push
echo.
echo ====================================================
echo   SELESAI! Website https://website-wtk.vercel.app/
echo   akan otomatis diperbarui dalam 1-2 menit.
echo ====================================================
pause
