# SQL Employee Tracker

![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat&logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=flat&logo=mysql&logoColor=white)
![Inquirer](https://img.shields.io/badge/Inquirer-CLI-green?style=flat)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat)

## About

A command-line application for managing a company employee database built with Node.js, Inquirer, and MySQL. Allows business owners to view and manage departments, roles, and employees through an interactive terminal interface.

## Features

- **View All** — Display departments, roles, and employees in formatted tables
- **Add Records** — Create new departments, roles, and employees
- **Update Roles** — Change an employee's role assignment
- **Manager View** — View employees grouped by their manager
- **Department Budget** — Calculate total utilized budget per department
- **Interactive CLI** — Inquirer-driven menu navigation
- **Formatted Output** — console.table for clean terminal display

## Tech Stack

| Category | Technology |
|----------|------------|
| Runtime | Node.js |
| Database | MySQL |
| CLI | Inquirer |
| Display | console.table |
| Config | dotenv |

## Getting Started

```bash
# Clone the repository
git clone https://github.com/coleyrockin/SQLEmployeeTracker.git
cd SQLEmployeeTracker

# Install dependencies
npm install

# Set up environment variables
# Create .env with DB_NAME, DB_USER, DB_PASSWORD

# Create and seed the database
mysql -u root -p < db/schema.sql
mysql -u root -p < db/seeds.sql

# Run the application
node index.js
```

## Project Structure

```
SQLEmployeeTracker/
├── assets/images/  # Demo screenshots
├── db/             # Schema and seed SQL files
├── lib/            # Query and prompt modules
├── index.js        # Application entry point
└── package.json
```

---

Built by [Boyd Roberts](https://github.com/coleyrockin)
