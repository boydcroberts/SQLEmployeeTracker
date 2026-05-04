const { asBooleanBit, asInteger, asOptionalInteger } = require("./helpers")

module.exports = {
    department: ({ name }) => ({
      sql: `
        INSERT INTO 
          departments (name) 
        VALUES 
          (?)
      `,
      values: [name],
    }),
  
    role: ({ title, salary, department }) => ({
      sql: `
        INSERT INTO 
          roles (title, salary, department_id) 
        VALUES (
          ?
          , ?
          , ?)
      `,
      values: [
        title,
        asInteger(salary, "salary"),
        asInteger(department, "department id", { min: 1 }),
      ],
    }),
  
    employee: ({ firstName, lastName, manager, roleId, isManager }) => ({
      sql: `
        INSERT INTO 
          employees (first_name, last_name, manager_id, role_id, is_manager)
        VALUES (
          ?
          , ?
          , ?
          , ?
          , ?)
      `,
      values: [
        firstName,
        lastName,
        asOptionalInteger(manager, "manager id", { min: 1 }),
        asInteger(roleId, "role id", { min: 1 }),
        asBooleanBit(isManager),
      ],
    }),
  }
