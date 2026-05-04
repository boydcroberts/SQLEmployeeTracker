const fs = require("fs")
const path = require("path")
const mysql = require("mysql2/promise")

require("dotenv").config()

const readSql = fileName =>
  fs.readFileSync(path.join(__dirname, fileName), "utf8")

const seed = async () => {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true,
  })

  try {
    await connection.query(readSql("schema.sql"))
    await connection.query(readSql("seeds.sql"))
    console.log("Database seeded.")
  } finally {
    await connection.end()
  }
}

seed().catch(error => {
  console.error(error)
  process.exit(1)
})
