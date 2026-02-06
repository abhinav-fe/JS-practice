/* ------------------------------------------------------------------------------------------------ */

// Custom Promise Methods
// Promise.All

Promise.myAll = function (iterable) {
    if (iterable === null || typeof iterable[Symbol.iterator] !== "function") {
      throw new Error("argument is not iterable");
    }
    return new Promise((resolve, reject) => {
      const items = Array.from(iterable);
      const len = items.length;
      if (len === 0) resolve([]);
      const results = new Array(len);
      const remaining = len;
      for (let i = 0; i < len; i++) {
        Promise.resolve(items[i])
          .then((data) => {
            remaining--;
            results[i] = data;
            if (remaining === 0) {
              resolve(results);
            }
          })
          .catch((err) => {
            reject(err);
          });
      }
    });
  };
  
  // Promise.race
  
  Promise.myRace = function (iterable) {
    if (iterable === null || typeof iterable[Symbol.iterator] !== "function") {
      throw new Error("argument is not iterable");
    }
    return new Promise((resolve, reject) => {
      for (let i = 0; i < iterable.length; i++) {
        Promise.resolve(iterable[i]).then(resolve, reject);
      }
    });
  };
  
  // Promise.any
  
  Promise.myAny = function (iterable) {
    if (iterable === null || typeof iterable[Symbol.iterator] !== "function") {
      throw new Error("argument is not iterable");
    }
    return new Promise((resolve, reject) => {
      const items = Array.from(iterable);
      const len = iterable.length;
      const error = new Array(len);
      const pending = len;
      if (len === 0) resolve([]);
      for (let i = 0; i < len; i++) {
        Promise.resolve(items[i])
          .then(resolve)
          .catch(() => {
            pending--;
            if (pending === 0) {
              reject("All promised rejected");
            }
          });
      }
    });
  };
  
  // Promise.allSettled
  
  Promise.myallSettled = function (iterable) {
    if (iterable === null || typeof iterator[Symbol.iterator] !== "function") {
      throw new Error("arguments are not iterable");
    }
    return new Promise((resolve, reject) => {
      let items = Array.from(iterable);
      const len = items.length;
      const result = new Array(len);
      const pending = len;
      for (let i = 0; i < len; i++) {
        Promise.resolve(items[i])
          .then((value) => {
            result[i] = { status: "fulfilled", value };
          })
          .catch((reason) => {
            result[i] = { status: "rejected", reason };
          })
          .finally(() => {
            pending--;
            if (pending === 0) {
              resolve(result);
            }
          });
      }
    });
  };
  

/* ------------------------------------------------------------------------------------------------ */


// Promise with retry

const fetchData = ((successCount=3) => {
    let count = 0
    return () => {
        count++
        return new Promise((res, rej) => {
            if(count === successCount){
                console.log('resolving promise', count);
                res('Api Successful');
            }else{
                console.log('rejecting promise', count)
                rej('Api Failed')
            }
        })
    }
})(4)

const retry = (fnToBeCalled, noOfRetries) => {
    return new Promise((res, rej) => {
        fnToBeCalled()
        .then(res)
        .catch((err) => {
            if(noOfRetries === 1){
                rej('failed after retries')
            }
            else{
                retry(fnToBeCalled,noOfRetries-1).then(res).catch(rej);
            }
        })
    })
}

retry(fetchData, 7)
.then((data) => {
    console.log('got data', data);
})
.catch((err) => {
    console.log(err);
})


// Promise with priority

const promises = [
  { status: "resolve", priority: 4 },
  { status: "reject", priority: 1 },
  { status: "resolve", priority: 2 },
  { status: "reject", priority: 3 },
];
function promiseWithPriority(promises) {
  promises = promises.sort((a, b) => a.priority - b.priority);
  return new Promise((resolve, reject) => {
    promises.forEach((element) => {
      if (element.status === "resolve") console.log("element", element);
      resolve(element);
    });
    reject("All promises rejected");
  });
}

promiseWithPriority(promises)
  .then((res) => console.log(res))
  .catch((err) => console.log(err));



// resolve promises in a sequence how it was called

async function fetcher(id){
    return new Promise((res, rej) => {
        setTimeout(() => {
            if(Math.random() < 0.1){
              rej("unknown error")
            }
            res(`user-${id}`)
        }, Math.floor(Math.random()*2000))
    })
}

function fetchUsers(ids){
    let responses = [];
    let noOfCall = 0
    return new Promise((res, rej) => {
        ids.forEach((id, index) => {
            fetcher(id)
            .then((data) => {
                responses[index] = data;
                noOfCall++
                if(ids.length === noOfCall){
                    res(responses)
                }
            })
            .catch((err) => {
                rej(err)
            })
        })
    })
}

(async function(){
    const data = await fetchUsers([1,2,3,4,5,6]);
    console.log(data);
})();


