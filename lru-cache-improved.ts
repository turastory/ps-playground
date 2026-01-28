// JS의 Map은 입력 순서를 기억한다.
class LRUCache {
  private map: Map<number, number>;
  private capacity: number;

  constructor(capacity: number) {
    this.map = new Map();
    this.capacity = capacity;
  }

  get(key: number): number {
    const found = this.map.get(key);
    if (found != null) {
      // JS Map preserves input order, so delete and set again to renew the order
      this.map.delete(key);
      this.map.set(key, found);

      return found;
    }

    return -1;
  }

  put(key: number, value: number): void {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.capacity) {
      // If the map is full, remove least recently used one
      const leastUsed = this.map.keys().next().value;
      this.map.delete(leastUsed);
    }

    this.map.set(key, value);
  }
}

/**
* Your LRUCache object will be instantiated and called as such:
* var obj = new LRUCache(capacity)
* var param_1 = obj.get(key)
* obj.put(key,value)
*/
const obj = new LRUCache(2)
obj.put(1, 1)
obj.put(2, 2)
console.log(obj.get(1))
obj.put(3, 3)
console.log(obj.get(2))