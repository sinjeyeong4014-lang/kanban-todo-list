//날짜 표시 형식
function formatDate(dateString) {
  if (!dateString) return "-";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("ko-KR");
}

function closeStatusDropdown(dropdown) {
  dropdown.classList.remove("is-open");

  const button = dropdown.querySelector(".todo-card-status-button");
  button.setAttribute("aria-expanded", "false");
}

// 다른 카드 눌렀을때 기존에 열려있던 메뉴부터 닫기
function closeDropdownOnOutsideClick(event) {
  const openDropdown = document.querySelector(
    ".todo-card-status-dropdown.is-open",
  );
  if (!openDropdown) return;

  const cardBottom = openDropdown.closest(".todo-card-bottom");
  if (!cardBottom.contains(event.target)) {
    closeStatusDropdown(openDropdown);
  }
}

document.addEventListener("click", closeDropdownOnOutsideClick, {
  capture: true,
});

const detailModal = document.querySelector("#detail-modal");
const detailCloseButton = document.querySelector(".btn-close");

const detailTitle = document.querySelector("#detail-title");
const detailDescription = document.querySelector("#detail-description");
const detailCategory = document.querySelector("#detail-category");
const modalStatusText = document.querySelector("#modal-status-text");
const modalPriorityText = document.querySelector("#modal-priority-text");
const modalPriorityBg = document.querySelector(
  "#detail-modal #modal-priority rect",
);
const detailCreatedAt = document.querySelector("#detail-created-at");
const detailCompletedAt = document.querySelector("#detail-completed-at");

const deleteModal = document.querySelector(".modal-overlay");
const deleteTaskTitle = document.querySelector("#delete-task-title");
const deleteTaskInfo = document.querySelector("#delete-task-info");
const detailDeleteButton = document.querySelector(".btn-delete");
const deleteCancelButton = document.querySelector(".cancel-btn");
const deleteConfirmButton = document.querySelector(".delete-btn");

let selectedTodo = null;

let previousFocus = null;

const statusText = {
  todo: "진행 예정",
  inProgress: "진행 중",
  done: "완료",
};

const categoryText = {
  design: "디자인 · 창작",
  development: "개발 · 작업",
  planning: "기획 · 계획",
  study: "공부 · 자기계발",
  health: "건강 · 자기관리",
  life: "생활 · 집안일",
  outing: "약속 · 외출",
  other: "기타",
};

