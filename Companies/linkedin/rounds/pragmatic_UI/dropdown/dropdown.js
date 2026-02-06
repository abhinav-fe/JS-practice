    const triggerBtnEl = document.getElementById("dropdown-trigger");
    const listboxContainerEl = document.getElementById("dropdown-option-container");
    // const triggerBtnEl = document.getElementById("dropdown-trigger");

    let isDropdownOpen = false;
    let activeIndex = -1;
    let lastActiveIndex;
    const elementArr = listboxContainerEl.children;

    const showDropdown = () => {
    isDropdownOpen = true;
    triggerBtnEl.setAttribute("aria-expanded", "true");
    listboxContainerEl.classList.add("show");
    };

    const hideDropdown = () => {
    isDropdownOpen = false;
    triggerBtnEl.setAttribute("aria-expanded", "false");
    listboxContainerEl.classList.remove("show");
    if(lastActiveIndex){
        elementArr[lastActiveIndex].classList.remove("highlight");
    }
    activeIndex = -1;
    lastActiveIndex = -1;
    };

    const toggleDropdown = () => {
    isDropdownOpen = !isDropdownOpen;
    triggerBtnEl.setAttribute("aria-expanded", isDropdownOpen ? "true" : "false");
    listboxContainerEl.classList.toggle("show");
    };

    const highLightSuggestion = (index) => {
    if (lastActiveIndex>=0) {
        elementArr[lastActiveIndex].classList.remove("highlight");
    }

    elementArr[index].classList.add("highlight");
    lastActiveIndex = index;
    };

    const selectValue = (el) => {
        console.log("el", el)
        console.log("el", el.textContent)
        triggerBtnEl.textContent = el.textContent;
        hideDropdown();
    }

    triggerBtnEl.addEventListener("click", () => {
    toggleDropdown();
    });

    listboxContainerEl.addEventListener("click", (e) => {
        selectValue(e.target)
    })

    triggerBtnEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && isDropdownOpen &&  lastActiveIndex >=0) {
        console.log("here");
        e.preventDefault();
        selectValue(elementArr[lastActiveIndex]);
    }
    });

    // Arrow up and down
    triggerBtnEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        e.preventDefault();
        if (activeIndex > 0) {
        activeIndex--;
        highLightSuggestion(activeIndex);
        }
    }
    if (e.key === "ArrowDown") {
        e.preventDefault();
        if (activeIndex < elementArr.length-1) {
        activeIndex++;
        showDropdown();
        highLightSuggestion(activeIndex);
        }
    }
    });


    // outside handler
    document.addEventListener("click", (e) => {
    if (
        isDropdownOpen &&
        !listboxContainerEl.contains(e.target) &&
        e.target !== triggerBtnEl
    ) {
        hideDropdown();
    }
    });


    // // not needed because by default button handles enter and spacebar press as click
    // triggerBtnEl.addEventListener("keydown", (e) => {
    //   if (e.key === "Enter" || e.key === " ") {
    //     console.log("here");
    //     e.preventDefault();
    //     toggleDropdown();
    //   }
    // });
