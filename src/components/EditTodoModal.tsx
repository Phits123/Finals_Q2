import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import type { Todo } from "../types/Todo";

type Props = {
  todo: Todo;
  onClose: () => void;
};

export default function EditTodoModal({ todo, onClose }: Props) {
  const [title, setTitle] = useState(todo.title);
  const { editTodo } = useTodos();

  const handleSave = async () => {
    if (!title.trim()) return;
    await editTodo(todo.id, title);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Edit Todo</h2>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>
          <button onClick={handleSave}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}