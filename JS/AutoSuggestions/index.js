(function () {
  const inputEl = document.getElementById("search");
  const suggestionList = document.getElementById("suggestion-list");

  const getSuggestions = (value) => {
    // const res = await fetch('https://dummyjson.com/products/search?q=tree');
    // const data= await res.json();
    // console.log('data',data);
    var nameSet = [
      "abandoned",
      "able",
      "absolute",
      "adorable",
      "adventurous",
      "academic",
      "acceptable",
      "acclaimed",
      "accomplished",
      "accurate",
      "aching",
      "acidic",
      "acrobatic",
      "active",
      "actual",
      "adept",
      "admirable",
      "admired",
      "adolescent",
      "adorable",
      "adored",
      "advanced",
      "afraid",
      "affectionate",
      "aged",
      "aggravating",
      "aggressive",
      "agile",
      "agitated",
      "agonizing",
      "agreeable",
      "ajar",
      "alarmed",
      "alarming",
      "alert",
      "alienated",
      "alive",
      "all",
      "altruistic",
      "amazing",
      "ambitious",
      "ample",
      "amused",
      "amusing",
      "anchored",
      "ancient",
      "angelic",
      "angry",
      "anguished",
      "animated",
      "annual",
      "another",
      "antique",
      "anxious",
      "any",
      "apprehensive",
      "appropriate",
      "apt",
      "arctic",
      "arid",
      "aromatic",
      "artistic",
      "ashamed",
      "assured",
      "astonishing",
      "athletic",
      "attached",
      "attentive",
      "attractive",
      "austere",
      "authentic",
      "authorized",
      "automatic",
      "avaricious",
      "average",
      "aware",
      "awesome",
      "awful",
      "awkward",
      "babyish",
      "bad",
      "back",
      "baggy",
      "bare",
      "barren",
      "basic",
      "beautiful",
      "belated",
      "beloved",
      "beneficial",
      "better",
      "best",
      "bewitched",
      "big",
      "bighearted",
      "biodegradable",
      "bitesized",
      "bitter",
      "black",
    ];
    const start = Math.floor(Math.random() * 100);
    console.log("start", start);
    const total = Math.floor(Math.random() * 10);
    return nameSet.slice(start, start + total);
  };

  const selectItem = (e) => {
    console.log(e.target);
    const { textContent } = e.target;
    inputEl.value = textContent;
  };

  const createSuggestionList = (suggestions) => {
    suggestionList.innerHTML = "";
    const ulEl = document.createElement("ul");

    ulEl.classList.add("list");
    ulEl.addEventListener("click", selectItem);

    console.log("suggestions", suggestions);
    suggestions.forEach((sug) => {
      const liEl = document.createElement("li");
      liEl.classList.add("list-item");
      liEl.textContent = sug;
      ulEl.appendChild(liEl);
    });
    suggestionList.appendChild(ulEl);
  };

  const getInputValue = (e) => {
    const { value } = e.target;
    if (value) {
      const suggestions = getSuggestions(value);
      createSuggestionList(suggestions);
    } else {
        suggestionList.innerHTML = ""
    }
  };

  inputEl.addEventListener("keyup", getInputValue);
  inputEl.addEventListener("focus", () => {
    suggestionList.style.display = "block";
  });

  window.addEventListener("click", (e) => {
    if (e.target === (inputEl || suggestionList)) {
      return;
    }
    suggestionList.style.display = "none";
  });
})();
