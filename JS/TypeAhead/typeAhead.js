const searchInput = document.getElementById('searchbar');
const suggestionList = document.getElementById('suggestionList');

const getProducts = async() => {
    console.log('calling');
    try{
        const products = await fetch('./typeAheadData.json');
        return products.json();
    }catch(e){
        console.log(`Error Occurred: ${e.message}`);
    }
}

const debounce = (fn, delay=500) => {
    let timer;
    let shouldCall = true

    // return function(){
    //     let self= this
    //     let args = arguments
    //     clearTimeout(timer);
    //     timer = setTimeout(() => {
    //         fn.apply(self, args);
    //     }, delay);
    // }

    return (...args) =>{
        clearTimeout(timer);
        // leading --> if we want to make a call first and then wait for delay and keep on calling
        // we will add below line for that 
        if(shouldCall){
            fn(...args);
            shouldCall=false
        }
        timer = setTimeout(() => {
            fn(...args);
            shouldCall = true
        }, delay);
    }
}

const throttle = (fn, delay) => {
    let shouldCall = true;

    // return function(){
    //    let self = this
    //    let args = arguments
    //    if(shouldCall){
    //     fn.apply(self, args)
    //     shouldCall = false
    //     setTimeout(() => {
    //         shouldCall = true
    //     }, delay)
    //    }
    // }

    return (...args) => {
        if(shouldCall){
            fn(...args)
            shouldCall = false
            setTimeout(() => {
                shouldCall = true
            }, delay)
        }
    }
}

const selectSuggestion = (e) => {
    searchInput.value = e.target.dataset.value
    suggestionList.classList.remove('show');
}

// attaching listener on parent to select a suggestion using data attribute
suggestionList.addEventListener('click',selectSuggestion);

const getFilteredData = (itemsArr, inputVal) => {
    return itemsArr.filter((item) => {
        if(inputVal.length) {
            return item.substr(0, inputVal.length) === inputVal 
        }
    })
}

const createSuggestionList  = (suggestions) => {
    const listFragment = document.createDocumentFragment();
    suggestions.forEach((item) => {
        const divElement = document.createElement('div')
        divElement.classList.add('suggested-item');
        divElement.setAttribute('data-value', item)
        divElement.innerHTML = item
        // attaching event listener to each suggested element --> not recommended, we can attach it on parent
        // divElement.addEventListener('click', selectSuggestion);
        listFragment.appendChild(divElement)
    })
    return listFragment
}



const handleInputChange = (e) => {
    const searchValue = e.target.value.toLowerCase()
    getProducts()
    .then((data) => {
        const suggestions = getFilteredData(data.itemList, searchValue);
        const ListHtml = createSuggestionList(suggestions)
        suggestionList.innerHTML = ""
        suggestionList.appendChild(ListHtml);

        // (function(){
        //     let suggestionsListHtml = ''
        //     suggestions.forEach(item => {
        //         suggestionsListHtml = suggestionsListHtml+`<div class="suggested-item">${item}</div> <hr/>`
        //     })
        //     suggestionList.innerHTML = suggestionsListHtml
        //     document.querySelectorAll('.suggested-item').forEach((item) => {
        //         item.addEventListener('click', selectSuggestion)
        //     })
        // })()

        if(searchValue.length && suggestions.length) suggestionList.classList.add('show')
        if(!searchValue.length || !suggestions.length) suggestionList.classList.remove('show')
        
    })
    .catch((err) => {
        console.log(err);
    })
}

searchInput.oninput = debounce(handleInputChange, 1000)
