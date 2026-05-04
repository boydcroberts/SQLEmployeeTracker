const view = require("./view")
const add = require("./add")
const update = require("./update")
const del = require("./delete")

const validateString = string =>
  string.match(/^[a-zA-Z\ ]+$/)
    ? true
    : "This field can only contain letters and spaces."

const validateWholeDollars = value => {
  if (typeof value === "string" && value.trim() === "") {
    return "Enter a whole-dollar salary between 0 and 10000000000000."
  }

  const salary = Number(value)

  return Number.isInteger(salary) && salary >= 0 && salary <= 10000000000000
    ? true
    : "Enter a whole-dollar salary between 0 and 10000000000000."
}

const prompts = {
  view: view,
  add: () => add(validateString, validateWholeDollars),
  update: () => update(validateString, validateWholeDollars),
  delete: del,
}

module.exports = prompts
