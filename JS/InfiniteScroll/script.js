const elementList = document.querySelectorAll('.element');
const containerEl = document.getElementById('container')

/*
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        entry.target.classList.toggle("show", entry.isIntersecting)
    })
},
{
    threshold: 0,
    rootMargin: "-150px",
})

console.log(elementList);

elementList.forEach((element) => {
    observer.observe(element)
})
*/


// Infinite Scrolling
const createNewElements = () => {
    for(let i = 0; i<5; i++){
        const lastElement = document.querySelector('.element:last-child');
        const dataId = Number(lastElement.dataset.id) + 1
        const newElement = document.createElement('div');
        newElement.classList.add('element');
        newElement.dataset.id = dataId
        newElement.innerText = `Element ${dataId}`
        containerEl.appendChild(newElement)
    }
}

const addNewElementsObserver = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting){
        createNewElements();
    };
    addNewElementsObserver.disconnect();
    addNewElementsObserver.observe(document.querySelector('.element:last-child'));
    console.log(entries[0].target.dataset);
}) //{rootMargin: '300px'} //  can be passed as second parameter load the data in advance

addNewElementsObserver.observe(document.querySelector('.element:last-child'))
