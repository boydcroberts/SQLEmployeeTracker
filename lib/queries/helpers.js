const asInteger = (value, field, { min = 0 } = {}) => {
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "")
  ) {
    throw new Error(`${field} must be an integer greater than or equal to ${min}.`)
  }

  const number = Number(value)

  if (!Number.isInteger(number) || number < min) {
    throw new Error(`${field} must be an integer greater than or equal to ${min}.`)
  }

  return number
}

const asOptionalInteger = (value, field, options) => {
  if (value === null || value === undefined || value === "") {
    return null
  }

  return asInteger(value, field, options)
}

const asBooleanBit = value => (value ? 1 : 0)

module.exports = { asInteger, asOptionalInteger, asBooleanBit }
