function debounce(func, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), ms);
  }
}

function throttle(func, delay) {
  let time = 0;
  return (...args) => {
    const current = Date.now();
    if (current - time > delay) {
      func.apply(this, args);
      time = current;
    }
  }
}

function rateLimit(func, windowMs, count) {
  // Allow <count> in <windowMs>
  const set = new Set();
  return (...args) => {
    const now = Date.now();

    const keys = set.keys();
    while (set.size >= count) {
      const oldest = keys.next().value
      if (now - oldest >= windowMs) {
        set.delete(oldest);
      } else {
        break;
      }
    }

    if (set.size < windowMs) {
      set.add(now);
      func.apply(this, args);
    }
  }
}