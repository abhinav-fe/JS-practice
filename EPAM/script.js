const arr = [1, 4, 2, 3, 4, 3, 6, 5, 4, 4, 10]

// return numbers that doesn't repeat
const getNonRepeatingNumbers = (arr) => {

    // brute force 

    // let unique = [];
    // for(let i = 0; i<arr.length; i++){
    //     if(unique.indexOf(arr[i]) === -1){
    //         unique.push(arr[i])
    //     }else{
    //         unique = unique.filter((el) => {
    //             return el !== arr[i]
    //         })
    //     }
    // }
    // return unique

    const noMap = {};

    let res = []
    arr.forEach(el => {
        if(!noMap[el]){
            noMap[el] = true
        }else{
            noMap[el] = false
        }
    });

    for(let no in noMap){
        if(noMap[no]){
            res.push(parseInt(no))
        }
    }
    return res
}
console.log(getNonRepeatingNumbers(arr));


// return all the unique numbers
const getUniqueNumbers = (arr) => {
    // utility method
    // return [...new Set(arr)]

    // my solution
    const uniqueMap = {};
    const uniqueNumbers = [];
    for(let i=0; i<arr.length; i++){
        if(!uniqueMap[arr[i]]){
            uniqueNumbers.push(arr[i])
            uniqueMap[arr[i]]= true
        }
    }
    return uniqueNumbers
}

console.log(getUniqueNumbers(arr));
