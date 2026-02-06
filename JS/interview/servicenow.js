// Deep copy an object

const obj1 = {
  name: "John, Doe",
  age: 30,
  hobbies: ["Playing cricket", "Swimming"],
  projects: {
    todos: "A todo application",
    "Notes Taking app": "A notes taking app",
    calculator: { scientific: false, regular: true },
  },
};

// --- Method 1: will copy nested objects as shallow copy
// const obj2 = {...obj1}

// --- Method 2: will copy nested objects as shallow copy
// const obj2 = Object.assign({}, obj1)

// ---- Method 3: Provided by JS to deep copy
// const obj2 = structuredClone(obj1)

// Method 4: Own implementation
function deepClone(obj) {
  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  } else if (typeof obj === "object" && obj !== null) {
    const clone = {};
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        clone[key] = deepClone(obj[key]);
      }
    }
    return clone;
  } else {
    return obj;
  }
}
const obj2 = deepClone(obj1);

console.log(obj1);
console.log(obj2);

obj1.projects.calculator.regular = false;

console.log(obj1);
console.log(obj2);
