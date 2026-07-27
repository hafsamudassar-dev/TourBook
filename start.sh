#!/bin/bash

echo "🚀 Starting Tour Booking System..."
echo ""

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  Warning: MongoDB doesn't appear to be running"
    echo "Please start MongoDB first"
    echo ""
fi

# Start Backend
echo "📦 Starting Backend Server..."
cd /app/backend
npm install --silent
nohup node server.js > /app/backend/server.log 2>&1 &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID) on http://localhost:5001"

# Wait for backend to be ready
sleep 3

# Start Frontend
echo ""
echo "🎨 Starting Frontend Server..."
cd /app/frontend
npm install --silent
nohup npm run dev > /app/frontend/server.log 2>&1 &
FRONTEND_PID=$!
echo "✅ Frontend started (PID: $FRONTEND_PID) on http://localhost:3001"

echo ""
echo "🎉 Tour Booking System is ready!"
echo ""
echo "📋 Access Points:"
echo "   Frontend: http://localhost:3001"
echo "   Backend:  http://localhost:5001"
echo ""
echo "🔑 Demo Credentials:"
echo "   Admin: admin@tour.com / Admin123!"
echo ""
echo "📝 Logs:"
echo "   Backend:  tail -f /app/backend/server.log"
echo "   Frontend: tail -f /app/frontend/server.log"
echo ""
echo "🛑 To stop servers:"
echo "   pkill -f 'node server.js'"
echo "   pkill -f 'vite'"
echo ""
