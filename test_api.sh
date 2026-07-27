#!/bin/bash

echo "=========================================="
echo "🧪 Testing Tour Booking API"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Test counter
TESTS=0
PASSED=0

test_endpoint() {
    TESTS=$((TESTS + 1))
    echo -n "Test $TESTS: $1... "
    
    if eval "$2" > /dev/null 2>&1; then
        echo -e "${GREEN}✓ PASSED${NC}"
        PASSED=$((PASSED + 1))
        return 0
    else
        echo -e "${RED}✗ FAILED${NC}"
        return 1
    fi
}

# 1. Health Check
test_endpoint "Health Check" \
    "curl -s http://localhost:5001/api/health | grep -q 'OK'"

# 2. Get Tours
test_endpoint "Get All Tours" \
    "curl -s http://localhost:5001/api/tours | grep -q 'success'"

# 3. Get Categories
test_endpoint "Get Categories" \
    "curl -s http://localhost:5001/api/admin/categories | grep -q 'Adventure'"

# 4. Get Destinations
test_endpoint "Get Destinations" \
    "curl -s http://localhost:5001/api/admin/destinations | grep -q 'Bali'"

# 5. Login Admin
TOKEN=$(curl -s -X POST http://localhost:5001/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"admin@tour.com","password":"Admin123!"}' | \
    grep -o '"token":"[^"]*' | cut -d'"' -f4)

test_endpoint "Admin Login" \
    "[ ! -z '$TOKEN' ]"

# 6. Get Profile with Token
test_endpoint "Get User Profile" \
    "curl -s -H 'Authorization: Bearer $TOKEN' http://localhost:5001/api/auth/me | grep -q 'admin@tour.com'"

# 7. Filter Tours by Price
test_endpoint "Filter Tours by Price" \
    "curl -s 'http://localhost:5001/api/tours?minPrice=1000&maxPrice=2000' | grep -q 'success'"

# 8. Search Tours
test_endpoint "Search Tours" \
    "curl -s 'http://localhost:5001/api/tours?search=Paris' | grep -q 'Paris'"

# 9. Frontend Accessibility
test_endpoint "Frontend Accessible" \
    "curl -s http://localhost:3001 | grep -q 'Tour Booking System'"

# 10. Frontend Assets Loading
test_endpoint "Frontend Assets" \
    "curl -s http://localhost:3001 | grep -q 'main.jsx'"

echo ""
echo "=========================================="
echo "📊 Test Results"
echo "=========================================="
echo "Total Tests: $TESTS"
echo -e "Passed: ${GREEN}$PASSED${NC}"
echo -e "Failed: ${RED}$((TESTS - PASSED))${NC}"
echo ""

if [ $PASSED -eq $TESTS ]; then
    echo -e "${GREEN}✅ All tests passed!${NC}"
    echo "🎉 Application is fully functional!"
else
    echo -e "${RED}⚠️  Some tests failed${NC}"
    echo "Please check the application logs"
fi
echo ""
