let todos = getTodos();

let nextId =
  todos.length > 0 ? Math.max(...todos.map((todo) => todo.id)) + 1 : 1;

function createTodo(
  title,
  description,
  category,
  priority,
  selectedTodoStatus,
) {
  const now = new Date().toISOString();

  const todo = {
    id: nextId++,
    title: title,
    description: description,
    category: category,
    priority: priority,
    status: selectedTodoStatus,
    createdAt: now,
    updatedAt: now,
    completedAt: selectedTodoStatus === "done" ? now : null,
  };

  return todo;
}
