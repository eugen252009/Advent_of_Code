import { test } from "node:test"
import assert from "node:assert/strict"
import { part1 } from "./part1.ts"
import { part2, part2_extender } from "./part2.ts"
import { readFileSync } from "fs"
const i = readFileSync(new URL("../input", import.meta.url), "utf8").trim()
const tape = "rvbgyo"

test("Day 02 - Part 1", () => {
  assert.strictEqual(part1("o"), 1)
  assert.strictEqual(part1("y"), 2)
  assert.strictEqual(part1("g"), 3)
  assert.strictEqual(part1("b"), 4)
  assert.strictEqual(part1("v"), 5)
  assert.strictEqual(part1("r"), 6)
  assert.strictEqual(part1("rr"), 12)
  assert.strictEqual(part1("oo"), 7)
  assert.strictEqual(part1("ro"), 7)
  assert.strictEqual(part1("ob"), 4)

  assert.strictEqual(part1("obbvb"), 16)
  assert.strictEqual(part1("roygbv"), 11)
  assert.strictEqual(part1("vbgyor"), 30)
  assert.strictEqual(part1("vvvvvv"), 35)

  assert.strictEqual(part1(i), 3546)
})
test("Day 02 - Part 2", () => {
  assert.strictEqual(part2_extender(tape), "rvbgyo")
  assert.strictEqual(part2_extender("vrvbvg"), "rvvvbg")

  assert.strictEqual(part2("rybryb"), 32)
  assert.strictEqual(part2("vrvbvg"), 33)
  assert.strictEqual(part2("groovyyoyo"), 55)
  assert.strictEqual(part2("roygbvroygbvroygbv"), 103)

  assert.strictEqual(part2(i), 5761)
})
