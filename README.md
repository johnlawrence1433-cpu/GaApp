# School Clinic Attendance App

A web application for recording school clinic attendance and managing student records.

## Tech Stack
- **Backend:** Node.js, Express, SQLite, Sequelize
- **Frontend:** React, Vite, Axios
- **Styling:** CSS

## Prerequisites
- Node.js installed

## Setup & Run

### 1. Backend
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run start
   # or for development with auto-restart:
   npm run dev
   ```
   The server runs on `http://localhost:5000`.

### 2. Frontend
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:5173`.

## Usage
- **Attendance Log:** The home page lists all clinic visits. Use the form to record a new visit for a student.
- **Students Directory:** Manage student records (Add, Edit, Delete).
