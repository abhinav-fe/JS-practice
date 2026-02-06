(function () {
  const accordionEl = document.getElementById("accordion");
  const headers = accordionEl.querySelectorAll(".accordion-header");

  let openIndex = -1;

  const closePanel = (index) => {
    const panel = headers[index].nextElementSibling;
    panel.hidden = true;
    headers[index].setAttribute("aria-expanded", "false");
  };

  const openPanel = (index) => {
    const panel = headers[index].nextElementSibling;
    panel.hidden = false;
    headers[index].setAttribute("aria-expanded", "true");
  };

  accordionEl.addEventListener("click", (e) => {
    if (!e.target.classList.contains("accordion-header")) return;

    const index = Array.from(headers).indexOf(e.target);

    // close currently open panel
    if (openIndex !== -1 && openIndex !== index) {
      closePanel(openIndex);
    }

    // toggle clicked panel
    if (openIndex === index) {
      closePanel(index);
      openIndex = -1;
    } else {
      openPanel(index);
      openIndex = index;
    }
  });

  // optional keyboard support
  accordionEl.addEventListener("keydown", (e) => {
    if (!e.target.classList.contains("accordion-header")) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.target.click();
    }
  });
})();


// multi open 
// (function () {
//   const accordionEl = document.getElementById("accordion");

//   accordionEl.addEventListener("click", (e) => {
//     if (!e.target.classList.contains("accordion-header")) return;

//     const panel = e.target.nextElementSibling;
//     const isOpen = !panel.hidden;

//     panel.hidden = isOpen;
//     e.target.setAttribute("aria-expanded", String(!isOpen));
//   });

//   accordionEl.addEventListener("keydown", (e) => {
//     if (!e.target.classList.contains("accordion-header")) return;

//     if (e.key === "Enter" || e.key === " ") {
//       e.preventDefault();
//       e.target.click();
//     }
//   });
// })();

