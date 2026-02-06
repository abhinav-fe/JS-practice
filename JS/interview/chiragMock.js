// method chaining

function computeAmount(){
    let total = 0;
    this.lacks = function(no){
        total += no*100000
        return this
    }
    this.crore = function(no){
        total += no*10000000
        return this
    }
    this.thousand = function(no){
        total += no*1000
        return this
    }
    this.value = function(){
        return total
    }
    return this
}

console.log(computeAmount().lacks(15).crore(5).crore(2).lacks(20).thousand(45).crore(7).value());
var name = "me"
// obj reference
const obj1 = {
    helloWorld: () => {
        console.log("this",this);
        return `Hello ${this.name}`;
    },
    name: "Abhinav"
}

const obj2 = {
    helloWorld: obj1.helloWorld,
    name: "av"
}

console.log(obj2.helloWorld());