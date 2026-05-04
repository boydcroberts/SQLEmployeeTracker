const db = require("../../db/connection")

const viewHandlers = require("./view")
const addHandlers = require("./add")
const updateHandlers = require("./update")
const deleteHandlers = require("./delete")

const normalizeQuery = query =>
  typeof query === "string" ? { sql: query, values: [] } : query

const display = async query => {
  const { sql, values = [] } = normalizeQuery(query)

  return db
    .promise()
    .query(sql, values)
    .then(([rows]) => {
      console.log(`\n`)
      console.table(rows)
      console.log(`\n`)
    })
    .catch(err => console.log(`\n ${err} \n`))
}

const select = async query => {
  const { sql, values = [] } = normalizeQuery(query)

  return db
    .promise()
    .query(sql, values)
    .then(([rows]) => rows)
    .catch(err => console.log(`\n ${err} \n`))
}

const execute = async (query, message) => {
  const { sql, values = [] } = normalizeQuery(query)

  return db
    .promise()
    .execute(sql, values)
    .then(() => {
      console.log(`\n ${message} \n`)
    })
    .catch(err => console.log(`\n ${err} \n`))
}

const handlers = {
  end: () => db.end(),
  view: viewHandlers(display),
  add: addHandlers(select, execute),
  update: updateHandlers(select, execute),
  delete: deleteHandlers(select, execute),
}

module.exports = handlers
