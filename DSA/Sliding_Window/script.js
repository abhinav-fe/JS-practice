// min length subarray which is equal to target
var minSubArrayLen = function (target, nums) {
  let len = nums.length;
  let i = 0;
  let j = 0;
  let minSize = 0;
  let sum = 0;
  while (j < len) {
    sum = sum + nums[j];
    if (sum < target) {
      j++;
    } else if (sum === target) {
      if (minSize === 0) {
        minSize = j - i + 1;
      }
      if (minSize > j - i + 1) {
        minSize = j - i + 1;
      }
      sum = sum - nums[i] - nums[j];
      i++;
    } else if (sum > target) {
      while (sum > target) {
        sum = sum - nums[i] - nums[j];
        i++;
      }
    }
  }
  return minSize;
};

//  Longest Substring Without Repeating Characters

// version -1 - return length
const getLongestNonRepeatingSubstringLen = (str) => {
  let left = 0,
    right = 0;
  let maxLength = 0;
  let len = str.length;
  let strMap = new Map();
  while (right < len) {
    if (strMap.has(str[right])) {
      left = Math.max(left, strMap.get(str[right]) + 1);
    }
    strMap.set(str[right], right);
    maxLength = Math.max(maxLength, right - left + 1);
    right++;
  }
  return maxLength;
};

// version - 2 return the string
const getLongestNonRepeatingSubstring = (str) => {
  let left = 0,
    right = 0;
  let uniqueString = "";
  let len = str.length;
  let strMap = new Map();
  while (right < len) {
    if (strMap.has(str[right])) {
      left = Math.max(left, strMap.get(str[right]) + 1);
    }
    strMap.set(str[right], right);
    if (uniqueString.length < right - left + 1) {
      uniqueString = str.substring(left, right + 1);
    }
    right++;
  }
  return uniqueString;
};

// const createCounter = (initialVal) => {
//     let copyValue = initialVal
//     const counterFn = () => ++initialVal
//     counterFn.reset = () => {
//       initialVal = copyValue
//     }
//     return counterFn
// }

// const counter = createCounter(5);
// console.log(counter());
// console.log(counter());
// console.log(counter());
// counter.reset();
// console.log(counter());

const fns = [];

// for (var i = 0; i < 3; i++) {
//   // return 3 3 3
//   fns.push(function () {
//     return i;
//   });

//   // return 0 1 2
//   (function (no) {
//     fns.push(function () {
//       return no;
//     });
//   })(i);
// }


for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}


// console.log(fns[0]());
// console.log(fns[1]());
// console.log(fns[2]());
