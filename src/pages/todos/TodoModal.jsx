import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../../components/Modal";

export default function TodoModal({ isOpen, onClose, todo, onSave }) {
  const [mode, setMode] = useState("view");
  const isEdit = !!todo?.id || !!todo?.tempId;

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      todo: "",
      completed: false,
      userId: 1,
    },
  });

  useEffect(() => {
    if (todo) {
      reset({
        todo: todo.todo || "",
        completed: todo.completed || false,
        userId: todo.userId || 1,
      });
      setMode("view");
    } else {
      reset({ todo: "", completed: false, userId: 1 });
      setMode("edit");
    }
  }, [todo, reset]);

  const onSubmit = (values) => {
    onSave(values);
    onClose();
  };

  const handleClose = () => {
    setMode("view");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={isEdit ? "Todo Details" : "Create Todo"}>
      {mode === "view" && todo ? (
        <div>
          <div style={{ marginBottom: "20px" }}>
            <p><strong>ID:</strong> {todo.id || todo.tempId}</p>
            <p><strong>Todo:</strong> {todo.todo}</p>
            <p><strong>User ID:</strong> {todo.userId}</p>
            <p><strong>Status:</strong> {todo.completed ? "✓ Completed" : "○ Open"}</p>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => setMode("edit")}>Edit</button>
            <button onClick={handleClose}>Close</button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <label>
              <strong>Todo</strong>
              <input
                {...register("todo", { required: true })}
                style={{ width: "100%", marginTop: "4px", padding: "8px" }}
              />
            </label>
            <label>
              <strong>User ID</strong>
              <input
                type="number"
                {...register("userId", { valueAsNumber: true })}
                style={{ width: "100%", marginTop: "4px", padding: "8px" }}
              />
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <input type="checkbox" {...register("completed")} />
              <strong>Completed</strong>
            </label>
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
              <button type="submit">Save</button>
              <button type="button" onClick={isEdit ? () => setMode("view") : handleClose}>
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
}
