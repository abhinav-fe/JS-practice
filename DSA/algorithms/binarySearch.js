const arr = [1, 3, 5, 7, 8, 9, 35, 67];

const binarySearch = (arr, target) => {
    let left = 0;
    let right = arr.length-1
    while(left<=right){
        let mid = Math.floor((left+right)/2);
        if(arr[mid] === target ) return mid
        if(arr[mid] < target) left= mid+1
        else right = mid-1 
    }
    return -1
}

// recursive
const binarySearchRecursive = (arr, target, left=0, right = arr.length-1) => {
    if(left>right) return -1
    let mid = Math.floor((left+right)/2);
    if(arr[mid] === target ) return mid;
    if(arr[mid] < target) return binarySearchRecursive(arr, target, mid+1, right)
    else return binarySearchRecursive(arr, target, left, mid-1)
}

console.log(binarySearchRecursive(arr, 8));