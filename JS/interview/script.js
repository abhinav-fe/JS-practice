// question 1
var length = 10;
function fn() {
	console.log(this.length);
}

var obj = {

  length: 5,
  method: function(fn) {
    fn(); //5
      console.log('arguments', arguments)
    arguments[0](); //10
  }
};

obj.method(fn, 1);

// 