# BME Management System

A web-based system for managing biomedical equipment, hospital departments, and maintenance activities.

It helps organize equipment records, track equipment status, and manage preventive and corrective maintenance.

The system aims to improve equipment tracking and support efficient maintenance workflows in healthcare facilities.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Contact](#contact)
- [Acknowledgments](#acknowledgments)

## Features

### 1. User Management
- User registration and login.
- Administrator and Engineer roles.
- Invitation-based engineer registration.
- Protected access using cookie-based authentication.

### 2. Department Management
- Add and view hospital departments.
- Assign equipment to departments.

### 3. Equipment Management
- Register and update equipment information.
- Track equipment status and location.
- View equipment details.

### 4. Preventive Maintenance (PM)
- Create maintenance schedules.
- Set maintenance intervals and due dates.
- Assign engineers.
- Record inspections and maintenance activities.

### 5. Corrective Maintenance (CM)
- Report equipment faults.
- Track repair progress.
- Record diagnoses and corrective actions.
- Document spare parts and repair costs.
- View maintenance history.

### 6. Additional Modules
- Inventory management.
- Equipment transfers between departments.
- Equipment statistics.
- Flagged equipment for quick access.

Note: Inventory, Transfers, and Statistics are currently frontend-only modules.

## Installation

### Prerequisites
- Node.js and npm
- MongoDB

### 1. Clone the Repository

```bash
git clone https://github.com/bmekawthar/bme-managment-system.git
cd bme-managment-system
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Keep your environment variables private. Never upload the `.env` file to GitHub.

### 5. Configure MongoDB

Make sure MongoDB is running locally.

The database connection is currently configured in:

`backend/Config/db.js`

### 6. Create the Administrator Account

From the `backend` folder, run this command once during the initial setup:

```bash
node createAdmin.js
```

### 7. Start the Backend

From the `backend` folder:

```bash
node app.js
```

### 8. Start the Frontend

Open a new terminal in the project root:

```bash
npm run dev
```

Open the application at:

`http://localhost:5173`

## Usage

1. Log in as an Administrator or Engineer.
2. Administrators can generate invitation codes for new engineers.
3. Add and manage hospital departments.
4. Register equipment and assign it to departments.
5. Create preventive maintenance schedules and records.
6. Report equipment faults and manage corrective maintenance.
7. Review equipment information and maintenance history.

## Technologies

### Frontend
- React.js
- JavaScript
- CSS
- Vite
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Cookie Parser

### Development Tools
- Visual Studio Code
- Postman
- MongoDB Compass
- Git and GitHub
- Vercel

## Project Structure

```text
bme-managment-system/
├── backend/
│   ├── Config/
│   ├── Controllers/
│   ├── Middleware/
│   ├── Models/
│   ├── Routes/
│   ├── Services/
│   ├── Validators/
│   ├── app.js
│   └── createAdmin.js
│
├── public/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── Utils/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## Contact

- **GitHub:** https://github.com/bmekawthar
- **Repository:** https://github.com/bmekawthar/bme-managment-system
- **Frontend Deployment:** https://bme-managment-system.vercel.app

Note: The frontend is deployed on Vercel. The backend and MongoDB database are currently configured for local development.

## Acknowledgments

Developed as part of Biomedical Engineering studies, combining engineering knowledge with software development to support medical equipment management and maintenance.
