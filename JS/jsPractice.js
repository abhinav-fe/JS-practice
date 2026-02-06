// private counter using closures
const countDiv = document.getElementById('count');

const privateCounter = () => {
    let count = 0;
    return (type) => {
        if(type === 'inc') count++
        if(type === 'dec') count--
        countDiv.innerText = count
    }
}
const updateCount = privateCounter();


// reverse each word in a sentence
const reverseSentence = (sentence) => {
    return sentence.split(" ").map((word) => {
        return word.split('').reverse().join('')
    }).join(' ')
}
console.log(reverseSentence('this is me')); 

// guess output
(function(){
    // here a is in local scope while b in global scope
     var a = b = 10;
    // above statement is similar to :-
    // b = 10
    // var a = b
})();
// console.log(a); 
console.log(b);

const obj = Object.create({test: 'abhinav'});
console.log(obj);

