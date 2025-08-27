## Task Management System
Task Management System is a full-stack web application for managing tasks with a clean, modern, and responsive interface. It allows users to add, update, delete, and view tasks with ease.

## File Structure

text
Task Management System/
├── index.html          # Main application page
├── style.css           # All CSS styles
├── script.js           # JavaScript functionality
├── db_connection.php   # Database connection settings
├── add_task.php        # API endpoint for adding tasks
├── edit_task.php       # API endpoint for editing tasks
├── delete_task.php     # API endpoint for deleting tasks
├── view_tasks.php      # API endpoint for viewing tasks
├── database.sql        # Database schema and sample data
└── README.md           # This file

## Features
Add new tasks with title, description, and status

View all tasks in an attractive card layout

Filter tasks by status (All, Pending, In Progress, Completed)

Edit existing tasks

Delete tasks with confirmation

Responsive design that works on desktop and mobile

Clean, professional UI with smooth animations

Form validation and error handling


## sql
-- Execute the SQL commands in database.sql
-- Or import the file directly through your database tool

## Configure Database Connection
Edit the db_connection.php file with your database credentials:

php
// Database configuration
$host = 'localhost';      // Your database host
$dbname = 'task_management'; // Your database name
$username = 'root';       // Your database username
$password = '';           // Your database password

## Usage
Adding a Task: Fill out the form on the left side of the page and click "Add Task"

Viewing Tasks: All tasks are displayed on the right side of the page

Filtering Tasks: Use the dropdown to filter tasks by status

Editing a Task: Click the "Edit" button on any task card

Deleting a Task: Click the "Delete" button on any task card and confirm

## Customization
You can customize the application by:

Modifying the color scheme in style.css

Changing the database structure in database.sql

Adding new features to the PHP API endpoints

Extending the JavaScript functionality in script.js