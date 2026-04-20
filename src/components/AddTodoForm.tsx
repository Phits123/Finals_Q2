import { useForm } from "react-hook-form";
import { useTodos } from "../hooks/useTodos";

type FormValues = {
  title: string;
};

export default function AddTodoForm() {
  const { addTodo } = useTodos();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    await addTodo(data.title);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="todo-form">
      <input
        type="text"
        placeholder="Enter todo"
        {...register("title", { required: "Title is required" })}
      />
      <button type="submit">Add Todo</button>
      {errors.title && <p className="error-text">{errors.title.message}</p>}
    </form>
  );
}