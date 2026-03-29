// Employee Management Application - Core JavaScript Functions

/**
 * Get all employees from localStorage
 * @returns {Array} Array of employee objects
 */
function getEmployeesFromStorage() {
    const storedData = localStorage.getItem('employees');
    return storedData ? JSON.parse(storedData) : [];
}

/**
 * Save employees array to localStorage
 * @param {Array} employees - Array of employee objects
 */
function saveEmployeesToStorage(employees) {
    localStorage.setItem('employees', JSON.stringify(employees));
}

/**
 * Clear all employee data from localStorage (for testing)
 */
function clearAllEmployees() {
    if (confirm('Are you sure you want to delete all employees? This cannot be undone!')) {
        localStorage.removeItem('employees');
        location.reload();
    }
}

/**
 * Generate a unique employee ID
 * @returns {string} Unique employee ID
 */
function generateEmployeeId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return 'EMP' + timestamp + random;
}

/**
 * Add sample/demo employees for testing
 */
function addSampleEmployees() {
    const sampleEmployees = [
        {
            id: 'EMP162154678001',
            name: 'Sarah Anderson',
            email: 'sarah.anderson@company.com',
            phone: '555-0101',
            department: 'HR',
            position: 'Human Resources Manager',
            salary: '75000',
            address: '123 Oak Street, Springfield, IL 62701',
            joinDate: '2022-01-15',
            addedDate: new Date('2022-01-15').toISOString()
        },
        {
            id: 'EMP162154678002',
            name: 'Michael Chen',
            email: 'michael.chen@company.com',
            phone: '555-0102',
            department: 'IT',
            position: 'Senior Developer',
            salary: '95000',
            address: '456 Maple Avenue, Springfield, IL 62702',
            joinDate: '2021-03-22',
            addedDate: new Date('2021-03-22').toISOString()
        },
        {
            id: 'EMP162154678003',
            name: 'Emily Rodriguez',
            email: 'emily.rodriguez@company.com',
            phone: '555-0103',
            department: 'Finance',
            position: 'Financial Analyst',
            salary: '70000',
            address: '789 Pine Road, Springfield, IL 62703',
            joinDate: '2022-06-10',
            addedDate: new Date('2022-06-10').toISOString()
        },
        {
            id: 'EMP162154678004',
            name: 'David Thompson',
            email: 'david.thompson@company.com',
            phone: '555-0104',
            department: 'Sales',
            position: 'Sales Manager',
            salary: '85000',
            address: '321 Elm Street, Springfield, IL 62704',
            joinDate: '2020-09-05',
            addedDate: new Date('2020-09-05').toISOString()
        },
        {
            id: 'EMP162154678005',
            name: 'Lisa Maria',
            email: 'lisa.maria@company.com',
            phone: '555-0105',
            department: 'Marketing',
            position: 'Marketing Coordinator',
            salary: '60000',
            address: '654 Birch Lane, Springfield, IL 62705',
            joinDate: '2023-02-01',
            addedDate: new Date('2023-02-01').toISOString()
        },
        {
            id: 'EMP162154678006',
            name: 'James Wilson',
            email: 'james.wilson@company.com',
            phone: '555-0106',
            department: 'Operations',
            position: 'Operations Director',
            salary: '90000',
            address: '987 Cedar Court, Springfield, IL 62706',
            joinDate: '2019-11-12',
            addedDate: new Date('2019-11-12').toISOString()
        }
    ];

    saveEmployeesToStorage(sampleEmployees);
    alert('Sample employees added successfully! Refresh the page to see them.');
}

/**
 * Validate employee data
 * @param {Object} employee - Employee object to validate
 * @returns {Object} Validation result with isValid flag and error messages
 */
