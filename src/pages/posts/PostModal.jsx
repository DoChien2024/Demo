import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../../hooks/components/Modal";

export default function PostModal({ isOpen, onClose, post, onSave }) {
  const [mode, setMode] = useState("view"); // 'view' or 'edit'
  const isEdit = !!post?.id;

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      body: "",
      userId: 1,
    },
  });

  useEffect(() => {
    if (post) {
      reset({
        title: post.title || "",
        body: post.body || "",
        userId: post.userId || 1,
      });
      setMode("view");
    } else {
      reset({ title: "", body: "", userId: 1 });
      setMode("edit");
    }
  }, [post, reset]);

  const onSubmit = (values) => {
    onSave(values);
    onClose();
  };

  const handleClose = () => {
    setMode("view");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={isEdit ? "Post Details" : "Create Post"}>
      {mode === "view" && post ? (
        <div>
          <div style={{ marginBottom: "20px" }}>
            <p><strong>ID:</strong> {post.id}</p>
            <p><strong>Title:</strong> {post.title}</p>
            <p><strong>User ID:</strong> {post.userId}</p>
            <p>
              <strong>Reactions:</strong>{" "}
              {typeof post.reactions === "object" && post.reactions ? (
                <span>
                  👍 {post.reactions.likes ?? 0} · 👎 {post.reactions.dislikes ?? 0}
                </span>
              ) : (
                post.reactions ?? 0
              )}
            </p>
            {post.tags && post.tags.length > 0 && (
              <p>
                <strong>Tags:</strong>{" "}
                {post.tags.map((tag, i) => (
                  <span key={i} style={{ 
                    display: "inline-block", 
                    backgroundColor: "#e0e0e0", 
                    padding: "2px 8px", 
                    borderRadius: "4px", 
                    marginRight: "4px",
                    fontSize: "12px"
                  }}>
                    {tag}
                  </span>
                ))}
              </p>
            )}
            <p><strong>Body:</strong></p>
            <p style={{ whiteSpace: "pre-wrap", backgroundColor: "#f5f5f5", padding: "10px", borderRadius: "4px" }}>
              {post.body}
            </p>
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
              <strong>Title</strong>
              <input
                {...register("title", { required: true })}
                style={{ width: "100%", marginTop: "4px", padding: "8px" }}
              />
            </label>
            <label>
              <strong>Body</strong>
              <textarea
                {...register("body")}
                rows={6}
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
