// group anagrams
const groupAnagrams = (stringArr) => {
    if(stringArr.length<=1) return stringArr
    const strMap = new Map();
    stringArr.forEach(str => {
        const sortedStr = str.split("").sort().join("");
        if(strMap.has(sortedStr)){
            const strGroup = strMap.get(sortedStr);
            strGroup.push(str);
        }else{
            strMap.set(sortedStr, [str])
        }
    });
    return Array.from(strMap.values());
}

// console.log("result",groupAnagrams(["eat","tea","tan","ate","nat","bat"]))
// console.log("result",groupAnagrams(["eat"]))

// optimized
const groupAnagramsOptimized = (stringArr) => {
    if(stringArr.length<=1) return stringArr
    const strMap = new Map();
    stringArr.forEach(str => {
        const freq = new Array(26).fill(0);
        for(let char of str){
            freq[char.charCodeAt(0)-97]++
        }
        const key = freq.join("#");
        if(strMap.has(key)){
            const strGroup = strMap.get(key);
            strGroup.push(str);
        }else{
            strMap.set(key, [str])
        }
    });
    console.log("strMap", strMap);
    
    return Array.from(strMap.values());
}

// console.log("result -- ",groupAnagramsOptimized(["eat","tea","tan","ate","nat","bat"]))
// console.log("result -- ",groupAnagramsOptimized(["eat"]))

/* -------------------------------------------------------------------------------------- */

// Valid Parenthesis String

var checkValidString = (s) => {
    let low = 0;
    let high = 0;
    for(let char of s){
        if(char === "("){
            low++
            high++
        }else if(char === ")"){
            low--
            high--
        }else if(char === "*"){
            low--
            high++
        }
        if(high<0){
            return false
        }
        if(low<0){
            low=0
        }
    }
    if(low === 0) return true
    return false
};

console.log(checkValidString("(*)"))
// console.log(checkValidString("(*))"))
// console.log(checkValidString("(()*"))
// console.log(checkValidString("()*))"))
// console.log(checkValidString("((*)(*))((*"))