import AddTodoForm from "../components/AddTodoForm";
import TodoList from "../components/TodoList";

export default function TodoPage() {
  return (
    <div className="card">
      <h2>Todo Management</h2>
      <AddTodoForm />
      <TodoList />
    </div>
  );
}