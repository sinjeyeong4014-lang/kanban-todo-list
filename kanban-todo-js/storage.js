const STORAGE_KEY = "todos";

// 전체 할 일 가져오기
function getTodos() {
  const todos = localStorage.getItem(STORAGE_KEY);

  if (!todos) {
    return [];
  }

  return JSON.parse(todos);
}

// 전체 저장하기
function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
