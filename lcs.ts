function longestCommonSubsequence(text1: string, text2: string): number {
  // (len1 + 1) x (len2 + 1)
  const dp = Array.from({ length: text1.length + 1 }, () => Array(text2.length + 1).fill(0));

  for (let i = 1; i <= text1.length; i++) {
    for (let j = 1; j <= text2.length; j++) {
      const char1 = text1.charAt(i - 1);
      const char2 = text2.charAt(j - 1);

      if (char1 === char2) {
        // 글자가 같으면 대각선 위 값 + 1
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        // 글자가 다르면 위쪽 or 왼쪽 중 큰 값 택함
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  "".slice()

  return dp[text1.length][text2.length];
};