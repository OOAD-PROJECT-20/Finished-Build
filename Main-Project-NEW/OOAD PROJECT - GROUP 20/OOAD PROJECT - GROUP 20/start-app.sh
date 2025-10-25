#!/bin/bash

echo "Starting Kodikara Enterprises Bathware Catalogue..."
echo

echo "Starting Backend Server..."
./mvnw spring-boot:run &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 10

echo "Starting Frontend Server..."
npm start &
FRONTEND_PID=$!

echo
echo "Both servers are starting up!"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:8080"
echo "H2 Database Console: http://localhost:8080/h2-console"
echo
echo "Press Ctrl+C to stop both servers"

# Wait for user to stop
wait
