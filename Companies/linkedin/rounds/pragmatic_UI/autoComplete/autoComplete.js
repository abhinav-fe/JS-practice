const inputEl = document.getElementById("search-input");
const autocompleteBoxEl = document.querySelector(".autoComplete-box");
const autocompleteListEl = document.getElementById("suggestion-list");
const notFoundEl = document.getElementById("not-found-msg");
const autoCompleteEl = document.getElementById("autocomplete");

const DATA = [
  "JavaScript",
  "Java",
  "TypeScript",
  "Python",
  "Ruby",
  "Go",
  "Rust",
  "C",
  "C++",
  "C#",
];

const createListItem = (value, id) => {
  const listEl = document.createElement("li");
  listEl.classList.add("suggestion-item");
  listEl.dataset.id = id;
  listEl.textContent = value;
  return listEl;
};

let suggestionListLen = 0;
let lastindex = -1;
const renderFilteredList = (queryValue) => {
  const filteredData = DATA.filter((data) =>
    data.toLowerCase().includes(queryValue.trim().toLowerCase())
  );
  console.log("filteredData", filteredData);
  if (filteredData.length) {
    notFoundEl.textContent = "";
    const filteredListFragment = document.createDocumentFragment();
    suggestionListLen = filteredData.length;
    lastindex = -1;
    filteredData.forEach((data, idx) => {
      const listEl = createListItem(data, idx);
      filteredListFragment.appendChild(listEl);
    });
    autocompleteListEl.replaceChildren();
    autocompleteListEl.appendChild(filteredListFragment);
  } else {
    autocompleteListEl.replaceChildren();
    notFoundEl.textContent = "No Element Found";
  }
};

const hideSuggestionBox = () => {
  console.log("called");
  autocompleteBoxEl.classList.remove("show");
};
const showSuggestionBox = () => {
  autocompleteBoxEl.classList.add("show");
};

inputEl.addEventListener("input", (e) => {
  const { value } = e.target;
  console.log("value", value);
  if (value) {
    showSuggestionBox();
    renderFilteredList(value);
  } else {
    hideSuggestionBox();
  }
});

const selectSuggestion = (e) => {
  const inputValue = e.target.textContent;
  autocompleteListEl.replaceChildren();
  hideSuggestionBox();
  inputEl.value = inputValue;
};

autocompleteListEl.addEventListener("click", selectSuggestion);

const selectActiveSuggestion = (id) => {
  const selectedEl = document.querySelector(`[data-id="${id}"]`);
  autocompleteListEl.replaceChildren();
  hideSuggestionBox();
  inputEl.value = selectedEl.textContent;
};

const updateActiveSuggestion = (id) => {
  const selectedEl = document.querySelector(`[data-id="${id}"]`);
  selectedEl.classList.add("active");
};

inputEl.addEventListener("keydown", (e) => {
  switch (e.code) {
    case "ArrowDown":
      if (lastindex < suggestionListLen - 1) {
        lastindex++;
        updateActiveSuggestion(lastindex);
      }
      break;
    case "ArrowUp":
      if (lastindex > 0) {
        lastindex--;
        updateActiveSuggestion(lastindex);
      }
      break;
    case "Enter":
      selectActiveSuggestion(lastindex);
      break;
    case "Escape":
      hideSuggestionBox();
      break;
    default:
      break;
  }
});

window.addEventListener("click", (e) => {
  if (!autoCompleteEl.contains(e.target)) {
    hideSuggestionBox();
  }
});
