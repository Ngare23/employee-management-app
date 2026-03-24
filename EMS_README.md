# Employee Management System - User Guide

## Overview
A complete Employee Management Application built with HTML, CSS, and JavaScript. This application allows you to manage employee contact information across multiple pages with a professional interface.

## Features

### 📋 Home Page (index.html)
- Welcome screen with application overview
- Quick start buttons to access key features
- Statistics dashboard showing:
  - Total number of employees
  - Number of departments
  - Recent employee additions (last 30 days)
- Feature highlights with emojis
- Responsive design

### 👥 Employee Directory (employees.html)
- View all employees in a card-based layout
- **Search Functionality**: Search employees by name, email, or ID
- **Filter by Department**: Filter employees by their department
- **Edit Employee**: Click edit button to modify employee details in a modal dialog
- **Delete Employee**: Remove employees from the system with confirmation
- Department filter automatically populates based on available departments
- No employees message with link to add first employee

### ➕ Add Employee (add-employee.html)
- User-friendly form to add new employees
- Form fields include:
  - First Name & Last Name
  - Email (validated for uniqueness)
  - Phone Number
  - Department (dropdown with predefined options)
  - Position
  - Annual Salary
  - Join Date (automatically filled with today's date)
  - Address (textarea)
- Form validation with error messages
- Success message with employee ID after adding
- Clear Form button to reset all fields
- Automatic redirect to employees list after successful addition

### 📊 Reports (reports.html)
- Comprehensive employee analytics dashboard
- **Overview Statistics**:
  - Total employees
  - Total departments
  - Total payroll
  - Average salary
- **Department Breakdown**: Employees per department with department payroll
- **Salary Information**:
  - Highest salary
  - Lowest salary
  - Median salary
- **Join Date Statistics**: Employees grouped by year
- **Detailed Employee Report**: Table with all employee information
- **Export to CSV**: Download employee data as CSV file
- **Print Report**: Print-optimized view of all reports

### 🧭 Navigation
- Sticky navigation bar with logo (EMS)
- Quick links to all pages
- Active page indicator
- Responsive hamburger menu on mobile (CSS ready)

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (Vanilla)**: No dependencies, pure JavaScript
- **LocalStorage**: Client-side data persistence

### Data Storage
- Employee data is stored in browser's LocalStorage
- Data persists across browser sessions
- No server required - fully client-side application
- Maximum storage typically 5-10MB depending on browser

### Color Scheme
- Primary Color: #2c3e50 (Dark Blue-Gray)
- Secondary Color: #3498db (Bright Blue)
- Accent Color: #e74c3c (Red)
- Success Color: #27ae60 (Green)
- Light Background: #ecf0f1 (Light Gray)

## User Guide

### Adding an Employee
1. Click "Add Employee" in the navigation bar
2. Fill in all required fields (marked with *)
3. Select appropriate department from dropdown
4. Click "Add Employee" button
5. You'll be redirected to employees list on success

### Viewing Employees
1. Click "Employees" in the navigation bar
2. All employees will be displayed in card format
3. Use the search box to find specific employees
4. Use the department filter to view only specific departments

### Editing an Employee
1. Go to Employees page
2. Find the employee card you want to edit
3. Click the "Edit" button (yellow)
4. Update the information in the modal dialog
5. Click "Save Changes" to update
6. Employee list will refresh automatically

### Deleting an Employee
1. Go to Employees page
2. Find the employee card you want to delete
3. Click the "Delete" button (red)
4. Confirm deletion in the popup dialog
5. Employee will be removed from the system

### Viewing Reports
1. Click "Reports" in the navigation bar
2. View comprehensive statistics and analytics
3. Click "Export to CSV" to download employee data
4. Click "Print Report" to print or save as PDF

### Searching and Filtering
- **Search**: Type name, email, or employee ID in the search box
- **Filter**: Select a department from the filter dropdown
- Both search and filter work independently

## Employee ID Format
- Format: EMP + Timestamp + Random 4-digit number
- Example: EMP16215467800123
- Unique for each employee
- Auto-generated when adding employees

## Sample Data
To add sample employees for testing:
1. Open browser console (F12 or Right-click → Inspect → Console)
2. Type: `addSampleEmployees()`
3. Confirm the dialog
4. Refresh the page
5. 6 sample employees will be added

## JavaScript Functions Available in Console

### Storage Functions
- `getEmployeesFromStorage()` - Get all employees
- `saveEmployeesToStorage(employees)` - Save employees
- `clearAllEmployees()` - Delete all employees
- `addSampleEmployees()` - Add sample data

### Search & Filter
- `searchEmployees(searchTerm)` - Search by name/email/ID
- `getEmployeesByDepartment(department)` - Filter by department
- `getDepartments()` - Get unique departments

### Reports
- `getSalaryStats()` - Get salary statistics
- `getEmployeesByDateRange(startDate, endDate)` - Filter by date range

### Utilities
- `getEmployeeById(id)` - Get specific employee
- `formatCurrency(amount)` - Format as currency
- `formatDate(dateString)` - Format date
- `exportEmployeesJSON()` - Export as JSON
- `importEmployeesJSON(jsonData)` - Import from JSON

## Browser Compatibility
- Chrome / Chromium: ✓ Full support
- Firefox: ✓ Full support
- Safari: ✓ Full support
- Edge: ✓ Full support
- IE11: Partial support

## Responsive Design
Application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Tips & Tricks
1. Use the statistics on the home page to get quick insights
2. Department names are case-sensitive (HR ≠ hr)
3. Email addresses must be unique in the system
4. Salary values support decimals (e.g., 75000.50)
5. All dates are stored in YYYY-MM-DD format

## Troubleshooting

### Employees Not Showing
- Check if data was added (should see stats on home page)
- Clear browser cache and refresh
- Check browser console for errors (F12)

### Data Lost After Closing Browser
- LocalStorage should persist data automatically
- Check if cookies/storage are enabled in browser settings
- Try a different browser to test

### Modal Not Closing
- Click outside the modal to close
- Press Escape key (if supported)
- Refresh the page

### Print Not Working
- Ensure pop-ups are not blocked
- Try using Print to PDF option in print dialog
- Check browser print settings

## Future Enhancements
Potential features for future updates:
- Database integration (backend)
- Employee photos/avatars
- Attendance tracking
- Performance ratings
- Document management
- Role-based access control
- Email notifications
- Data export to PDF

## Reset Application
To reset all data:
1. Open browser console (F12)
2. Type: `clearAllEmployees()`
3. Confirm the dialog
4. Application will refresh with no employees

## License
This Employee Management System is a demonstration application created for educational purposes.

## Support
For issues or feature requests, check the JavaScript functions in app.js for available utilities and functionality.

---
Last Updated: March 2026
Version: 1.0
