const storage_key = "todos";

// 전체 할 일 가져오기
export function getTodos() {
  const todos = localStorage.getItem(storage_key);

  if (!todos) {
    return [];
  }

  return JSON.parse(todos);
}

// 전체 저장하기
export function saveTodos(todos) {
  localStorage.setItem(storage_key, JSON.stringify(todos));
}

// 할 일 추가하기
export function addTodo(todo) {
  const todos = getTodos();
  todos.push(todo);
  saveTodos(todos);
}

// 할 일 삭제하기
export function deleteTodo(id) {
  const todos = getTodos();
  const filteredTodos = todos.filter((todo) => todo.id !== id);
  saveTodos(filteredTodos);
}
