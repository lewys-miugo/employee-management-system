# Employee Management System

Full-stack employee management system with Spring Boot backend and vanilla JavaScript frontend.

## Prerequisites

- Java 17 or higher
- Maven (or use included Maven wrapper)

## Project Structure

```
src/main/java/com/company/
├── controller/          # REST API endpoints
├── service/            # Business logic layer
├── repository/         # Data access layer
├── model/              # Entity classes
└── exception/          # Exception handling
src/main/resources/
├── static/             # Frontend files (HTML, CSS, JS)
└── application.properties
```

## Setup and Run

### Install Java (if not installed)
```bash
sudo apt install openjdk-17-jdk
```

### Run the Application
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

```bash
# Test API
./test-api.sh
```

### Access the Application
- Frontend: http://localhost:8080
- H2 Console: http://localhost:8080/h2-console
  - JDBC URL: jdbc:h2:mem:employeedb
  - Username: sa
  - Password: (leave blank)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/employees | Create new employee |
| GET | /api/employees | Get all employees |
| GET | /api/employees/{id} | Get employee by ID |
| PUT | /api/employees/{id} | Update employee |
| DELETE | /api/employees/{id} | Delete employee |

## Features

### Backend
- RESTful API with Spring Boot
- Layered architecture (Controller → Service → Repository)
- JPA/Hibernate for data persistence
- H2 in-memory database
- Bean validation
- Global exception handling
- Custom repository queries

### Frontend
- Responsive HTML/CSS interface
- CRUD operations without page refresh
- Form validation
- Success/error messages
- Confirmation dialogs for delete operations

## Testing the API

### Create Employee
```bash
curl -X POST http://localhost:8080/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "department": "IT",
    "salary": 75000
  }'
```

### Get All Employees
```bash
curl http://localhost:8080/api/employees
```

### Get Employee by ID
```bash
curl http://localhost:8080/api/employees/1
```

### Update Employee
```bash
curl -X PUT http://localhost:8080/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Smith",
    "email": "john.smith@example.com",
    "department": "HR",
    "salary": 80000
  }'
```

### Delete Employee
```bash
curl -X DELETE http://localhost:8080/api/employees/1
```

## Validation Rules

- First name: Required, not blank
- Last name: Required, not blank
- Email: Required, valid format, unique
- Department: Required, not blank
- Salary: Required, must be greater than 0

## Error Handling

All errors return consistent JSON format:
```json
{
  "timestamp": "2025-02-10T10:30:00",
  "message": "Employee not found with id: 123",
  "details": "/api/employees/123"
}
```

