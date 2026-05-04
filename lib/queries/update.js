const { asBooleanBit, asInteger, asOptionalInteger } = require("./helpers")

module.exports = {
    role: answers => ({
      sql: `
        UPDATE 
          roles 
        SET 
          salary = ? 
        WHERE 
          id = ?
      `,
      values: [
        asInteger(answers.salary, "salary"),
        asInteger(answers.role, "role id", { min: 1 }),
      ],
    }),
  
    employee: (answers, targetEmployee) => ({
      sql: `
          UPDATE 
              employees
          SET
              first_name = ?
              , last_name = ?
              , manager_id = ?
              , role_id = ?
              , is_manager = ? 
              WHERE 
                id = ?
      `,
      values: [
        answers.firstName || targetEmployee.first_name,
        answers.lastName || targetEmployee.last_name,
        answers.managerId === undefined
          ? asOptionalInteger(targetEmployee.manager_id, "manager id", { min: 1 })
          : asOptionalInteger(answers.managerId, "manager id", { min: 1 }),
        answers.roleId === undefined
          ? asInteger(targetEmployee.role_id, "role id", { min: 1 })
          : asInteger(answers.roleId, "role id", { min: 1 }),
        answers.isManager === undefined
          ? asBooleanBit(targetEmployee.is_manager)
          : asBooleanBit(answers.isManager),
        asInteger(answers.id, "employee id", { min: 1 }),
      ],
    }),
  }
