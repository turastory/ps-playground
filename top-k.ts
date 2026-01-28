function topKFrequent(nums: number[], k: number): string[] {
  const map: Record<number, number> = {};
  for (const num of nums) {
      map[num] = (map[num] ?? 0) + 1;
  }

  return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, k).map(a => a[0]);
};

const cases = [
  [1, 1, 1, 2, 2, 3]
]

for (const c of cases) {
  console.log(topKFrequent(c, 2))
}
