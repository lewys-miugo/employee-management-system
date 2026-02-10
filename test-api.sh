#!/bin/bash

API_URL="http://localhost:8080/api/employees"

echo "=== Testing Employee Management API ==="
echo ""

# Test 1: Create Employee
echo "1. Creating employee..."
CREATE_RESPONSE=$(curl -s -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "department": "IT",
    "salary": 75000
  }')
echo "Response: $CREATE_RESPONSE"
echo ""

# Test 2: Get All Employees
echo "2. Getting all employees..."
curl -s $API_URL | python3 -m json.tool
echo ""

# Test 3: Get Employee by ID
echo "3. Getting employee by ID 1..."
curl -s $API_URL/1 | python3 -m json.tool
echo ""

# Test 4: Update Employee
echo "4. Updating employee..."
UPDATE_RESPONSE=$(curl -s -X PUT $API_URL/1 \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Smith",
    "email": "john.smith@example.com",
    "department": "HR",
    "salary": 80000
  }')
echo "Response: $UPDATE_RESPONSE"
echo ""

# Test 5: Create Another Employee
echo "5. Creating another employee..."
curl -s -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Wilson",
    "email": "jane.wilson@example.com",
    "department": "Finance",
    "salary": 85000
  }' | python3 -m json.tool
echo ""

# Test 6: Get All Employees Again
echo "6. Getting all employees..."
curl -s $API_URL | python3 -m json.tool
echo ""

# Test 7: Delete Employee
echo "7. Deleting employee with ID 1..."
curl -s -X DELETE $API_URL/1 -w "\nHTTP Status: %{http_code}\n"
echo ""

# Test 8: Verify Deletion
echo "8. Getting all employees after deletion..."
curl -s $API_URL | python3 -m json.tool
echo ""

# Test 9: Test Validation (Invalid Email)
echo "9. Testing validation with invalid email..."
curl -s -X POST $API_URL \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "invalid-email",
    "department": "IT",
    "salary": 50000
  }' | python3 -m json.tool
echo ""

# Test 10: Test Not Found
echo "10. Testing 404 error..."
curl -s $API_URL/999 | python3 -m json.tool
echo ""

echo "=== Tests Complete ==="

