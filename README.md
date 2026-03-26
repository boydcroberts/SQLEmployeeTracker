# SQL Employee Tracker

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![Inquirer](https://img.shields.io/badge/Inquirer-CLI-blue?style=flat)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat)

## About

A command-line application to manage a company's employee database using Node.js, Inquirer, and MySQL. View and manage departments, roles, and employees through an interactive terminal interface with formatted table output.

## Features

- View all departments, roles, and employees
- Add new departments, roles, and employees
- Update employee roles
- Interactive CLI prompts with Inquirer
- Formatted table output with console.table
- MySQL database with schema and seed files
- Environment variable configuration with dotenv

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Database | MySQL, mysql2 |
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

# Set up the database (in MySQL CLI)
# SOURCE db/schema.sql;
# SOURCE db/seeds.sql;

# Start the application
npm start
```

## Project Structure

```
SQLEmployeeTracker/
├── db/
├── lib/
├── index.js
└── package.json
```

---

> Built by [coleyrockin](https://github.com/coleyrockin)# SQLEmployeeTracker
Command-line application from scratch to manage a company's employee database, using Node.js, Inquirer, and MySQL.

## Description
* Functional application.
* GitHub repository with a unique name and a README describing the project.
* The command-line application should allow users to:
    * Add Departments, Roles, Employees
    * View Departments, Roles, Employees
    * Update Employee Roles

## User Story
```
As a business owner
I want to be able to view and manage the departments, roles, and employees in my company.
```
- [Link to video use of application](https://drive.google.com/file/d/1Rn51DRToBUI3DgCbsF98dnD_fNDQK9VN/view)

### Tech
- Inquirer
- MySQL2
- Console.table
- Javascript
- Node.js
- Dotenv

### Installation
1. Clone from GitHub
2. Open project directory, then npm install to install all required dependencies

### Usage
1. Install npm init -y
2. Npm i inquirer mysql2 console.table dotenv
3. Make sure to SOURCE schema.sql, and seeds.sql files in mySQL command line before running index.js so that tables render correctly.
4. Run "node index.js" or "npm start"
5. Run through prompts/menu as required

### Screenshot
![img](./assets/images/SQLtracker.png)

### Contact or questions
[Coleyrockin Github](https://github.com/coleyrockin)

[Coleyrockin@aol.com](mailto:coleyrockin@aol.com)

