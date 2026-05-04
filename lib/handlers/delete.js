const inquirer = require("inquirer")
const prompts = require("../prompts")
const queries = require("../queries")

module.exports = function (select, execute) {
  return {
    department: async () => {
      const departments = await select(queries.view.departments)
      const answers = await inquirer.prompt(
        prompts.delete.department(departments)
      )

      if (!answers.confirmDelete) {
        return console.log("\n Delete cancelled. \n")
      }

      const sql = queries.delete.department(answers)
      const department = departments.find(
        department => department.id === answers.department
      )
      const message = `The ${department.name} department has been successfully deleted.`
      return execute(sql, message)
    },

    role: async () => {
      const roles = await select(queries.view.roles({ sort: "" }))
      const answers = await inquirer.prompt(prompts.delete.role(roles))

      if (!answers.confirmDelete) {
        return console.log("\n Delete cancelled. \n")
      }

      const sql = queries.delete.role(answers)
      const role = roles.find(role => role.id === answers.role)
      const message = `The ${role.title} role has been successfully deleted.`
      return execute(sql, message)
    },

    employee: async () => {
      const employees = await select(queries.view.employees({ sort: "" }))
      const answers = await inquirer.prompt(prompts.delete.employee(employees))

      if (!answers.confirmDelete) {
        return console.log("\n Delete cancelled. \n")
      }

      const sql = queries.delete.employee(answers)
      const employee = employees.find(employee => employee.id === answers.employee)
      const message = `The employee ${employee.first_name} ${employee.last_name} has been successfully deleted.`
      return execute(sql, message)
    },
  }
}
