// const buttonsEl = document.getElementById("buttons");
// const displayEl = document.getElementById("display");

// let displayValue="0";
// let storedValue=null;
// let operator=null;

// const display = () => {
//   displayEl.textContent = displayValue;
// };

// // const operatorMap = {
// //     "add" : () => +storedValue + +displayValue,
// //     "sub" : () => +storedValue - +displayValue,
// //     "mul" : () => +storedValue * +displayValue,
// //     "div" : () => +storedValue / +displayValue,
// // }

// const calculateResult = (opr) => {
//     if(storedValue === null){
//         storedValue = Number(displayValue)
//         return
//     }else{
//         let storedValue = storedValue + Number(displayValue);
//         operator = "+"
//         displayValue= 0
//     }
// };

// const clearResults = () => {
//     displayValue = "0"
//     storedValue = null;
//     operator=null;
//     display();
// }


// buttonsEl.addEventListener("click", (e) => {
//   const { value, action } = e.target.dataset;
//   switch(action){
//     case "clear":
//         clearResults();
//         break
//     case "operand":
//         calculateResult(value);
//         break;
//     case "operator":
//         if(displayValue === "0"){
//             displayValue = value
//         }else{
//             displayValue += value
//         }
//         display();
//         break;
//     case "":
//         break
//   }
// });


(function () {
  const displayEl = document.getElementById("display");
  const calculatorEl = document.querySelector(".calculator");

  // ---- STATE (minimum + 1 UX flag) ----
  let displayValue = "0";        // what user sees
  let storedValue = null;        // running total
  let operator = null;           // only "+"
  let isEnteringNewNumber = false;

  const updateDisplay = () => {
    displayEl.textContent = displayValue;
  };

  // ---- HANDLERS ----

  const handleDigit = (digit) => {
    if (displayValue === "0" || isEnteringNewNumber) {
      displayValue = digit;
      isEnteringNewNumber = false;
    } else {
      displayValue += digit;
    }
    updateDisplay();
  };

  const handleOperator = () => {
    const currentNumber = Number(displayValue);

    if (storedValue === null) {
      storedValue = currentNumber;
    } else {
      storedValue = storedValue + currentNumber;
    }

    // 🔑 IMPORTANT: show intermediate result immediately
    displayValue = String(storedValue);
    updateDisplay();

    operator = "+";
    isEnteringNewNumber = true;
  };

  const handleEquals = () => {
    if (operator === null || storedValue === null) return;

    const result = storedValue + Number(displayValue);

    displayValue = String(result);
    storedValue = null;
    operator = null;
    isEnteringNewNumber = true;

    updateDisplay();
  };

  const handleClear = () => {
    displayValue = "0";
    storedValue = null;
    operator = null;
    isEnteringNewNumber = false;
    updateDisplay();
  };

  // ---- EVENT DELEGATION ----
  calculatorEl.addEventListener("click", (e) => {
    const btn = e.target;

    if (btn.dataset.value !== undefined) {
      handleDigit(btn.dataset.value);
      return;
    }

    if (btn.dataset.action === "operator") {
      handleOperator();
      return;
    }

    if (btn.dataset.action === "equals") {
      handleEquals();
      return;
    }

    if (btn.dataset.action === "clear") {
      handleClear();
    }
  });

  // initialize
  updateDisplay();
})();
