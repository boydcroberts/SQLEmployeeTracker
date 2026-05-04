# SQL Employee Tracker

![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat&logo=node.js&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=flat&logo=mysql&logoColor=white)
![Inquirer](https://img.shields.io/badge/Inquirer-CLI-green?style=flat)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat)

## About

A Node.js command-line tool for managing a company's departments, roles, and employees against a MySQL database. Built to demonstrate parameterized SQL, schema design with cascading foreign keys, and a small but well-structured CLI architecture.

## User Story

```
As a business owner
I want to view and manage the departments, roles, and employees in my company
so I can keep our org structure and compensation data accurate.
```

## Features

- **View All** — Display departments (with rolled-up budget), roles, and employees in formatted tables
- **Add Records** — Create new departments, roles, and employees
- **Update** — Change a role's salary or any field on an employee
- **Delete** — Remove departments, roles, and employees with confirmation
- **Manager View** — Filter employees by their manager
- **Department Budget** — Calculate total utilized budget per department
- **Interactive CLI** — Inquirer-driven menu navigation
- **Formatted Output** — `console.table` for clean terminal display

## Tech Stack

| Category | Technology |
|----------|------------|
| Runtime  | Node.js (>=18) |
| Database | MySQL |
| CLI      | Inquirer |
| Display  | console.table |
| Config   | dotenv |

## Demo

[Video walkthrough](https://drive.google.com/file/d/1Rn51DRToBUI3DgCbsF98dnD_fNDQK9VN/view)

![Screenshot of the CLI](./assets/images/SQLtracker.png)

### Example output

```
? What would you like to do? View all departments

┌─────────┬────┬─────────────┬───────────────────────┐
│ (index) │ id │    name     │ total_utilized_budget │
├─────────┼────┼─────────────┼───────────────────────┤
│    0    │ 1  │   'CEO'     │       1200000         │
│    1    │ 2  │  'Sales'    │        115000         │
│    2    │ 3  │'Engineering'│        150000         │
└─────────┴────┴─────────────┴───────────────────────┘
```

## Getting Started

```bash
# Clone the repository
git clone https://github.com/coleyrockin/SQLEmployeeTracker.git
cd SQLEmployeeTracker

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your MySQL credentials. Use a least-privilege MySQL
# user for this app — do not use root.

# Create and seed the database
npm run seed
# (or SOURCE db/schema.sql and db/seeds.sql manually in the MySQL CLI)

# Run the application
npm start
```

> **Note on cascades:** the schema uses `ON DELETE CASCADE` on `roles → departments` and `employees → roles`. Deleting a department also removes its roles and the employees who held those roles. Deleting a manager sets their reports' `manager_id` to NULL.

## Project Structure

```
SQLEmployeeTracker/
├── .github/workflows/  # CI: runs npm test on push/PR
├── assets/images/      # Demo screenshots
├── db/                 # Schema, seeds, and connection module
├── lib/                # Handlers, prompts, and parameterized queries
├── test/               # Security and behavior tests
├── index.js            # Application entry point
└── package.json
```

## Tests

```
npm test
```

Covers SQL-injection resistance, integer-coercion edge cases, and confirmation behavior on deletes.

## Contact

- GitHub: [coleyrockin](https://github.com/coleyrockin)
- Email: [coleyrockin@aol.com](mailto:coleyrockin@aol.com)

---

Built by [Boyd Roberts](https://github.com/coleyrockin)