function validateEmployee(employee) {
    const errors = [];

    if (!employee.name || employee.name.trim() === '') {
        errors.push('Employee name is required');
    }

    if (!employee.email || !isValidEmail(employee.email)) {
        errors.push('Valid email is required');
    }

    if (!employee.phone || employee.phone.trim() === '') {
        errors.push('Phone number is required');
    }

    if (!employee.department || employee.department.trim() === '') {
        errors.push('Department is required');
    }

    if (!employee.position || employee.position.trim() === '') {
        errors.push('Position is required');
    }

    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Get employee by ID
 * @param {string} id - Employee ID
 * @returns {Object} Employee object or null
 */
function getEmployeeById(id) {
    const employees = getEmployeesFromStorage();
    return employees.find(e => e.id === id) || null;
}

/**
 * Search employees by name or email
 * @param {string} searchTerm - Search term
 * @returns {Array} Filtered employees array
 */
function searchEmployees(searchTerm) {
    const employees = getEmployeesFromStorage();
    const term = searchTerm.toLowerCase();
    return employees.filter(e =>
        e.name.toLowerCase().includes(term) ||
        e.email.toLowerCase().includes(term) ||
        e.id.toLowerCase().includes(term)
    );
}

/**
 * Get employees by department
 * @param {string} department - Department name
 * @returns {Array} Filtered employees array
 */
function getEmployeesByDepartment(department) {
    const employees = getEmployeesFromStorage();
    return employees.filter(e => e.department === department);
}

/**
 * Get unique departments
 * @returns {Array} Array of department names
 */
function getDepartments() {
    const employees = getEmployeesFromStorage();
    return [...new Set(employees.map(e => e.department))];
}

/**
 * Get salary statistics
 * @returns {Object} Salary statistics
 */
function getSalaryStats() {
    const employees = getEmployeesFromStorage();
    if (employees.length === 0) {
        return { total: 0, average: 0, highest: 0, lowest: 0, median: 0 };
    }

    const salaries = employees.map(e => parseFloat(e.salary || 0)).sort((a, b) => a - b);
    const total = salaries.reduce((sum, s) => sum + s, 0);
    const average = total / salaries.length;
    const highest = Math.max(...salaries);
    const lowest = Math.min(...salaries);
    const median = salaries[Math.floor(salaries.length / 2)];

    return {
        total: total,
        average: average,
        highest: highest,
        lowest: lowest,
        median: median,
        count: salaries.length
    };
}

/**
 * Sort employees by field
 * @param {Array} employees - Employees array
 * @param {string} field - Field to sort by
 * @param {boolean} ascending - Sort direction
 * @returns {Array} Sorted employees array
 */
function sortEmployees(employees, field, ascending = true) {
    return employees.sort((a, b) => {
        let aVal = a[field];
        let bVal = b[field];

        if (typeof aVal === 'string') {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
        }

        if (ascending) {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
}

/**
 * Format currency
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
function formatCurrency(amount) {
    return '$' + parseFloat(amount).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

/**
 * Format date
 * @param {string} dateString - Date string
 * @returns {string} Formatted date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Get employees by join date range
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {Array} Filtered employees array
 */
function getEmployeesByDateRange(startDate, endDate) {
    const employees = getEmployeesFromStorage();
    return employees.filter(e => {
        const joinDate = new Date(e.joinDate);
        return joinDate >= startDate && joinDate <= endDate;
    });
}

/**
 * Export employees data to JSON
 * @returns {string} JSON string of employees
 */
function exportEmployeesJSON() {
    const employees = getEmployeesFromStorage();
    return JSON.stringify(employees, null, 2);
}

/**
 * Import employees from JSON
 * @param {string} jsonData - JSON string of employees
 * @returns {boolean} Success status
 */
function importEmployeesJSON(jsonData) {
    try {
        const employees = JSON.parse(jsonData);
        if (Array.isArray(employees)) {
            saveEmployeesToStorage(employees);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error importing employees:', error);
        return false;
    }
}

// Add employee from form
function addEmployee(event) {
    event.preventDefault();
    
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const department = document.getElementById('department').value;
    const position = document.getElementById('position').value.trim();
    
    // Create employee object
    const employee = {
        id: generateEmployeeId(),
        name: fullName,
        email: email,
        phone: phone,
        department: department,
        position: position,
        addedDate: new Date().toISOString()
    };
    
    // Validate
    const validation = validateEmployee(employee);
    if (!validation.isValid) {
        showErrorMessage(validation.errors.join('<br>'));
        return;
    }
    
    // Save
    const employees = getEmployeesFromStorage();
    employees.push(employee);
    saveEmployeesToStorage(employees);
    
    // Show success
    showSuccessMessage('Employee added successfully!');
    
    // Reset form
    document.getElementById('addEmployeeForm').reset();
}

// Show success message
function showSuccessMessage(message) {
    const successDiv = document.getElementById('successMessage');
    successDiv.innerHTML = message;
    successDiv.style.display = 'block';
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 3000);
}

// Show error message
function showErrorMessage(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.innerHTML = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Update active navigation link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});
