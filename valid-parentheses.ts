function isValid(s: string): boolean {
  const stack: string[] = [];
  const chars = s.split('');

  const pairs = { '(': ')', '[': ']', '{': '}' };
  const closeChars = [')', ']', '}'];

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];

    if (closeChars.includes(c)) {
      if (stack.length === 0)
        return false;

      const peek = stack[stack.length - 1];
      if (c !== pairs[peek])
        return false;

      stack.pop();
    } else {
      stack.push(chars[i]);
    }
  }

  if (stack.length > 0) return false;

  return true;
};
