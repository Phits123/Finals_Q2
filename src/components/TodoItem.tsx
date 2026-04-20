import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/Todo";
import EditTodoModal from "./EditTodoModal";

type Props = {
  todo: Todo;
};

export default function TodoItem({ todo }: Props) {
  const { toggleTodo, deleteTodo } = useTodos();
  const [openEdit, setOpenEdit] = useState(false);

  return (
    <>
      <li className="todo-item">
        <span
          onClick={() => toggleTodo(todo.id)}
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            cursor: "pointer",
            flex: 1,
          }}
        >
          {todo.title}
        </span>

        <button onClick={() => setOpenEdit(true)}>Edit</button>
        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
      </li>

      {openEdit && (
        <EditTodoModal todo={todo} onClose={() => setOpenEdit(false)} />
      )}
    </>
  );
}