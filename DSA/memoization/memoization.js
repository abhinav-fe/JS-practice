/* V1*/
// function memoize(fn) {
//   const memoizeObj = {};
//   return function (...args) {
//     const key = JSON.stringify(args);
//     if (memoizeObj[key]) {
//       console.log("from cache");
//       return memoizeObj[key];
//     } else {
//       const result = fn(...args);
//       memoizeObj[key] = result;
//       return result;
//     }
//   };
// }

function memoize(fn) {
  const memoizeMap = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (memoizeMap.has(key)) {
      console.log("from cache map");
      return memoizeMap.get(key);
    } else {
      const result = fn(...args);
      memoizeMap.set(key, result);
      return result;
    }
  };
}

const add = (a, b) => {
  console.log("Computing...");
  return a + b;
};

const memoizedAdd = memoize(add);
const result1 = memoizedAdd(2, 3);
console.log(result1);
const result2 = memoizedAdd(5, 3);
console.log(result2);
const result3 = memoizedAdd(2, 3);
console.log(result3);
const result4 = memoizedAdd(5, 3);
console.log(result4);
