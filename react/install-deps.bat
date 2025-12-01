@echo off
echo Instalando dependencias necesarias...
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
echo Dependencias instaladas correctamente!
pause