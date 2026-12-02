# Student Management System

A simple, responsive web application for maintaining student records. This academic mini project demonstrates front-end development, form validation, CRUD operations, searching, and browser-based data storage.

## Technologies Used
- HTML5 – page structure
- CSS3 – styling and responsive layout
- JavaScript – application logic and interactivity
- Browser Local Storage – saves records in the current browser

## Features
- Add student records with name, student ID, email, department, year, and phone number.
- View all saved student records in a directory table.
- Edit existing student details.
- Delete records with a confirmation prompt.
- Search by student name, ID, email, or department.
- Validate required fields, email format, phone number, and duplicate student IDs.
- Responsive layout for desktop and mobile screens.
- Save records in browser Local Storage so they remain after refreshing the same browser.

## Project Structure
```text
student-management-system/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Execution Instructions

### Requirements
- A modern web browser such as Google Chrome, Microsoft Edge, or Firefox.
- No additional packages or database installation is required.

### Run the project
1. Clone this repository:
   ```bash
   git clone https://github.com/pavanp0798-hub/student-management-system.git
   ```
2. Open the project folder:
   ```bash
   cd student-management-system
   ```
3. Open `index.html` in your web browser.

Alternatively, open the folder in Visual Studio Code and use the Live Server extension to launch `index.html`.

## How to Use
1. Fill in the student details in the form.
2. Select **Add Student** to save a record.
3. Use the search field to find a student.
4. Select **Edit** to update a record.
5. Select **Delete** to remove a record after confirmation.

## Data Storage Note
This beginner-friendly version uses browser Local Storage. Records are stored only in the browser profile where they were created; they are not shared between different devices or users. Use sample data only.

## Project Objective
The objective is to demonstrate how a basic student record management application can be designed using HTML, CSS, and JavaScript.

## Author
Pavan Kumar Reddy C
