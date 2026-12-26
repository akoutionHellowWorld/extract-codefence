import { expect, test } from "bun:test"
import { extractCodefence } from "../index"

test("extractCodefence 1", () => {
  expect(extractCodefence("```tsx\nconsole.log('hello')\n```")).toBe("console.log('hello')")
})

test("extractCodefence 2", () => {
  expect(extractCodefence("```\nconsole.log('hello')\n```")).toBe("console.log('hello')")
})

test("keeps literal backticks inside the first fenced block", () => {
  const code = 'const delimiter = "```"\nconsole.log(delimiter)'
  const markdown = ["```ts", code, "```", "```ts", "other()", "```"].join("\n")
  expect(extractCodefence(markdown)).toBe(code)
})

test("still extracts a single-line fence before a multiline block", () => {
  expect(extractCodefence("```first()```\n```ts\nother()\n```")).toBe("first()")
})
