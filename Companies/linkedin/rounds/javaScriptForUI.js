// ----------------------question 1-------------

const formatJson = (endorsements) => {
  const skillMap = new Map();
  endorsements.forEach((el) => {
    const { skill, user } = el;

    // if(skillMap.has(skill)){
    //     const userSet = skillMap.get(skill);
    //     userSet.add(user)
    // }else{
    //     const userSet = new Set();
    //     userSet.add(user);
    //     skillMap.set(skill, userSet);
    // }

    // ------better------

    if (!skillMap.has(skill)) {
      skillMap.set(skill, new Set());
    }
    skillMap.get(skill).add(user);
  });
  // const result = skillMap.entries();
  // const result = Object.fromEntries(skillMap);
  const results = [];
  for (let [skill, userSet] of skillMap.entries()) {
    let result = {
      skill,
      users: [...userSet],
      count: userSet.size,
    };
    results.push(result);
  }
  results.sort((a, b) => b.count - a.count);
  console.log("results", results);
};
const endorsements = [
  { skill: "css", user: "Bill" },
  { skill: "javascript", user: "Chad" },
  { skill: "javascript", user: "Bill" },
  { skill: "css", user: "Sue" },
  { skill: "javascript", user: "Sue" },
  { skill: "html", user: "Sue" },
  { skill: "css", user: "Bill" }, // duplicate
];
// formatJson(endorsements);


// ----------------------  Question 2: Search Box with Debounce + Stale Request Handling -------------


// existing functions
function renderResults(results) {}
function renderError(error) {}
function clearResults() {}

const searchApi = (query) => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (Math.random() < 0.1) {
        rej("An error Occurred !!");
      } else {
        res(`Results for query ${query}`);
      }
    }, Math.random() * 1000);
  });
};

const debounceFunction = (fn, delay) => {
  let timer;
  return function (...args) {
    let context = this;
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      fn.call(context, ...args);
    }, delay);
  };
};

let latestApiCallVersion = 0;

const handleUserInput = debounceFunction((e) => {
  const { value } = e.target;
  if (value === "") {
    clearResults();
    return;
  }

  latestApiCallVersion++;
  const apiCallVersion = latestApiCallVersion;
  searchApi(value)
    .then((data) => {
      if (apiCallVersion === latestApiCallVersion) {
        renderResults(data);
      }
    })
    .catch((err) => {
      if (apiCallVersion === latestApiCallVersion) {
        renderError(err);
      }
    });
}, 300);

// ---using Abort controller----

const fetchResults = (value, signal) => {
  fetch(URL, { signal })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Error Occurred");
      }
      return res.json();
    })
    .then((data) => {
      renderResults(data);
    })
    .catch((err) => {
      if (err.name === "AbortError") return;
      renderError(err);
    });
};
let controller;
const handleUserInputWithAbortController = (e) => {
  const { value } = e.target;
  if (value === "") {
    clearResults();
    return;
  }
  if (controller) {
    controller.abort();
  }
  controller = new AbortController();
  fetchResults(value, controller.signal);
};


// ------Question: 4 Bulk Selection + Pagination -----------


let selectAll = false;
let selectedIds = new Set();
let unSelectedIds = new Set();
let currentPage = 1;
let itemsPerPage = 20;

let items = [
  {
    id: "1",
    title: "one",
    enabled: true,
  },
  {
    id: "2",
    title: "two",
    enabled: false,
  },
]; //assuming this is available

// one function can be used for both enableSelected and disableSelected by passing parameter as boolean value to shouldEnable
const onClickHandler = (shouldEnable) => {
  if (selectAll) {
    items.forEach((el) => {
      if (!unSelectedIds.has(el.id)) {
        el.enabled = shouldEnable;
      }
    });
  } else {
    items.forEach((el) => {
      if (selectedIds.has(el.id)) {
        el.enabled = shouldEnable;
      }
    });
  }
};

// handler for selecting and unselecting an item
const onSelectHandler = (e) => {
  // assuming while rendering we will add the id in the id property
  if (selectAll) {
    unSelectedIds.add(e.target.id);
  } else {
    selectedIds.add(e.target.id);
  }
};

// -------------------Promises ----------------------
// ----------Question 1: Bot Controller / Concurrency-Limited Executor -----------

const runTasks = (taskArr, limit) => {
  let activeIdx = 0;
  let currActive = 0;
  let completedTask = 0;
  const results = new Array(taskArr.length);

  return new Promise((res, rej) => {
    const processNext = () => {
      while (currActive < limit && activeIdx < taskArr.length) {
        const task = taskArr[activeIdx];
        const currIndex = activeIdx;

        activeIdx++;
        currActive++;

        task()
          .then((data) => {
            results[currIndex] = data;
            currActive--;
            completedTask++;
            if (completedTask === taskArr.length) {
              res(results);
            } else {
              processNext();
            }
          })
          .catch((err) => {
            rej(err);
          })
      }
    };
    processNext();
  });
};

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

const tasks = [
  () => wait(1000).then(() => "A"),
  () => wait(500).then(() => "B"),
  () => wait(300).then(() => "C"),
  () => wait(400).then(() => "D"),
];

runTasks(tasks, 2).then((results) => {
  console.log("done----", results);
  // ["A", "B", "C", "D"]
});
