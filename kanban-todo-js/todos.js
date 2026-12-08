let todos = getTodos();

function createTodo(list, todo) {
  const nextId = list.length ? Math.max(...list.map((todo) => todo.id)) + 1 : 1;
  const now = new Date().toISOString();

  return {
    ...todo,
    id: nextId,
    createdAt: now,
    updatedAt: null,
    completedAt: todo.status === "done" ? now : null,
  };
}

function refreshTodos() {
  todos = getTodos();
  update();
}

// 다른 탭에서 할 일 바꾸면 여기도 다시 그리기
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) {
    refreshTodos();
  }
});

function updateExistingTodo(list, action, todo, changes) {
  const index = list.findIndex((item) => item.id === todo.id);
  const current = list[index];

  // 수정창 열어둔 사이에 다른 탭에서 바꿨는지 확인
  if (!current || current.createdAt !== todo.createdAt) {
    return "다른 탭에서 삭제한 할 일이에요.";
  }
  if (current.updatedAt !== todo.updatedAt) {
    return "다른 탭에서 수정한 할 일이에요. 다시 열어서 확인해 주세요.";
  }

  if (action === "delete") {
    list.splice(index, 1);
  } else if (action === "edit") {
    list[index] = {
      ...current,
      ...changes,
      updatedAt: new Date().toISOString(),
    };
  } else if (action === "status") {
    const now = new Date().toISOString();

    list[index] = {
      ...current,
      status: changes.status,
      updatedAt: now,
      completedAt:
        changes.status === "done" ? current.completedAt || now : null,
    };
  }
}

async function saveTodoChange(action, todo, changes) {
  function saveChange() {
    // 다른 탭에서 추가한 할 일도 있으니 저장 직전에 다시 가져옴
    const list = getTodos();

    if (action === "add") {
      list.push(createTodo(list, todo));
    } else {
      const message = updateExistingTodo(list, action, todo, changes);
      if (message) return message;
    }

    const saved = saveTodos(list);

    if (!saved) {
      throw new Error("할 일 데이터를 저장하지 못했습니다.");
    }
  }

  // 동시에 저장하면 한쪽이 끝날때까지 기다리기
  let message;
  try {
    if (navigator.locks) {
      message = await navigator.locks.request(STORAGE_KEY, saveChange);
    } else {
      message = saveChange();
    }
  } catch (error) {
    console.error(error);
    alert("저장하지 못했어요. 다시 시도해 주세요.");
    return false;
  }

  refreshTodos();
  if (message) {
    alert(message);
    return false;
  }

  return true;
}
