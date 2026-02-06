// jquery method in JS
function $(selector){
    const element = document.querySelector(selector);
    return {
            css: function(property, value){
                element.styles[property] = value;
                return this
            }
        }
}

// localStorage with expiry time
function MyLocalStorage(){
    this.timer = {}
    this.setItem = function(key, item, expiry){
        localStorage.setItem(key, JSON.stringify({value: item, expireAt: Date.now()+expiry}));
        ClearTimeout(this.timer[key])
        this.timer[key] = setTimeOut(() => {
            localStorage.removeItem(key)
        }, expiry)
    },
    this.getItem = function(key){
        const data = JSON.parse(localStorage.getItem(key));
        if(!data) return
        if(Date.now() > data.expireAt){
            localStorage.removeItem(key)
            return null
        }else{
            return data.value
        }
    }
}