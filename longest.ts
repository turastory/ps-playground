function lengthOfLongestSubstring(s: string): number {
  let longest = "";
  const chars = s.split('');
  const presence: Record<string, boolean> = {};
  let queue: string[] = [];
  for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (presence[c]) {
          if (queue.length > longest.length) {
              const substr = queue.join('');
              longest = substr;
          }

          while (true) {
              let removed = queue.shift();
              if (!removed || removed === c)
                  break;
              else
                  presence[removed] = false;
          }
      } else {
          presence[c] = true;
          queue.push(c);
      }
  }

  return longest.length;
};

console.log(lengthOfLongestSubstring("pwwkew"));