function getCategoryText(category) {
  return categoryText[category] || "기타";
}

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

  const cardPriority = document.createElement("span");
  cardPriority.className = "todo-card-priority";

  const priorityText = {
    low: "낮음",
    medium: "중간",
    high: "높음",
  };

  cardCategory.textContent = getCategoryText(todo.category);
  cardPriority.textContent = priorityText[todo.priority] || "낮음";
  cardPriority.classList.add(`priority-${todo.priority}`);

  const cardDeleteButton = document.createElement("button");
  cardDeleteButton.className = "todo-card-delete";
  cardDeleteButton.textContent = "삭제";

  cardDeleteButton.addEventListener("click", () => {
    selectedTodo = todo;

    deleteTaskTitle.textContent = selectedTodo.title;

    const category = getCategoryText(selectedTodo.category);

    const status = statusText[selectedTodo.status];

    deleteTaskInfo.textContent = `${category} · ${status}`;

    deleteModal.classList.add("is-open");
  });

  cardBadges.append(cardCategory, cardPriority);
  cardTop.append(cardBadges, cardDeleteButton);
  card.append(cardTop);

  const cardContent = document.createElement("div");
  cardContent.className = "todo-card-content";

  cardContent.setAttribute("tabindex", "0");
  cardContent.setAttribute("role", "button");
  cardContent.setAttribute("aria-label", `${todo.title} 상세 보기`);

  const cardTitle = document.createElement("h3");
  cardTitle.className = "todo-card-title";
  cardTitle.textContent = todo.title;

  const cardDates = document.createElement("div");
  cardDates.className = "todo-card-dates";

  const cardCreatedAt = document.createElement("p");
  cardCreatedAt.className = "todo-card-createdAt";
  cardCreatedAt.textContent = `등록일 ${formatDate(todo.createdAt)}`;

  const cardUpdatedAt = document.createElement("p");
  cardUpdatedAt.className = "todo-card-updatedAt";

  if (todo.updatedAt) {
    cardUpdatedAt.textContent = `수정일 ${formatDate(todo.updatedAt)}`;
  }

  const cardCompletedAt = document.createElement("p");
  cardCompletedAt.className = "todo-card-completedAt";

  if (todo.status === "done" && todo.completedAt) {
    cardCompletedAt.textContent = `완료일 ${formatDate(todo.completedAt)}`;
  }

  cardDates.append(cardCreatedAt);

  if (todo.updatedAt) {
    cardDates.append(cardUpdatedAt);
  }
  if (todo.status === "done" && todo.completedAt) {
    cardDates.append(cardCompletedAt);
  }

  cardContent.append(cardTitle, cardDates);

  card.append(cardContent);

  cardContent.addEventListener("click", () => {
    selectedTodo = todo;

    previousFocus = cardContent;

    detailTitle.textContent = todo.title;
    detailDescription.textContent = todo.description;
    detailCreatedAt.textContent = formatDate(todo.createdAt);
    detailCompletedAt.textContent = formatDate(todo.completedAt);

    detailCategory.textContent = getCategoryText(todo.category);

    modalStatusText.textContent = statusText[todo.status] || todo.status;

    modalPriorityText.textContent =
      priorityText[todo.priority] || todo.priority;

    const priorityColors = {
      high: {
        bg: "#FCE4E4",
        text: "#D64545",
      },
      medium: {
        bg: "#FFF0D6",
        text: "#C78318",
      },
      low: {
        bg: "#E1F3E8",
        text: "#368653",
      },
    };

    const selectedPriority = priorityColors[todo.priority];

    if (selectedPriority) {
      modalPriorityBg.setAttribute("fill", selectedPriority.bg);
      modalPriorityText.setAttribute("fill", selectedPriority.text);
    }

    modalPriorityText.classList.remove(
      "priority-low",
      "priority-medium",
      "priority-high",
    );

    modalPriorityText.className = `priority-${todo.priority}`;

    detailModal.classList.add("is-open");
    detailCloseButton.focus();
  });

  cardContent.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      cardContent.click();
    }
  });

  const cardBottom = document.createElement("div");
  cardBottom.className = "todo-card-bottom";

  const cardStatus = document.createElement("span");
  cardStatus.className = "todo-card-status";

  cardStatus.textContent = statusText[todo.status] || todo.status;

  const cardStatusDropdown = document.createElement("div");
  cardStatusDropdown.className = "todo-card-status-dropdown";

  const cardStatusButton = document.createElement("button");
  cardStatusButton.className = "todo-card-status-button";
  cardStatusButton.type = "button";
  cardStatusButton.textContent = "변경";
  cardStatusButton.setAttribute("aria-expanded", "false");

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
    option.addEventListener("click", async () => {
      const selectedStatus = option.dataset.status;

      if (todo.status === selectedStatus) {
        closeStatusDropdown(cardStatusDropdown);
        return;
      }

      const saved = await saveTodoChange("status", todo, {
        status: selectedStatus,
      });

      if (saved) {
        closeStatusDropdown(cardStatusDropdown);
      }
    });
  });

  cardBottom.append(cardStatus, cardStatusDropdown);

  card.append(cardBottom);

  cardStatusButton.addEventListener("click", (event) => {
    // 상태 선택할때 드롭다운이 다시 열리지 않게
    if (cardStatusOptions.contains(event.target)) return;

    const isOpen = cardStatusDropdown.classList.toggle("is-open");
    cardStatusButton.setAttribute("aria-expanded", String(isOpen));
  });

  return card;
}
// 이벤트 등록
detailCloseButton.addEventListener("click", () => {
  detailModal.classList.remove("is-open");
  previousFocus?.focus();
});

detailModal.addEventListener("click", (event) => {
  if (event.target === detailModal) {
    detailModal.classList.remove("is-open");
    previousFocus?.focus();
  }
});

