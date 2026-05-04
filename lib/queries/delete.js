const { asInteger } = require("./helpers")

module.exports = {
    department: answers => ({
      sql: `
        DELETE FROM 
          departments 
        WHERE 
          id = ?
      `,
      values: [asInteger(answers.department, "department id", { min: 1 })],
    }),
  
    role: answers => ({
      sql: `
        DELETE FROM 
          roles 
        WHERE 
          id = ?
      `,
      values: [asInteger(answers.role, "role id", { min: 1 })],
    }),
  
    employee: answers => ({
      sql: `
        DELETE FROM 
          employees 
        WHERE 
          id = ?
      `,
      values: [asInteger(answers.employee, "employee id", { min: 1 })],
    }),
  }
