// 이름 넣으면 ___님의 todos
const userName = localStorage.getItem("userName");

const userNameElement = document.querySelector("#user-name");

userNameElement.textContent = userName || "사용자";

userNameElement.addEventListener("click", () => {
  window.location.href = "./namepage.html";
});

const todoAddButtons = document.querySelectorAll(".todo-add-button, .todo-add");
const detailEditButton = document.querySelector(".btn-edit");
const todoModal = document.querySelector("#todo-modal");
const detailModalForMain = document.querySelector("#detail-modal");
const deleteModalForMain = document
  .querySelector(".delete-modal")
  .closest(".modal-overlay");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector(".modal-description");
const guideText = document.querySelector(".guide-text");
const modalCancelButton = document.querySelector(".modal-cancel");
const modalSubmitButton = document.querySelector(".modal-submit");

const titleInput = document.querySelector("#label-title");
const descriptionInput = document.querySelector("#label-text");
const titleCount = document.querySelector("#label-count");
const textCount = document.querySelector("#text-count");
const categorySelect = document.querySelector("#label-category");
const prioritySelect = document.querySelector("#label-priority");
const defaultPlaceholder = titleInput.placeholder;

const statusLabels = {
  todo: "진행 예정",
  inProgress: "진행 중",
  done: "완료",
};

let selectedTodoStatus = "inProgress";

function updateCharacterCount() {
  titleCount.textContent = `${titleInput.value.length}/50자`;
  textCount.textContent = `${descriptionInput.value.length}/500자`;
}

let modalSession = 0;

function closeTodoModal() {
  modalSession++;
  todoModal.classList.remove("is-open");
  selectedTodo = null;

  // 수정하다 취소해도 다음에 내용 안남게
  titleInput.value = "";
  descriptionInput.value = "";
  categorySelect.value = "";
  prioritySelect.value = "low";
  titleInput.placeholder = defaultPlaceholder;
  updateCharacterCount();
}

modalCancelButton.addEventListener("click", closeTodoModal);

document.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") {
      if (todoModal.classList.contains("is-open")) {
        closeTodoModal();
      } else if (detailModalForMain.classList.contains("is-open")) {
        detailModalForMain.classList.remove("is-open");
      } else if (deleteModalForMain.classList.contains("is-open")) {
        deleteModalForMain.classList.remove("is-open");
      }
    }
  },
  true,
);

todoModal.addEventListener("click", (event) => {
  if (event.target === todoModal) {
    closeTodoModal();
  }
});

// 상단에서 추가하면 진행 중, 각 칸에서 추가하면 해당 상태로 등록
todoAddButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modalSession++;
    selectedTodo = null;
    modalSubmitButton.disabled = false;
    selectedTodoStatus = button.dataset.status || "inProgress";

    modalTitle.textContent = "새 할 일 등록";
    modalSubmitButton.textContent = "등록";
    modalDescription.textContent =
      "새로운 작업을 등록하고 차근차근 시작해 보세요.";
    guideText.textContent = `새 할 일은 ‘${statusLabels[selectedTodoStatus]}’ 상태로 등록됩니다.`;

    todoModal.classList.add("is-open");
  });
});

detailEditButton.addEventListener("click", () => {
  if (!selectedTodo) return;

  modalSession++;
  modalSubmitButton.disabled = false;

  modalTitle.textContent = "할 일 수정";
  modalSubmitButton.textContent = "수정 완료";
  modalDescription.textContent = "작업 내용을 수정하고 변경 사항을 저장하세요.";
  guideText.textContent = `진행 상태: ${statusLabels[selectedTodo.status]}`;

  titleInput.value = selectedTodo.title;
  descriptionInput.value = selectedTodo.description;
  categorySelect.value = selectedTodo.category;
  prioritySelect.value = selectedTodo.priority;
  updateCharacterCount();

  detailModalForMain.classList.remove("is-open");
  todoModal.classList.add("is-open");
});

titleInput.addEventListener("input", () => {
  titleInput.placeholder = defaultPlaceholder;
  updateCharacterCount();
});

descriptionInput.addEventListener("input", updateCharacterCount);

modalSubmitButton.addEventListener("click", async () => {
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const category = categorySelect.value || "other";
  const priority = prioritySelect.value;

  if (title === "") {
    titleInput.placeholder = "할 일 제목을 입력해 주세요!!!!";
    titleInput.focus();
    return;
  }
  const currentSession = modalSession;

  const fields = { title, description, category, priority };
  modalSubmitButton.disabled = true;

  let saved;
  if (selectedTodo) {
    saved = await saveTodoChange("edit", selectedTodo, fields);
  } else {
    saved = await saveTodoChange("add", {
      ...fields,
      status: selectedTodoStatus,
    });
  }

  modalSubmitButton.disabled = false;
  if (saved && modalSession === currentSession) {
    closeTodoModal();
  }
});
