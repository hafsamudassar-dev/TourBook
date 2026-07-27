#!/bin/bash

echo "🛑 Stopping Tour Booking System..."

# Stop Backend
if pkill -f 'node server.js'; then
    echo "✅ Backend stopped"
else
    echo "ℹ️  Backend was not running"
fi

# Stop Frontend
if pkill -f 'vite'; then
    echo "✅ Frontend stopped"
else
    echo "ℹ️  Frontend was not running"
fi

echo ""
echo "✨ All services stopped"
