//카드 추가
function createTodoCard(todo) {
  const card = document.createElement("article");

  card.className = "todo-card";
  card.dataset.id = todo.id;

  const cardTop = document.createElement("div");
  cardTop.className = "todo-card-top";

  const cardBadges = document.createElement("div");
  cardBadges.className = "todo-card-badges";

  const cardCategory = document.createElement("span");
  cardCategory.className = "todo-card-category";
  cardCategory.textContent = todo.category;

  const cardPriority = document.createElement("span");
  cardPriority.className = "todo-card-priority";
  cardPriority.textContent = todo.priority;

  const cardDeleteButton = document.createElement("button");
  cardDeleteButton.className = "todo-card-delete";
  cardDeleteButton.textContent = "삭제";

  cardBadges.append(cardCategory, cardPriority);
  cardTop.append(cardBadges, cardDeleteButton);
  card.append(cardTop);

  const cardTitle = document.createElement("h3");
  cardTitle.className = "todo-card-title";
  cardTitle.textContent = todo.title;

  card.append(cardTitle);

  const cardDates = document.createElement("div");
  cardDates.className = "todo-card-dates";

  const cardCreatedAt = document.createElement("p");
  cardCreatedAt.className = "todo-card-createdAt";
  cardCreatedAt.textContent = `등록일 ${todo.createdAt}`;

  const cardCompletedAt = document.createElement("p");
  cardCompletedAt.className = "todo-card-completedAt";
  cardCompletedAt.textContent = `완료일 ${todo.completedAt || "-"}`;

  cardDates.append(cardCreatedAt, cardCompletedAt);
  card.append(cardDates);

  const cardBottom = document.createElement("div");
  cardBottom.className = "todo-card-bottom";

  const cardStatus = document.createElement("span");
  cardStatus.className = "todo-card-status";

  const statusText = {
    todo: "진행 예정",
    inProgress: "진행 중",
    done: "완료",
  };

  cardStatus.textContent = statusText[todo.status] || todo.status;

  const cardStatusDropdown = document.createElement("div");
  cardStatusDropdown.className = "todo-card-status-dropdown";

  const cardStatusButton = document.createElement("button");
  cardStatusButton.className = "todo-card-status-button";
  cardStatusButton.type = "button";
  cardStatusButton.textContent = "변경";

  const cardStatusArrow = document.createElement("span");
  cardStatusArrow.className = "todo-card-status-arrow";
  cardStatusArrow.innerHTML = `<svg width="9" height="5" viewBox="0 0 9 5" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.0918087 0.0918084C0.120837 0.0627064 0.155322 0.039617 0.193288 0.023863C0.231253 0.00810899 0.271954 0 0.313059 0C0.354163 0 0.394864 0.00810899 0.43283 0.023863C0.470795 0.039617 0.50528 0.0627064 0.534309 0.0918084L4.06306 3.62118L7.59181 0.0918084C7.62086 0.0627535 7.65536 0.0397058 7.69332 0.0239813C7.73128 0.0082569 7.77197 0.000163615 7.81306 0.000163615C7.85415 0.000163615 7.89484 0.0082569 7.9328 0.0239813C7.97076 0.0397058 8.00525 0.0627535 8.03431 0.0918084C8.06336 0.120863 8.08641 0.155357 8.10214 0.193319C8.11786 0.231281 8.12595 0.271969 8.12595 0.313058C8.12595 0.354148 8.11786 0.394836 8.10214 0.432798C8.08641 0.47076 8.06336 0.505254 8.03431 0.534308L4.28431 4.28431C4.25528 4.31341 4.2208 4.3365 4.18283 4.35225C4.14486 4.36801 4.10416 4.37612 4.06306 4.37612C4.02195 4.37612 3.98125 4.36801 3.94329 4.35225C3.90532 4.3365 3.87084 4.31341 3.84181 4.28431L0.0918087 0.534308C0.0627066 0.50528 0.0396173 0.470795 0.0238633 0.43283C0.00810929 0.394864 0 0.354163 0 0.313058C0 0.271954 0.00810929 0.231253 0.0238633 0.193287C0.0396173 0.155322 0.0627066 0.120837 0.0918087 0.0918084Z" fill-rule="evenodd" clip-rule="evenodd" fill="#245DCC"/>
</svg>`;

  cardStatusButton.append(cardStatusArrow);

  const cardStatusOptions = document.createElement("div");
  cardStatusOptions.className = "todo-card-status-options";

  const todoOption = document.createElement("button");
  todoOption.className = "todo-card-status-option";
  todoOption.type = "button";
  todoOption.textContent = "진행 예정";
  todoOption.dataset.status = "todo";

  const inProgressOption = document.createElement("button");
  inProgressOption.className = "todo-card-status-option";
  inProgressOption.type = "button";
  inProgressOption.textContent = "진행 중";
  inProgressOption.dataset.status = "inProgress";

  const doneOption = document.createElement("button");
  doneOption.className = "todo-card-status-option";
  doneOption.type = "button";
  doneOption.textContent = "완료";
  doneOption.dataset.status = "done";

  cardStatusOptions.append(todoOption, inProgressOption, doneOption);
  cardStatusDropdown.append(cardStatusButton, cardStatusOptions);

  const statusOptions = [todoOption, inProgressOption, doneOption];
  statusOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const selectedStatus = option.dataset.status;

      todo.status = selectedStatus;

      cardStatus.textContent = statusText[selectedStatus];

      cardStatusDropdown.classList.remove("is-open");
    });
  });

  cardBottom.append(cardStatus, cardStatusDropdown);

  card.append(cardBottom);

  cardStatusButton.addEventListener("click", () => {
    cardStatusDropdown.classList.toggle("is-open");
  });

  return card;
}