//삭제 확인 모달

detailDeleteButton.addEventListener("click", () => {
  if (!selectedTodo) return;

  deleteTaskTitle.textContent = selectedTodo.title;

  const category = getCategoryText(selectedTodo.category);

  const status = statusText[selectedTodo.status] || selectedTodo.status;

  deleteTaskInfo.textContent = `${category} · ${status}`;

  detailModal.classList.remove("is-open");

  deleteModal.classList.add("is-open");
});

deleteCancelButton.addEventListener("click", () => {
  deleteModal.classList.remove("is-open");
  selectedTodo = null;
});

deleteConfirmButton.addEventListener("click", async () => {
  if (!selectedTodo) return;
  const saved = await saveTodoChange("delete", selectedTodo);

  if (saved) {
    selectedTodo = null;
    deleteModal.classList.remove("is-open");
    document.querySelector("#detail-modal").classList.remove("is-open");
  }
});

deleteModal.addEventListener("click", (event) => {
  if (event.target === deleteModal) {
    deleteModal.classList.remove("is-open");
    selectedTodo = null;
  }
});

//검색, 필터 결과에 따라 카드 목록 다시 그리기
function update() {
  const options = getViewOptions();

  const totalCount = document.querySelector(".total-count");
  totalCount.textContent = `총 ${todos.length}개의 할 일`;

  const todoCount = todos.filter((todo) => todo.status === "todo").length;

  const progressCount = todos.filter(
    (todo) => todo.status === "inProgress",
  ).length;

  const doneCount = todos.filter((todo) => todo.status === "done").length;

  syncDashboardWithTodos(todos);

  document.querySelector(".state-todo .state-count").textContent = todoCount;
  document.querySelector(".state-in-progress .state-count").textContent =
    progressCount;
  document.querySelector(".state-done .state-count").textContent = doneCount;

  //모바일 탭별 숫자
  const mobileCounts = document.querySelectorAll(".mobile-count");

  mobileCounts[0].textContent = todoCount;
  mobileCounts[1].textContent = progressCount;
  mobileCounts[2].textContent = doneCount;

  const visibleTodos = getVisibleTodos(todos, options);

  const cardLists = {
    todo: document.querySelector(".state-todo .card-list"),
    inProgress: document.querySelector(".state-in-progress .card-list"),
    done: document.querySelector(".state-done .card-list"),
  };

  // 검색, 필터 결과
  Object.values(cardLists).forEach((list) => {
    list.innerHTML = "";
  });

  visibleTodos.forEach((todo) => {
    const targetList = cardLists[todo.status];

    if (targetList) {
      targetList.appendChild(createTodoCard(todo));
    }
  });

  Object.entries(cardLists).forEach(([status, list]) => {
    if (list.children.length === 0) {
      const emptyMessage = document.createElement("p");

      const messageText = {
        todo: "진행 예정인 할 일이 없습니다. 새로운 할 일을 추가해 보세요.",
        inProgress: "진행 중인 할 일이 없습니다. 할 일을 시작해 보세요.",
        done: "완료한 할 일이 없습니다. 하나씩 완료해 보세요.",
      };

      emptyMessage.className = "empty-message";
      emptyMessage.textContent = messageText[status];

      list.appendChild(emptyMessage);
    }
  });

  //모바일 하단 문구
  const kanbanCheck = document.querySelector(".kanban-check");

  const mobileActiveTab = document.querySelector(".mobile-tab-btn.is-active");

  const activeStatus = mobileActiveTab?.dataset.status;

  if (visibleTodos.length === 0) {
    kanbanCheck.textContent = "검색 결과가 없습니다.";
  } else if (activeStatus === "todo") {
    kanbanCheck.textContent = `진행 예정 ${todoCount}개의 할 일을 모두 확인했어요.`;
  } else if (activeStatus === "progress") {
    kanbanCheck.textContent = `진행 중 ${progressCount}개의 할 일을 모두 확인했어요.`;
  } else if (activeStatus === "done") {
    kanbanCheck.textContent = `완료 ${doneCount}개의 할 일을 모두 확인했어요.`;
  }
}
