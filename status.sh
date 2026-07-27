#!/bin/bash

echo "📊 Tour Booking System Status"
echo ""

# Check Backend
if pgrep -f 'node server.js' > /dev/null; then
    echo "✅ Backend: Running"
    curl -s http://localhost:5001/api/health || echo "   ⚠️  API not responding"
else
    echo "❌ Backend: Not running"
fi

echo ""

# Check Frontend
if pgrep -f 'vite' > /dev/null; then
    echo "✅ Frontend: Running on http://localhost:3001"
else
    echo "❌ Frontend: Not running"
fi

echo ""

# Check MongoDB
if pgrep -x 'mongod' > /dev/null; then
    echo "✅ MongoDB: Running"
else
    echo "⚠️  MongoDB: Not detected"
fi

echo ""
echo "📝 Recent Backend Logs:"
tail -5 /app/backend/server.log 2>/dev/null || echo "   No logs found"
