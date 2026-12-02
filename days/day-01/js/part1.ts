export function part1(input: string): number {
  const arr = new Array(1000)
  arr.fill(0)
  input
    .split("\n")
    .map(x => parseInt(x))
    .forEach((x) => arr[x] += 1)
  const res1 = [-Infinity, -Infinity, -Infinity]

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) continue;

    for (let j = 2; j >= 0; j--) {
      if (res1[j] !== -1 && arr[res1[j]] >= arr[i])
        break;

      if (j < 2) res1[j + 1] = res1[j];

      res1[j] = i;
    }
  }
  return res1.reduce((acc, x) => acc * x, 1)
}


export function part2(input: string): number {
  const arr = new Array(1000)
  arr.fill(0)
  input
    .split("\n")
    .map(x => parseInt(x))
    .forEach((x) => arr[x] += 1)
  const sorted = arr
    .filter(Boolean)
    .toSorted((a, b) => a - b)
    .slice(0, 3)
  const res = []
  res[0] = arr.indexOf(sorted[0])
  if (sorted[0] == sorted[1])
    res[1] = arr.indexOf(sorted[1], res[0] + 1)
  else
    res[1] = arr.indexOf(sorted[1])

  if (sorted[1] == sorted[2])
    res[2] = arr.indexOf(sorted[2], res[1] + 1)
  else
    res[2] = arr.indexOf(sorted[2])

  return res.reduce((acc, x) => acc * x, 1)
}
