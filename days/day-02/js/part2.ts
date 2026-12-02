import { part1 } from "./part1.ts"
export function part2(input: string): number {

  const str = part2_extender(input)
  return part1(str)
}

export function part2_extender(input: string): string {
  const res = { r: 0, v: 0, b: 0, g: 0, y: 0, o: 0 }
  //@ts-ignore
  for (const char of input) res[char] += 1
  return `${"r".repeat(res.r)}${"v".repeat(res.v)}${"b".repeat(res.b)}${"g".repeat(res.g)}${"y".repeat(res.y)}${"o".repeat(res.o)}`
}

