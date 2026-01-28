let d = 1;

let cases = [1534236469]

function fn(x: number): number {
  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x)
  let output = 0;
  while (x > 0) {
    let mod = x % 10;
    output = output * 10 + mod
    x = Math.floor(x / 10)
    if (output < 1 << 31 || output > ~(1 << 31))
      return 0;
  }

  return output * sign
}

for (const c of cases) {
  console.log(fn(c))
}
