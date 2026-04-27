# Fitness Tracker with MySQL

A simple fitness dashboard website connected to a MySQL database.

## Prerequisites

### 1. Install XAMPP (Recommended for Students)

1. Download XAMPP from: https://www.apachefriends.org/
2. Run the installer and keep default settings.
3. Open **XAMPP Control Panel**.
4. Click **Start** on `Apache` and `MySQL`.

### 2. Set Up the Database

1. Open your browser and go to: `http://localhost/phpmyadmin`
2. Click **SQL** tab at the top.
3. Copy and paste the contents of `db_setup.sql` into the SQL box.
4. Click **Go** to create the database and tables.

### 3. Install Node.js Dependencies

Open a terminal in this project folder and run:

```bash
npm install
```

## Running the Project

### Start the Server

```bash
npm start
```

The server will run at: `http://localhost:3000`

### Open the Website

Open your browser and go to:

```
http://localhost:3000
```

## Features

- **Dashboard** — Live stats pulled from MySQL database with Chart.js chart
- **Workouts** — Add, view, and delete workouts stored in MySQL
- **Diet** — Add, view, and delete diet entries stored in MySQL
- **Reports** — Weekly summaries with progress bars based on real data

## Database Configuration

If your MySQL settings are different, edit `db.js`:

```js
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',       // Add password if you set one
    database: 'fitness_tracker'
};
```

## Troubleshooting

- **"Cannot connect to database"** — Make sure MySQL is running in XAMPP Control Panel.
- **"Port already in use"** — Change `PORT` in `server.js` to another number like `3001`.

