class DLLNode {
  prev: DLLNode | null;
  next: DLLNode | null;
  key: string;
  value: number;

  constructor(key: string, value: number) {
    this.prev = null;
    this.next = null;
    this.key = key;
    this.value = value;
  }
}

class DLL {
  head: DLLNode | null;
  tail: DLLNode | null;

  constructor() {
    this.head = new DLLNode("head", 0);
    this.tail = new DLLNode("tail", 0);
  }
}