// 이름 넣으면 ___님의 todos
const userName = localStorage.getItem("userName");

const userNameElement = document.querySelector("#user-name");

userNameElement.textContent = userName || "사용자";

// 할 일 추가 누르면 등록 할 일 UI 뜨기
const todoAddButtons = document.querySelectorAll(".todo-add-button");
const todoModal = document.querySelector("#todo-modal");
const modalCancelButton = document.querySelector(".modal-cancel");
const modalBox = document.querySelector(".modal-box");

let selectedTodoStatus = "inProgress";

todoAddButtons.forEach((button) => {
  button.addEventListener("click", () => {
    isEditMode = false;

    document.querySelector(".guide-text").textContent =
      "새 할 일은 ‘진행 중’ 상태로 등록됩니다.";

    document.querySelector("#modal-title").textContent = "새 할 일 등록";
    modalSubmitButton.textContent = "등록";

    document.querySelector(".modal-description").textContent =
      "새로운 작업을 등록하고 차근차근 시작해 보세요.";

    selectedTodoStatus = "inProgress";

    todoModal.classList.add("is-open");
  });
});

const columnAddButtons = document.querySelectorAll(".todo-add");

columnAddButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedTodoStatus = button.dataset.status;

    if (selectedTodoStatus === "progress") {
      selectedTodoStatus = "inProgress";
    }

    isEditMode = false;

    document.querySelector(".guide-text").textContent =
      "새 할 일은 ‘진행 중’ 상태로 등록됩니다.";

    document.querySelector("#modal-title").textContent = "새 할 일 등록";
    modalSubmitButton.textContent = "등록";

    todoModal.classList.add("is-open");
  });
});

modalCancelButton.addEventListener("click", () => {
  todoModal.classList.remove("is-open");
});

todoModal.addEventListener("click", () => {
  todoModal.classList.remove("is-open");
});

modalBox.addEventListener("click", (event) => {
  event.stopPropagation();
});

//todo 등록 누르면 카드로 등록 되기
const titleInput = document.querySelector("#label-title");
const descriptionInput = document.querySelector("#label-text");
const titleCount = document.querySelector("#label-count");
const textCount = document.querySelector("#text-count");
const categorySelect = document.querySelector("#label-category");
const prioritySelect = document.querySelector("#label-priority");
const modalSubmitButton = document.querySelector(".modal-submit");
const totalCount = document.querySelector(".total-count");

function updateCharacterCount() {
  titleCount.textContent = `${titleInput.value.length}/50자`;
  textCount.textContent = `${descriptionInput.value.length}/500자`;
}

titleInput.addEventListener("input", updateCharacterCount);
descriptionInput.addEventListener("input", updateCharacterCount);

let isEditMode = false;

const detailEditButton = document.querySelector(".btn-edit");

detailEditButton.addEventListener("click", () => {
  if (!selectedTodo) return;

  isEditMode = true;

  const statusText = {
    todo: "진행 예정",
    inProgress: "진행 중",
    done: "완료",
  };

  document.querySelector(".guide-text").textContent =
    `진행 상태: ${statusText[selectedTodo.status]}`;

  titleInput.value = selectedTodo.title;
  descriptionInput.value = selectedTodo.description;
  categorySelect.value = selectedTodo.category;
  prioritySelect.value = selectedTodo.priority;

  updateCharacterCount();

  document.querySelector("#modal-title").textContent = "할 일 수정";
  modalSubmitButton.textContent = "수정 완료";

  document.querySelector(".modal-description").textContent =
    "작업 내용을 수정하고 변경 사항을 저장하세요.";

  document.querySelector("#detail-modal").classList.remove("is-open");
  todoModal.classList.add("is-open");
});

modalSubmitButton.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const category = categorySelect.value;
  const priority = prioritySelect.value;

  if (title === "") {
    titleInput.placeholder = "할 일 제목을 입력해 주세요!!!!";
    titleInput.focus();
    return;
  }

  if (isEditMode) {
    selectedTodo.title = title;
    selectedTodo.description = description;
    selectedTodo.category = category;
    selectedTodo.priority = priority;
    selectedTodo.updatedAt = new Date().toISOString();
  } else {
    const newTodo = createTodo(
      title,
      description,
      category,
      priority,
      selectedTodoStatus,
    );

    todos.push(newTodo);
  }

  saveTodos(todos);

  update();

  todoModal.classList.remove("is-open");

  titleInput.value = "";
  descriptionInput.value = "";
  categorySelect.value = "";
  prioritySelect.value = "low";

  isEditMode = false;
});

titleInput.addEventListener("input", () => {
  titleInput.placeholder = "할 일 제목을 입력하세요";
});

const progressCardList = document.querySelector(
  ".state-in-progress .card-list",
);
