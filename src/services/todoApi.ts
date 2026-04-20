import type { Todo } from "../types/Todo";

const BASE_URL = "http://localhost:5219/api/todos";

export const fetchTodosApi = async (): Promise<Todo[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
};

export const addTodoApi = async (title: string): Promise<Todo> => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false }),
  });

  if (!res.ok) throw new Error("Failed to add todo");
  return res.json();
};

export const updateTodoApi = async (id: string, todo: Todo): Promise<Todo> => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });

  if (!res.ok) throw new Error("Failed to update todo");
  return res.json();
};

export const deleteTodoApi = async (id: string): Promise<void> => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete todo");
};