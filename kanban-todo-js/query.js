//Kanban Board 미디어 쿼리
const mobileTabButtons = document.querySelectorAll(".mobile-tab-btn");
const kanbanStates = document.querySelectorAll("#kanban-state > div");

mobileTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedStatus = button.dataset.status;

    mobileTabButtons.forEach((tab) => {
      tab.classList.remove("is-mobile-active");
    });

    button.classList.add("is-mobile-active");

    kanbanStates.forEach((state) => {
      state.classList.remove("is-mobile-active");
    });

    let selectedState;

    if (selectedStatus === "progress") {
      selectedState = document.querySelector(".state-in-progress");
    } else if (selectedStatus === "todo") {
      selectedState = document.querySelector(".state-todo");
    } else if (selectedStatus === "done") {
      selectedState = document.querySelector(".state-done");
    }

    selectedState.classList.add("is-mobile-active");
  });
});
