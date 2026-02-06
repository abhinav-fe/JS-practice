const starContainer = document.querySelector('.star-container')
const stars = document.getElementsByClassName('star');
const ratingEl = document.getElementById('rating')

starContainer.addEventListener('click', (e) => {
    const {rating} = e.target.dataset;
    for(let i=0; i<stars.length;i++){
        if(i<Number(rating)){
            stars[i].classList.add('star-active');
        }else{
            stars[i].classList.remove('star-active');
        }
    }
    ratingEl.textContent = `Rating: ${rating}` 
})
console.log('stars', stars);



/*
querySelectorAll(selector)
selector - id, classes, tags
querySelectorAll('div.class1.class2 span.class3 #id.class4')
*/

const { log } = require("console");

// div ---> children -->

function lookUp(selector, el = document.body){
    let foundEl;
    if(selector[0] === "."){
        const classes = selector.split(".");
        el.children.forEach((classEl) => {
            const found = classes.every((el) => {
                classEl.classList.contains(el);
            })
            if(found) foundEl = classEl
        })
    }
}

function querySelectorAll(selector, el){
    const selctorArr = selector.split(" ");
    let i = 0;
    while(i < selctorArr.length){
        const foundEl = lookUp(selctorArr[i]);
        next(foundEl);
        i++
    }
}

querySelectorAll("div.a");