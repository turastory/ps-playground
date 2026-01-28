function longestPalindrome(s: string): string {
  const n = s.length;
  if (n === 0) return "";

  const mid = Math.floor(n / 2);

  let idx = 0;
  let maxLen = 1;

  // i: starting point
  for (let i = 0; i < n; i++) {
    for (let interval = 1; interval <= i; interval++) {
      if (s.charAt(i - interval) !== s.charAt(i + interval)) {
        break;
      }

      idx = i - interval;
      maxLen = interval * 2 + 1;
    }

    if (maxLen === n || (i > mid && maxLen > (n - i) * 2 + 1))
      break;
  }

  if (maxLen < 2 && n >= 2) {
    for (let i = 0; i < n - 1; i++) {
      if (s.charAt(i) === s.charAt(i + 1)) {
        idx = i;
        maxLen = 2;
        break;
      }
    }
  }

  // FIXME: 짝수인 경우 처리해야 함.
  
  return s.slice(idx, idx + maxLen);
};

console.log(longestPalindrome("babad"));
console.log(longestPalindrome("cbbd"));

// 반례:
// Why? 뒤집어서 같다고 해서 팰린드롬은 아님
console.log(longestPalindrome("abacdfgdcaba"));
console.log(longestPalindrome("ccc"));


// Interval DP
// DP[i][j] 정의: is s[i:j] it a palindrome -> why?
// If s[i+1:j-1] is palindrome and s[i] === s[j] then s[i:j] is also palindrome
function palindromFix(s: string) {
  const n = s.length;
  if (n === 0) return "";

  const dp = Array.from({ length: n }, () => Array(n).fill(false));

  let idx = 0;
  let maxLen = 1;

  // All single characters are palindromes 
  for (let i = 0; i < s.length; i++) {
    dp[i][i] = true;
  }

  // N: 2
  for (let i = 0; i < s.length - 1; i++) {
    const isPalindrome = s.charAt(i) === s.charAt(i + 1);
    dp[i][i + 1] = isPalindrome;
    if (isPalindrome) {
      idx = i;
      maxLen = 2;
    }
  }

  // Key 아이디어: '길이'를 가지고 루프를 돈다
  for (let len = 3; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      if (dp[i + 1][i + len - 2] &&
        s.charAt(i) === s.charAt((i + len) - 1)
      ) {
        dp[i][i + len - 1] = true;
        idx = i;
        maxLen = len;
      }
    }
  }

  return s.slice(idx, idx + maxLen);
}

console.log(palindromFix("babad"));
console.log(palindromFix("cbbd"));
console.log(palindromFix("ccc"));


[].sort((a ,b) => b - a);