# Patient Admission Management System

A full-stack web application that helps hospital staff manage admitted patients and their medical admission records.

## Technologies Used

- **Frontend:** React.js, Vite, CSS
- **Backend:** Java, Spring Boot, Spring Data JPA
- **Database:** MySQL
- **Build Tools:** Maven, npm

## Features

- Add new patients
- View all patient records
- Edit existing patient details
- Delete patients with confirmation
- Search patients by name
- Filter patients by Ward, Department, and Doctor
- Filter patients by admission status
- Mark patients as Discharged
- Dashboard statistics
- Frontend and backend form validation
- Responsive design for desktop, tablet, and mobile devices

## Patient Information

The application manages the following patient details:

- Name
- Age
- Gender
- Ward
- Department
- Doctor
- Admission Date
- Status (Admitted / Discharged)

## Validation Rules

- **Name:** Required, letters only.
- **Age:** Required, between 0 and 120.
- **Gender:** Required.
- **Ward:** Required.
- **Department:** Required.
- **Doctor:** Required.
- **Admission Date:** Required and cannot be a future date.
- **Backend Validation:** Invalid data must be rejected with clear error messages.

## Prerequisites

Install the following before running the application:

- Java 21 or later
- Apache Maven
- Node.js and npm
- MySQL Server

## Database Configuration

1. Start your MySQL Server.
2. Create a database named `patient_db`.
3. Open `src/main/resources/application.properties`.
4. Configure the database URL and username.
5. Set the database password using the `DB_PASSWORD` environment variable.
6. Do not upload database passwords or secret keys to GitHub.

## How to Run the Project

### 1. Start the Backend

Open a terminal in the main project directory:

```bash
mvn spring-boot:run
```

On Windows Command Prompt, set your database password in the same terminal before starting Spring Boot:

```cmd
set "DB_PASSWORD=your_mysql_password"
mvn spring-boot:run
```

Backend local URL:

http://localhost:8080

### 2. Start the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Frontend local URL:

http://localhost:5173

The React frontend communicates with the Spring Boot backend through the Vite development proxy.

### 3. Open the Application

Visit:

http://localhost:5173

Make sure MySQL, the backend, and the frontend are running.

## Build the Project

### Frontend Build

From the frontend directory:

```bash
npm run build
```

### Backend Build

From the main project directory:

```bash
mvn package
```

The generated backend JAR file will be available inside the `target` directory.

## REST API Documentation

Base API endpoint:

`/api/patients`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/patients` | Retrieve all patients |
| POST | `/api/patients` | Add a new patient |
| PUT | `/api/patients/{id}` | Update patient details |
| DELETE | `/api/patients/{id}` | Delete a patient |
| PATCH | `/api/patients/{id}/discharge` | Mark a patient as discharged |

## Application Screenshots

### Patient Management Dashboard

![Patient Dashboard](screenshots/dashboard.png)

### Add Patient Form

![Add Patient](screenshots/add-patient.png)

### Search and Filters

![Search and Filters](screenshots/filter-search.png)

### Responsive Mobile View

![Mobile View](screenshots/mobile-view.png)

## Project Links

### Local Development

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8080
- **Patient API:** http://localhost:8080/api/patients

### Public Deployment

- **Live Frontend:** To be added after deployment.
- **Live Backend API:** To be added after deployment.
- **GitHub Repository:** To be added after repository creation.

## Author

Your Full Name

Software Engineer Intern – Round 1 Assignment