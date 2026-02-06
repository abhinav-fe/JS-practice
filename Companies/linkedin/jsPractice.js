const Foo = function(a){
    function bar(){
        return a
    }
    this.baz = function(){
        return a
    }
}
Foo.prototype = {
    biz(){
        return a
    }
}

let f = new Foo(7);
// console.log(f.bar())
console.log(f.baz())
// console.log(f.biz())