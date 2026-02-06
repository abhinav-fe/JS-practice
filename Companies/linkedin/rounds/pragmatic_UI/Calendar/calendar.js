const dayGrid = document.getElementById("days-grid");
const currYearEl = document.getElementById("curr-year");
const currMonEl = document.getElementById("curr-month");

const today = new Date();
const currMonth = today.getMonth();
const currYear = today.getFullYear();
const todaysDate = today.getDate();

const monthNames = ["Jan", "Feb", "Mar", "Apr"]
currYearEl.textContent = currYear;
currMonEl.textContent = monthNames[currMonth]

const firstDayOfMonth = new Date(currYear, currMonth, 1).getDay();
const noOfDaysInMonth = new Date(currYear, currMonth+1, 0).getDate();

const daysFragment = document.createDocumentFragment();
let lastSelectedDate = todaysDate;

for(let i=0; i<firstDayOfMonth; i++){
    const day = document.createElement('div');
    day.classList.add('day');
    daysFragment.appendChild(day);
}

for(let i=1; i<=noOfDaysInMonth; i++){
    const day = document.createElement('div');
    day.textContent = i
    day.classList.add('day');
    day.dataset.day = i

    if(i === todaysDate){
        day.classList.add('today');
        day.classList.add('selected');
    }
    daysFragment.appendChild(day);
}

dayGrid.appendChild(daysFragment);

dayGrid.addEventListener("click", (e) => {
    const selectedDate = e.target;
    if(!selectedDate.dataset.day) return 

    let lastSelectedDateEl = document.querySelector(`[data-day="${lastSelectedDate}"]`)
    if(lastSelectedDateEl){
        lastSelectedDateEl.classList.remove("selected")
    }
    selectedDate.classList.add("selected");
    lastSelectedDate = selectedDate.textContent;
})
