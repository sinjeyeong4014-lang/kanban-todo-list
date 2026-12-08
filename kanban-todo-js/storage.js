const STORAGE_KEY = "todos";

// 전체 할 일 가져오기
function getTodos() {
  try {
    const todos = localStorage.getItem(STORAGE_KEY);

    if (!todos) {
      return [];
    }

    const parsedTodos = JSON.parse(todos);

    if (!Array.isArray(parsedTodos)) {
      console.error("저장된 할 일 데이터가 배열 형식이 아닙니다.");
      return [];
    }

    const isValid = parsedTodos.every((todo) => {
      return (
        todo !== null &&
        typeof todo === "object" &&
        !Array.isArray(todo) &&
        Number.isInteger(todo.id) &&
        typeof todo.title === "string" &&
        typeof todo.status === "string"
      );
    });

    if (!isValid) {
      console.error("저장된 할 일 데이터 형식이 올바르지 않습니다.");
      return [];
    }

    return parsedTodos;
  } catch (error) {
    console.error("할 일 데이터를 불러오지 못했습니다.", error);
    return [];
  }
}

// 전체 저장하기
function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    return true;
  } catch (error) {
    console.error("할 일 데이터를 저장하지 못했습니다.", error);
    return false;
  }
}
