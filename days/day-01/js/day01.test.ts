//@ts-ignore
import { test } from "node:test"
//@ts-ignore
import assert from "node:assert/strict"
import { part1, part2 } from "./part1.ts"
//@ts-ignore
import { readFileSync } from "fs"
const i = readFileSync(new URL("../input", import.meta.url), "utf8").trim()

test("Day 01 - Part 1", () => {
  assert.strictEqual(part1(i), 76923790)
})
test("Day 01 - Part 2", () => {
  assert.strictEqual(part2(i), 117046800)
})
