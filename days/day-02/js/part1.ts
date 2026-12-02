//const tape = "roygbv"
export function part1(input: string) {
  let counter = 0
  for (let i = 0; i < input.length; i++)
    counter += walk(counter, input[i]!);
  return counter
}

function walk(position: number, char: string): number {
  const diff = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 }
  //@ts-ignore
  const start = ((diff[char] - position) % 6 + 6) % 6
  return start === 0 ? 6 : start
}
