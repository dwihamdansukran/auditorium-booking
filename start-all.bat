@echo off
echo Menginstal dependensi dan menjalankan server backend...
cd server
call npm install
echo Menjalankan Database Seeder...
call npm run seed
start cmd /k "npm run dev"

cd ../client
echo Menjalankan server frontend...
start cmd /k "npm run dev"

echo Selesai!
echo.
echo ==============================================
echo Kredensial Login Admin Default:
echo Email    : admin@usk.ac.id
echo Password : password123
echo ==============================================
echo.
pause
