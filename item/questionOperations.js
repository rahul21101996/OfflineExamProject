class SessionNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class SessionStore {
  constructor() {
    this.map = new Map();
    this.head = null;
    this.tail = null;
  }

  generateKey(sid, sn, iid = null, suid = null) {
    if (suid !== null) {
      return `${sid}_${iid}_${suid}_${sn}`;  // For sub-items
    } else {
      return `${sid}_${sn}`;                // For main items
    }
  }

  setMainItem(sid, sn, iid, itemObj) {
    const key = this.generateKey(sid, sn);

    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.value = { ...node.value, ...itemObj };
      return;
    }

    const newNode = new SessionNode(key, { sid, sn, iid, ...itemObj });
    this.map.set(key, newNode);

    this._appendNode(newNode);
  }

  setSubItem(sid, iid, suid, sn, itemObj) {
    const key = this.generateKey(sid, sn, iid, suid);

    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.value = { ...node.value, ...itemObj };
      return;
    }

    const newNode = new SessionNode(key, { sid, iid, suid, sn, ...itemObj });
    this.map.set(key, newNode);

    this._appendNode(newNode);
  }

  _appendNode(node) {
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      node.prev = this.tail;
      this.tail = node;
    }
  }

  getNodeByMain(sid, sn) {
    const key = this.generateKey(sid, sn);
    return this.map.get(key);
  }

	getMainItemsBySid(sid) {
	  if (typeof sid !== 'number' || isNaN(sid)) return [];
	
	  const result = [];
	
	  for (const node of this.map.values()) {
	    const val = node.value;
	
	    // Check for main item (no suid) and exact sid match
	    if (
	      val.sid === sid &&
	      (val.suid === undefined || val.suid === null)
	    ) {
	      result.push(val);
	    }
	  }
	
	  return result;
	}


  getNodeBySub(sid, iid, suid, sn) {
    const key = this.generateKey(sid, sn, iid, suid);
    return this.map.get(key);
  }

  getSubItemsBySidIid(sid, iid) {
    const result = [];
    let node = this.head;
    while (node) {
      if (
        node.value.sid === sid &&
        node.value.iid === iid &&
        node.value.suid !== undefined // ensures it's a sub-item
      ) {
        result.push(node.value);
      }
      node = node.next;
    }
    return result;
  }

  toArray(sid) {
    const result = [];
    let node = this.head;
    while (node) {
      if (node.value.sid === sid) {
        result.push(node.value);
      }
      node = node.next;
    }
    return result;
  }

  printItems() {
    let node = this.head;
    while (node) {
      console.log(`${node.key} → ${JSON.stringify(node.value)}`);
      node = node.next;
    }
  }
}





/*class SessionNode {
  constructor(key, value) {
    this.key = key;       // typically 'sid_sn'
    this.value = value;   // should be { sid, sn, iid, is, dt }
    this.prev = null;
    this.next = null;
  }
}

class SessionStore {
  constructor() {
    this.map = new Map();   // Map<sid_sn, SessionNode>
    this.head = null;
    this.tail = null;
  }

  generateKey(sid, sn) {
    return `${sid}_${sn}`;
  }

  set(sid, sn, itemObj) {
    const key = this.generateKey(sid, sn);

    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.value = { ...node.value, ...itemObj };
      return;
    }

    const newNode = new SessionNode(key, { ...itemObj, sid });
    this.map.set(key, newNode);

    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
  }

  get(sid, sn) {
    const key = this.generateKey(sid, sn);
    const node = this.map.get(key);
    return node ? node.value : null;
  }

  getNode(sid, sn) {
    const key = this.generateKey(sid, sn);
    return this.map.get(key);  // SessionNode or undefined
  }

  toArray(sid) {
    const result = [];
    let node = this.head;
    while (node) {
      if (node.value.sid === sid) {
        result.push(node.value);
      }
      node = node.next;
    }
    return result;
  }

  printItems() {
    let node = this.head;
    while (node) {
      console.log(`${node.key} → ${JSON.stringify(node.value)}`);
      node = node.next;
    }
  }
}*/





/*class SessionNode {
  constructor(key, value) {
    this.key = key;       // typically 'sn'
    this.value = value;   // should be { iid, sn, itemStatus, dt }
    this.prev = null;
    this.next = null;
  }
}

class SessionStore {
  constructor() {
    this.map = new Map();   // Map<sn, SessionNode>
    this.head = null;
    this.tail = null;
  }

  set(sn, itemObj) {
    if (this.map.has(sn)) {
      const node = this.map.get(sn);
      // Merge existing value with updated fields
      node.value = { ...node.value, ...itemObj };
      return;
    }

    const newNode = new SessionNode(sn, itemObj);
    this.map.set(sn, newNode);

    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
  }

  get(sn) {
    const node = this.map.get(sn);
    return node ? node.value : null;
  }

  getNode(sn) {
    return this.map.get(sn);  // returns SessionNode { key, value, prev, next }
  }

  printItems() {
    let node = this.head;
    while (node) {
      console.log(`${node.key} → ${JSON.stringify(node.value)}`);
      node = node.next;
    }
  }

  toArray() {
    const result = [];
    let node = this.head;
    while (node) {
      result.push(node.value);
      node = node.next;
    }
    return result;
  }
}*/

/*class SessionNode {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class SessionStore {
  constructor() {
    this.map = new Map();
    this.head = null;
    this.tail = null;
  }

  set(key, value) {
    if (this.map.has(key)) {
      const node = this.map.get(key);
      node.value = value;
      return;
    }

    const newNode = new SessionNode(key, value);
    this.map.set(key, newNode);

    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
  }

  get(key) {
    const node = this.map.get(key);
    return node ? node.value : null;
  }

  getNode(key) {
    return this.map.get(key);
  }

  printItems() {
    let node = this.head;
    while (node) {
      console.log(`${node.key} → ${JSON.stringify(node.value)}`);
      node = node.next;
    }
  }
}*/

