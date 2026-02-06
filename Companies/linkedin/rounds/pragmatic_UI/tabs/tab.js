const tabList = document.getElementById("tablist");
const panels = document.querySelectorAll(`[role="tabpanel"]`);
const tabs = document.querySelectorAll(`[role="tab"]`);

let activeTabIndex = 0;

const setActiveTab = (index) => {
  tabs[activeTabIndex].setAttribute("aria-selected", "false");
  panels[activeTabIndex].hidden = true;

  tabs[index].setAttribute("aria-selected", "true");
  panels[index].hidden = false;

  activeTabIndex = index;
};


tabList.addEventListener("click", (e) => {
  if (!e.target.matches("[role='tab']")) return;

  const index = [...tabs].indexOf(e.target);
  setActiveTab(index);
});
