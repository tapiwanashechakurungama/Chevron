# BraveTalkarenAI Server API Documentation

This is a comprehensive REST API for managing employee data, departments, titles, locations, and payroll information for the BraveTalkarenAI system.

## Table of Contents

- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Database Configuration](#database-configuration)
- [API Endpoints](#api-endpoints)
  - [Employees](#employees)
  - [Departments](#departments)
  - [Titles](#titles)
  - [Locations](#locations)
  - [Payroll](#payroll)
- [Error Handling](#error-handling)
- [Running the Server](#running-the-server)

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Environment Setup

The server runs on port **5000** by default (as configured in index.js, though the console log shows port 3001).

## Database Configuration

The application uses MySQL with Sequelize ORM. Database configuration is located in `config/config.json`:

- **Development Database**: chevronLeafTobacco
- **Host**: 127.0.0.1
- **Username**: root
- **Password**: nashe2007
- **Dialect**: mysql

## API Endpoints

Base URL: `http://localhost:5000`

### Employees

#### Create Employee
- **Endpoint**: `POST /api/employees/create`
- **Description**: Creates a new employee record
- **Request Body**:
```json
{
  "first_name": "string",
  "last_name": "string", 
  "hire_date": "YYYY-MM-DD",
  "employement_status": "string",
  "base_salary": "decimal",
  "pay_type": "string"
}
```
- **Response**: Created employee object (201)

#### Get All Employees
- **Endpoint**: `GET /api/employees/all`
- **Description**: Retrieves all employee records
- **Response**: Array of employee objects (200)

#### Get Employee by ID
- **Endpoint**: `GET /api/employees/:id`
- **Description**: Retrieves a specific employee by ID
- **Response**: Employee object (200)

#### Update Employee
- **Endpoint**: `PUT /api/employees/update/:id`
- **Description**: Updates an existing employee record
- **Request Body**: Same as create employee
- **Response**: Success message (200)

#### Delete Employee
- **Endpoint**: `DELETE /api/employees/delete/:id`
- **Description**: Deletes an employee record
- **Response**: Success message (200)

### Departments

#### Create Department
- **Endpoint**: `POST /api/department/create`
- **Description**: Creates a new department
- **Request Body**:
```json
{
  "department_name": "string"
}
```
- **Response**: Created department object (201)

#### Get All Departments
- **Endpoint**: `GET /api/department/all`
- **Description**: Retrieves all departments
- **Response**: Array of department objects (200)

#### Get Department by ID
- **Endpoint**: `GET /api/department/:id`
- **Description**: Retrieves a specific department by ID
- **Response**: Department object (200)

#### Update Department
- **Endpoint**: `PUT /api/department/update/:id`
- **Description**: Updates an existing department
- **Request Body**: Same as create department
- **Response**: Success message (200)

#### Delete Department
- **Endpoint**: `DELETE /api/department/delete/:id`
- **Description**: Deletes a department record
- **Response**: Success message (200)

### Titles

#### Create Title
- **Endpoint**: `POST /api/title/create`
- **Description**: Creates a new job title
- **Request Body**:
```json
{
  "title": "string",
  "salaryGrade": "integer",
  "salary": "decimal"
}
```
- **Response**: Created title object (201)

#### Get All Titles
- **Endpoint**: `GET /api/title/all`
- **Description**: Retrieves all job titles
- **Response**: Array of title objects (200)

#### Get Title by ID
- **Endpoint**: `GET /api/title/:id`
- **Description**: Retrieves a specific title by ID
- **Response**: Title object (200)

#### Update Title
- **Endpoint**: `PUT /api/title/update/:id`
- **Description**: Updates an existing title
- **Request Body**: Same as create title
- **Response**: Success message (200)

#### Delete Title
- **Endpoint**: `DELETE /api/title/delete/:id`
- **Description**: Deletes a title record
- **Response**: Success message (200)

### Locations

#### Create Location
- **Endpoint**: `POST /api/location/create`
- **Description**: Creates a new location
- **Request Body**:
```json
{
  "location_name": "string",
  "location_code": "string",
  "country": "string"
}
```
- **Response**: Created location object (201)

#### Get All Locations
- **Endpoint**: `GET /api/location/all`
- **Description**: Retrieves all locations
- **Response**: Array of location objects (200)

#### Get Location by ID
- **Endpoint**: `GET /api/location/:id`
- **Description**: Retrieves a specific location by ID
- **Response**: Location object (200)

#### Update Location
- **Endpoint**: `PUT /api/location/update/:id`
- **Description**: Updates an existing location
- **Request Body**: Same as create location
- **Response**: Success message (200)

#### Delete Location
- **Endpoint**: `DELETE /api/location/delete/:id`
- **Description**: Deletes a location record
- **Response**: Success message (200)

### Payroll

#### Create Payroll
- **Endpoint**: `POST /api/payroll/create`
- **Description**: Creates a new payroll record
- **Request Body**:
```json
{
  "pay_period_start": "string",
  "pay_period_end": "string",
  "gross_earning": "string",
  "bonuses": "string",
  "overtime_pay": "string",
  "total_earning": "string",
  "tax_deduction": "string",
  "pension_deductions": "string",
  "other_deductions": "string",
  "total_deductions": "string",
  "net_pay": "string"
}
```
- **Response**: Created payroll object (201)

#### Get All Payrolls
- **Endpoint**: `GET /api/payroll/all`
- **Description**: Retrieves all payroll records
- **Response**: Array of payroll objects (200)

#### Get Payroll by ID
- **Endpoint**: `GET /api/payroll/:id`
- **Description**: Retrieves a specific payroll record by ID
- **Response**: Payroll object (200)

#### Update Payroll
- **Endpoint**: `PUT /api/payroll/update/:id`
- **Description**: Updates an existing payroll record
- **Request Body**: Same as create payroll
- **Response**: Success message (200)

#### Delete Payroll
- **Endpoint**: `DELETE /api/payroll/delete/:id`
- **Description**: Deletes a payroll record
- **Response**: Success message (200)

## Database Schema

### Employee Model
- `first_name` (STRING, required)
- `last_Name` (STRING, required)
- `hire_date` (DATE, required)
- `employement_status` (STRING, required)
- `base_salary` (DECIMAL, required)
- `pay_type` (STRING, required)

### Department Model
- `department_name` (STRING, required)
- **Relationship**: Has many Employees (cascade delete)

### Title Model
- `title` (STRING, required)
- `salaryGrade` (INTEGER, required)
- `salary` (DECIMAL, required)
- **Relationship**: Has many Employees (cascade delete)

### Location Model
- `location_name` (STRING, required)
- `location_code` (STRING, required)
- `country` (STRING, required)

### Payroll Model
- `pay_period_start` (STRING, required)
- `pay_period_end` (STRING, required)
- `gross_earning` (STRING, required)
- `bonuses` (STRING, optional)
- `overtime_pay` (STRING, optional)
- `total_earning` (STRING, required)
- `tax_deduction` (STRING, optional)
- `pension_deductions` (STRING, optional)
- `other_deductions` (STRING, optional)
- `total_deductions` (STRING, required)
- `net_pay` (STRING, required)
- **Relationship**: Has many Employees (cascade delete)

## Error Handling

- **400 Bad Request**: Missing required fields
- **500 Internal Server Error**: Database or server errors
- **200/201 Success**: Successful operations

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 5000 and automatically sync the database schema.

## Health Check

- **Endpoint**: `GET /`
- **Response**: "Hello this is bravetalkarenAI logic code"

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for database operations
- **MySQL** - Database
- **CORS** - Cross-origin resource sharing
- **bcryptjs** - Password hashing (if authentication is implemented)
- **jsonwebtoken** - JWT tokens (if authentication is implemented)

## Notes

- The server uses Sequelize for database operations and automatically syncs models on startup
- All monetary values in payroll are stored as strings (consider changing to DECIMAL type for better precision)
- Employee model has a field name inconsistency: `last_Name` (with capital N) vs other fields
- The console log shows port 3001 but the server actually runs on port 5000
