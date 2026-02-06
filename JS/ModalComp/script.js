(function () {
  const openButton = document.getElementById("open-modal");
  const modalEl = document.getElementById("modal");
  const modalContainerEl = document.getElementById("modal-container");

  const closeButton = document.getElementById("close");

  let isOpen = false;
  const openModal = () => {
    isOpen = true
    modalEl.classList.add("show");
  };

  const closeModal = () => {
    isOpen = false
    modalEl.classList.remove("show");
    document.body.classList.remove("no-scroll");
  };

  openButton.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal();
    document.body.classList.add("no-scroll");
  });

  closeButton.addEventListener("click", closeModal);

  // escape handler
  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape" && isOpen){
      closeModal()
    }
  });

  // outside handler
  document.addEventListener("click", (e) => {
    if(isOpen && !modalContainerEl.contains(e.target)){
      closeModal()
    }
  });
})();
