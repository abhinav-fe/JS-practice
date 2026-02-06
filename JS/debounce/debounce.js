const debounce = (fn, delay = 500) => {
  let timer;
  let shouldCall = true;

  // return function(){
  //     let self= this
  //     let args = arguments
  //     clearTimeout(timer);
  //     timer = setTimeout(() => {
  //         fn.apply(self, args);
  //     }, delay);
  // }

  return (...args) => {
    clearTimeout(timer);
    // leading --> if we want to make a call first and then wait for delay and keep on calling
    // we will add below line for that
    if (shouldCall) {
      fn(...args);
      shouldCall = false;
    }
    timer = setTimeout(() => {
      fn(...args);
      shouldCall = true;
    }, delay);
  };
};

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
    if (shouldCall) {
      fn(...args);
      shouldCall = false;
      setTimeout(() => {
        shouldCall = true;
      }, delay);
    }
  };
};

// debounce with clear and flush
function debounce(func, delay) {
  let timer;
  let context;
  let lastArgs;
  let debouncedFunction = function (...args) {
    context = this;
    lastArgs = args;
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      func.apply(context, lastArgs);
    }, delay);
  };
  debouncedFunction.clear = function () {
    clearTimeout(timer);
  };
  debouncedFunction.flush = function () {
    clearTimeout(timer);
    func.apply(context, lastArgs);
  };
  return debouncedFunction;
}

// throttle with cancel
function throttle(func, delay) {
  let shouldCall = true;
  let timerId;
   function throttledFunction(...args){
    if (shouldCall) {
      func(...args);
      shouldCall = false;
      timerId = setTimeout(() => {
        shouldCall = true;
      }, delay);
    }
  };
  throttledFunction.cancel = function(){
    clearTimeout(timerId)
    shouldCall = false
  }
  return throttledFunction
}
