const assert = require("assert")
const Module = require("module")

const queries = require("../lib/queries")
const prompts = require("../lib/prompts")

const tests = []

const test = (name, fn) => tests.push({ name, fn })

const withMockedInquirer = async (answer, fn) => {
  const originalLoad = Module._load
  const deleteHandlerPath = require.resolve("../lib/handlers/delete")

  Module._load = (request, parent, isMain) => {
    if (request === "inquirer") {
      return { prompt: async () => answer }
    }
    return originalLoad(request, parent, isMain)
  }

  delete require.cache[deleteHandlerPath]

  try {
    return await fn(require("../lib/handlers/delete"))
  } finally {
    Module._load = originalLoad
    delete require.cache[deleteHandlerPath]
  }
}

test("add department keeps user input out of SQL text", () => {
  const name = 'A"); DROP TABLE employees; --'
  const query = queries.add.department({ name })

  assert.strictEqual(query.sql.includes(name), false)
  assert.deepStrictEqual(query.values, [name])
})

test("add role uses numeric department value without display-string parsing", () => {
  const query = queries.add.role({
    title: "Security Engineer",
    salary: "120000",
    department: 8,
  })

  assert.deepStrictEqual(query.values, ["Security Engineer", 120000, 8])
})

test("blank salary is rejected instead of becoming zero", () => {
  assert.throws(
    () =>
      queries.add.role({
        title: "Security Engineer",
        salary: "",
        department: 8,
      }),
    /salary must be an integer/
  )
})

test("whitespace salary is rejected instead of becoming zero", () => {
  assert.throws(
    () =>
      queries.add.role({
        title: "Security Engineer",
        salary: "   ",
        department: 8,
      }),
    /salary must be an integer/
  )
})

test("role update prompt stores role id as the answer value", () => {
  const rolePrompt = prompts.update().role([
    { id: 7, department: "Engineering", title: "Developer", salary: 100 },
  ])

  assert.deepStrictEqual(rolePrompt[0].choices[0], {
    value: 7,
    name: "Engineering | Developer | current salary: $100",
  })
})

test("role update query uses the selected id value", () => {
  const query = queries.update.role({ salary: "200000", role: 7 })

  assert.deepStrictEqual(query.values, [200000, 7])
})

test("employee update preserves manager status when not changed", () => {
  const query = queries.update.employee(
    { id: 3 },
    {
      first_name: "Jane",
      last_name: "Doe",
      manager_id: 1,
      role_id: 2,
      is_manager: 1,
    }
  )

  assert.deepStrictEqual(query.values, ["Jane", "Doe", 1, 2, 1, 3])
})

test("cancelled department delete does not execute SQL", async () => {
  let executions = 0

  await withMockedInquirer(
    { department: 1, confirmDelete: false },
    async makeDeleteHandlers => {
      const handlers = makeDeleteHandlers(
        async () => [{ id: 1, name: "Sales" }],
        async () => {
          executions += 1
        }
      )

      await handlers.department()
    }
  )

  assert.strictEqual(executions, 0)
})

const run = async () => {
  for (const { name, fn } of tests) {
    await fn()
    console.log(`ok - ${name}`)
  }
}

run().catch(error => {
  console.error(error)
  process.exit(1)
})
