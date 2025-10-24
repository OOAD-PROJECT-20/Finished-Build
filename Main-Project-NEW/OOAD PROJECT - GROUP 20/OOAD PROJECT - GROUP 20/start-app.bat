@echo off
echo Starting Kodikara Enterprises Bathware Catalogue...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0 && ./mvnw.cmd spring-boot:run"

echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0 && npm start"

echo.
echo Both servers are starting up!
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:8080
echo H2 Database Console: http://localhost:8080/h2-console
echo.
echo Press any key to exit...
pause > nul
