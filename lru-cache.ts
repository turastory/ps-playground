class LRUCacheSlow {
  private map: Map<number, number>;
  private timestamps: Map<number, bigint>;
  private capacity: number;

  constructor(capacity: number) {
    this.map = new Map();
    this.timestamps = new Map();
    this.capacity = capacity;
  }

  get(key: number): number {
    const found = this.map.get(key);
    if (found != null) {
      // Renew timestamp
      // console.log(`Renew timestamp for ${key}`);
      this.timestamps.set(key, process.hrtime.bigint());
      return found;
    }

    return -1;
  }

  put(key: number, value: number): void {
    if (!this.map.has(key)) {
      if (this.map.size >= this.capacity) {
        // If the map is full, remove least recently used one
        const oldestKey = this.findLRUNode();
        // console.log(`Exceeded the capacity, removing lru: ${oldestKey}`);

        this.map.delete(oldestKey);
        this.timestamps.delete(oldestKey);
      }
    }

    this.map.set(key, value);
    this.timestamps.set(key, process.hrtime.bigint());
  }

  private findLRUNode() {
    let oldest = Number.MAX_SAFE_INTEGER as unknown as bigint;
    let oldestKey = -1;

    for (const [key, ts] of this.timestamps) {
      if (ts < oldest) {
        oldest = ts;
        oldestKey = key;
      }
    }

    return oldestKey;;
  }

}

/**
* Your LRUCache object will be instantiated and called as such:
* var obj = new LRUCache(capacity)
* var param_1 = obj.get(key)
* obj.put(key,value)
*/
const obj = new LRUCacheSlow(2)
obj.put(1, 1)
obj.put(2, 2)
console.log(obj.get(1))
obj.put(3, 3)
console.log(obj.get(2))