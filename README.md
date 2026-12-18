# Maryville Scots XC Schedule

A full-stack web application designed for Maryville College cross-country student-athletes to submit their class schedules. The application provides a centralized way to collect course schedules, helping coaches and administrators coordinate team activities around students' academic commitments.

## Features

- **Student Accounts:** Students can create accounts and log in to access the scheduling form.
- **Course Scheduling:** Students can submit their courses, meeting times, and days of the week.
- **Schedule Validation:** Validates course codes and ensures required class and time information is provided.
- **Multiple Class Entries:** Supports up to 18 courses per student, with multiple meeting times per course.
- **Administrator Access:** Provides a separate administrator login and interface.
- **Database Integration:** Stores account information and submitted schedules in a MySQL database.

## Technologies Used

- **Frontend:** React, JavaScript, HTML, CSS
- **Backend:** PHP
- **Database:** MySQL
- **Development Tools:** Vite, MAMP, npm

## Project Structure

```text
xc_schedules/
├── backend/
│   ├── config.example.php
│   ├── loginReadData.php
│   ├── signupAddData.php
│   └── studentAddData.php
├── public/
├── src/
│   ├── components/
│   ├── css/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- MAMP or another local PHP/MySQL development environment
- A MySQL database configured for the application

### 1. Clone the Repository

```bash
git clone https://github.com/TylerTangel/XC_Website.git
cd XC_Website
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure the Backend

Copy the PHP files from the repository's `backend/` directory into your local PHP server directory.

For a typical MAMP installation, the application endpoints are expected under:

```text
C:\MAMP\htdocs\reactapp\
```

Copy `config.example.php` into that directory and rename the copy to `config.php`.

Update the database connection settings in `config.php` with your local MySQL credentials. The actual configuration file is excluded from version control to protect database credentials.

### 4. Set Up the Database

Create a MySQL database named:

```text
xc_schedules
```

Configure the database tables and columns required by the PHP backend before running the application.

### 5. Run the Application

Start the MAMP Apache and MySQL servers.

In the project directory, run:

```bash
npm run dev
```

Open the local development URL provided by Vite, typically:

```text
http://localhost:5173
```

The frontend communicates with the PHP backend at:

```text
http://localhost/reactapp/
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production frontend build |
| `npm run lint` | Runs ESLint to check code quality |
| `npm run preview` | Previews the production build locally |

## Development Notes

This project was developed to help support Maryville College's cross-country program by making it easier to collect and organize student-athlete class schedules.

The application is designed to run locally with a React frontend and a PHP/MySQL backend. It is not currently configured as a publicly hosted application.

## Author

**Tyler Tangel**

[GitHub Profile](https://github.com/TylerTangel)# Maryville Scots XC Schedule

A full-stack web application designed for Maryville College cross-country student-athletes to submit their class schedules. The application provides a centralized way to collect course schedules, helping coaches and administrators coordinate team activities around students' academic commitments.

## Features

- **Student Accounts:** Students can create accounts and log in to access the scheduling form.
- **Course Scheduling:** Students can submit their courses, meeting times, and days of the week.
- **Schedule Validation:** Validates course codes and ensures required class and time information is provided.
- **Multiple Class Entries:** Supports up to 18 courses per student, with multiple meeting times per course.
- **Administrator Access:** Provides a separate administrator login and interface.
- **Database Integration:** Stores account information and submitted schedules in a MySQL database.

## Technologies Used

- **Frontend:** React, JavaScript, HTML, CSS
- **Backend:** PHP
- **Database:** MySQL
- **Development Tools:** Vite, MAMP, npm

## Project Structure

```text
xc_schedules/
├── backend/
│   ├── config.example.php
│   ├── loginReadData.php
│   ├── signupAddData.php
│   └── studentAddData.php
├── public/
├── src/
│   ├── components/
│   ├── css/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- MAMP or another local PHP/MySQL development environment
- A MySQL database configured for the application

### 1. Clone the Repository

