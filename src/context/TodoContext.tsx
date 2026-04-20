import { createContext, useEffect, useState, type ReactNode } from "react";
import type { Todo } from "../types/Todo";
import {
  fetchTodosApi,
  addTodoApi,
  updateTodoApi,
  deleteTodoApi,
} from "../services/todoApi";

type TodoContextType = {
  todos: Todo[];
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  editTodo: (id: string, title: string) => Promise<void>;
};

export const TodoContext = createContext<TodoContextType | null>(null);

export default function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    const data = await fetchTodosApi();
    setTodos(data);
  };

  const addTodo = async (title: string) => {
    await addTodoApi(title);
    await fetchTodos();
  };

  const toggleTodo = async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    await updateTodoApi(id, {
      ...todo,
      completed: !todo.completed,
    });

    await fetchTodos();
  };

  const deleteTodo = async (id: string) => {
    await deleteTodoApi(id);
    await fetchTodos();
  };

  const editTodo = async (id: string, title: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    await updateTodoApi(id, {
      ...todo,
      title,
    });

    await fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <TodoContext.Provider
      value={{ todos, fetchTodos, addTodo, toggleTodo, deleteTodo, editTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
}