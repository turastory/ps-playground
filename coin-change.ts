function coinChange(coins: number[], amount: number): number {
  // "금액 i를 만드는 최소 동전 수"는 "금액 i - coin을 만드는 최소 동전 수에 1개(방금 쓴 coin)를 더한 값" 중 가장 작은 값입니다.
  // DP 값: '동전 수'
  // 점화식: dp[i] = min(dp[i], dp[i - coin] + 1);
  // -> min에 dp[i]를 넣음으로써, "현재 값보다 작을 때만 취한다"라는 식으로 DP 테이블을 만들면서 최적해를 찾을 수 있음

  const dp = new Array(amount + 1).fill(amount + 1);

  // 0원을 만드는 데 필요한 동전은 0개
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (let c = 0; c < coins.length; c++) {
      const coin = coins[c];
      if (i - coin < 0) {
        continue;
      }
      
      // i: 1 -> amount 까지 올라가므로, dp[i - coin]이 금액 (i - coin) 에 대한 최적해라는 것은 이미 보장
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }

  return dp[amount] > 0 ? dp[amount] : -1
};

console.log(coinChange([3, 5], 11)); // 3
console.log(coinChange([1, 3, 4], 6)); // 2