```bash
git clone https://github.com/TylerTangel/XC_Website.git
cd XC_Website
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure the Backend

Copy the PHP files from the repository's `backend/` directory into your local PHP server directory.

For a typical MAMP installation, the application endpoints are expected under:

```text
C:\MAMP\htdocs\reactapp\
```

Copy `config.example.php` into that directory and rename the copy to `config.php`.

Update the database connection settings in `config.php` with your local MySQL credentials. The actual configuration file is excluded from version control to protect database credentials.

### 4. Set Up the Database

Create a MySQL database named:

```text
xc_schedules
```

Configure the database tables and columns required by the PHP backend before running the application.

### 5. Run the Application

Start the MAMP Apache and MySQL servers.

In the project directory, run:

```bash
npm run dev
```

Open the local development URL provided by Vite, typically:

```text
http://localhost:5173
```

The frontend communicates with the PHP backend at:

```text
http://localhost/reactapp/
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production frontend build |
| `npm run lint` | Runs ESLint to check code quality |
| `npm run preview` | Previews the production build locally |

## Development Notes

This project was developed to help support Maryville College's cross-country program by making it easier to collect and organize student-athlete class schedules.

The application is designed to run locally with a React frontend and a PHP/MySQL backend. It is not currently configured as a publicly hosted application.

## Author

**Tyler Tangel**

[GitHub Profile](https://github.com/TylerTangel)# Maryville Scots XC Schedule

A full-stack web application designed for Maryville College cross-country student-athletes to submit their class schedules. The application provides a centralized way to collect course schedules, helping coaches and administrators coordinate team activities around students' academic commitments.

## Features

- **Student Accounts:** Students can create accounts and log in to access the scheduling form.
- **Course Scheduling:** Students can submit their courses, meeting times, and days of the week.
- **Schedule Validation:** Validates course codes and ensures required class and time information is provided.
- **Multiple Class Entries:** Supports up to 18 courses per student, with multiple meeting times per course.
- **Administrator Access:** Provides a separate administrator login and interface.
- **Database Integration:** Stores account information and submitted schedules in a MySQL database.

## Technologies Used

- **Frontend:** React, JavaScript, HTML, CSS
- **Backend:** PHP
- **Database:** MySQL
- **Development Tools:** Vite, MAMP, npm

## Project Structure

```text
xc_schedules/
├── backend/
│   ├── config.example.php
│   ├── loginReadData.php
│   ├── signupAddData.php
│   └── studentAddData.php
├── public/
├── src/
│   ├── components/
│   ├── css/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- MAMP or another local PHP/MySQL development environment
- A MySQL database configured for the application

### 1. Clone the Repository

```bash
git clone https://github.com/TylerTangel/XC_Website.git
cd XC_Website
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure the Backend

Copy the PHP files from the repository's `backend/` directory into your local PHP server directory.

For a typical MAMP installation, the application endpoints are expected under:

```text
C:\MAMP\htdocs\reactapp\
```

Copy `config.example.php` into that directory and rename the copy to `config.php`.

Update the database connection settings in `config.php` with your local MySQL credentials. The actual configuration file is excluded from version control to protect database credentials.

### 4. Set Up the Database

Create a MySQL database named:

```text
xc_schedules
```

Configure the database tables and columns required by the PHP backend before running the application.

### 5. Run the Application

Start the MAMP Apache and MySQL servers.

In the project directory, run:

```bash
npm run dev
```

Open the local development URL provided by Vite, typically:

```text
http://localhost:5173
```

The frontend communicates with the PHP backend at:

```text
http://localhost/reactapp/
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production frontend build |
| `npm run lint` | Runs ESLint to check code quality |
| `npm run preview` | Previews the production build locally |

## Development Notes

This project was developed to help support Maryville College's cross-country program by making it easier to collect and organize student-athlete class schedules.

The application is designed to run locally with a React frontend and a PHP/MySQL backend. It is not currently configured as a publicly hosted application.

## Author

**Tyler Tangel**

[GitHub Profile](https://github.com/TylerTangel)