// ----- Questions 1: Group Events by User (Data Transformation)-----

function groupEventsByUser(events) {
  const userEventMap = new Map();
  events.forEach((event) => {
    if (!userEventMap.has(event.userId)) {
      userEventMap.set(event.userId, []);
    }
    userEventMap.get(event.userId).push(event);
  });
  const result = [];
  for (let [userId, events] of userEventMap) {
    result.push({ userId, events });
  }
  return result;
}
const testDataQ1 = [
  { userId: "u1", type: "click", timestamp: 1 },
  { userId: "u2", type: "view", timestamp: 2 },
  { userId: "u1", type: "scroll", timestamp: 3 },
];
// console.log(groupEventsByUser(testDataQ1))

// ---------Question 2: Notifications: Incremental State Updates

function getUnreadNotificationCount(actions) {
  const notificationSet = new Set();
  actions.forEach((action) => {
    if (action.type === "RECEIVE") {
      notificationSet.add(action.id);
    }
    if (action.type === "READ") {
      notificationSet.delete(action.id);
    }
  });
  return notificationSet.size;
}
const testDataQ2 = [
  { type: "READ", id: "n1" },
  { type: "RECEIVE", id: "n1" },
  { type: "RECEIVE", id: "n2" },
  { type: "READ", id: "n2" },
];
// console.log(getUnreadNotificationCount(testDataQ2))

// --------Question 3: Last N Unique Actions (Batch / Sliding Window)-------

function getLastNUniqueActions(actions, n) {
  // JS Solution
  const visited = new Set();
  const result = [];

  for (let i = actions.length - 1; i >= 0; i--) {
    if (!visited.has(actions[i])) {
      visited.add(actions[i]);
      result.push(actions[i]);
      if (result.length === n) {
        break;
      }
    }
  }
  return result.reverse();
}
const testDataQ3 = ["A", "B", "C", "A", "D", "B", "E"];
// console.log(getLastNUniqueActions(testDataQ3, 3))

// for Streaming UI --- can't go from end as we don't know the last
class LastUniqueActions {
  constructor(n) {
    this.maxLength = n;
    this.results = [];
    this.visited = new Set();
  }
  add(action) {
    if (this.visited.has(action)) {
      const idx = this.results.indexOf(action);
      this.results.splice(idx, 1);
    }
    this.results.push(action);
    this.visited.add(action);
    if (this.results.length > this.maxLength) {
      const removed = this.results.shift();
      this.visited.delete(removed);
    }
  }
  getLastNUniqueActions() {
    return [...this.results];
  }
}

const recent = new LastUniqueActions(3);

recent.add("A");
recent.add("B");
recent.add("C");
recent.add("A");
recent.add("D");

// console.log(recent.getLastNUniqueActions());

// for O(1) implementation we need doubly linked list or LRU implementation
// using Doubly linked list insertion and deletion will be O(1) which is an issue in above implementation

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class LastNUniqueActions {
  constructor(n) {
    this.capacity = n;
    this.map = new Map();
    this.head = new Node(null);
    this.tail = new Node(null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }
  _addToEnd(node) {
    const prev = this.tail.prev;
    node.prev = prev;
    node.next = this.tail;
    prev.next = node;
    this.tail.prev = node;
  }
  add(action) {
    if (this.map.has(action)) {
      const existingNode = this.map.get(action);
      this._remove(existingNode);
    }
    const newNode = new Node(action);
    this._addToEnd(newNode);
    this.map.set(action, newNode);

    if (this.map.size > this.capacity) {
      const oldest = this.head.next;
      this._remove(oldest);
      this.map.delete(oldest.value);
    }
  }

  getActions() {
    const result = [];
    let curr = this.head.next;
    while (curr !== this.tail) {
      result.push(curr.value);
      curr = curr.next;
    }
    return result;
  }
}

const latestLRU = new LastNUniqueActions(3);

latestLRU.add("A");
latestLRU.add("B");
latestLRU.add("C");
latestLRU.add("A");
latestLRU.add("D");

// console.log(latestLRU.getActions());

// ------------Question 4: Build a Tree from Flat Data (Hierarchical UI Data) -------------

function buildTree(flatData) {
  const childMap = new Map();
  const roots = [];
  flatData.forEach((data) => {
    if (!childMap.has(data.id)) {
      childMap.set(data.id, { id: data.id, children: [] });
    }
  });
  flatData.forEach((data) => {
    if (data.parentId === null) {
      roots.push(childMap.get(data.id));
    } else {
      const treeData = childMap.get(data.parentId);
      treeData.children.push(childMap.get(data.id));
    }
  });
  return roots;
}

const testDataQ4 = [
  { id: "1", parentId: null },
  { id: "2", parentId: "1" },
  { id: "3", parentId: "1" },
  { id: "4", parentId: "2" },
  { id: "5", parentId: null },
];

// console.log(buildTree(testDataQ4))

// -----------------Question 5: Question 5: Aggregate Data in a Tree (UI Counts) -----------
const testDataQ5 = [
  {
    id: "1",
    value: 5,
    children: [
      {
        id: "2",
        value: 3,
        children: [
          {
            id: "4",
            value: 2,
            children: [],
          },
        ],
      },
      {
        id: "3",
        value: 4,
        children: [],
      },
    ],
  },
  {
    id: "5",
    value: 1,
    children: [],
  },
];

function aggregateNode(node) {
  let sum = node.value;

  for (const child of node.children) {
    sum += aggregateNode(child);
  }

  node.sum = sum;
  return sum;
}

function getAggregateData(treeData) {
  treeData.forEach(root => aggregateNode(root));
  return treeData;
}

console.log(JSON.stringify(getAggregateData(testDataQ5)));


// ------- Question:6 Longest Non Repeating Substring -----------
const LongestNonRepeatingSubstring = (str) => {
    let left = 0;
    let right = 0;
    let longestStrLen = 0;
    let len = str.length;
    const strMap = new Map();

    while(right<len){
        if(strMap.has(str[right])){
            left = Math.max(left, strMap.get(str[right]) + 1)
        }
        strMap.set(str[right], right);
        longestStrLen = Math.max(longestStrLen, right-left+1);
        right++
    }
    return longestStrLen
}

// console.log("LongestNonRepeatingSubstring", LongestNonRepeatingSubstring(""))



// ------- Question:7 Longest Substring with At Most K Distinct Characters -----------

const longestSubstringWithKDistinct = (str, k) => {
    let left = 0;
    let maxLen = 0;
    let start = 0;
    const map = new Map();
    let distinctCount = 0;

    for (let right = 0; right < str.length; right++) {
        const char = str[right];
        map.set(char, (map.get(char) || 0) + 1);

        if (map.get(char) === 1) {
            distinctCount++;
        }

        while (distinctCount > k) {
            const leftChar = str[left];
            map.set(leftChar, map.get(leftChar) - 1);

            if (map.get(leftChar) === 0) {
                distinctCount--;
            }

            left++;
        }

        if (right - left + 1 > maxLen) {
            maxLen = right - left + 1;
            start = left;
        }
    }

    return str.substring(start, start + maxLen);
};


console.log(longestSubstringWithKDistinct("ababffzzeee", 3))
