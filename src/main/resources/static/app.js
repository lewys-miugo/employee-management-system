const API_URL = 'http://localhost:8080/api/employees';

let isEditMode = false;

// Load employees on page load
document.addEventListener('DOMContentLoaded', () => {
    loadEmployees();
    
    document.getElementById('employee-form').addEventListener('submit', handleSubmit);
    document.getElementById('cancel-btn').addEventListener('click', resetForm);
});

// Load all employees
async function loadEmployees() {
    try {
        const response = await fetch(API_URL);
        const employees = await response.json();
        displayEmployees(employees);
    } catch (error) {
        showMessage('Error loading employees', 'error');
    }
}

// Display employees in table
function displayEmployees(employees) {
    const tbody = document.getElementById('employee-tbody');
    tbody.innerHTML = '';
    
    employees.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.firstName} ${employee.lastName}</td>
            <td>${employee.email}</td>
            <td>${employee.department}</td>
            <td>$${parseFloat(employee.salary).toFixed(2)}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editEmployee(${employee.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteEmployee(${employee.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Handle form submission
async function handleSubmit(e) {
    e.preventDefault();
    
    const employee = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        department: document.getElementById('department').value,
        salary: parseFloat(document.getElementById('salary').value)
    };
    
    try {
        let response;
        if (isEditMode) {
            const id = document.getElementById('employee-id').value;
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employee)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employee)
            });
        }
        
        if (response.ok) {
            showMessage(isEditMode ? 'Employee updated successfully' : 'Employee added successfully', 'success');
            resetForm();
            loadEmployees();
        } else {
            const error = await response.json();
            showMessage(error.message || 'Operation failed', 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

// Edit employee
async function editEmployee(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const employee = await response.json();
        
        document.getElementById('employee-id').value = employee.id;
        document.getElementById('firstName').value = employee.firstName;
        document.getElementById('lastName').value = employee.lastName;
        document.getElementById('email').value = employee.email;
        document.getElementById('department').value = employee.department;
        document.getElementById('salary').value = employee.salary;
        
        isEditMode = true;
        document.getElementById('form-title').textContent = 'Edit Employee';
        document.getElementById('submit-btn').textContent = 'Update Employee';
        document.getElementById('cancel-btn').style.display = 'inline-block';
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        showMessage('Error loading employee', 'error');
    }
}

// Delete employee
async function deleteEmployee(id) {
    if (!confirm('Are you sure you want to delete this employee?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showMessage('Employee deleted successfully', 'success');
            loadEmployees();
        } else {
            showMessage('Error deleting employee', 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

// Reset form
function resetForm() {
    document.getElementById('employee-form').reset();
    document.getElementById('employee-id').value = '';
    isEditMode = false;
    document.getElementById('form-title').textContent = 'Add Employee';
    document.getElementById('submit-btn').textContent = 'Add Employee';
    document.getElementById('cancel-btn').style.display = 'none';
    hideMessage();
}

// Show message
function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = type;
    
    setTimeout(() => {
        hideMessage();
    }, 5000);
}

// Hide message
function hideMessage() {
    const messageDiv = document.getElementById('message');
    messageDiv.style.display = 'none';
    messageDiv.className = '';
}

