import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../../components/Modal";

export default function ProductModal({ isOpen, onClose, product, onSave }) {
  const [mode, setMode] = useState("view");
  const isEdit = !!product?.id || !!product?.tempId;

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      category: "",
      brand: "",
      stock: 0,
    },
  });

  useEffect(() => {
    if (product) {
      reset({
        title: product.title || "",
        description: product.description || "",
        price: product.price || 0,
        category: product.category || "",
        brand: product.brand || "",
        stock: product.stock || 0,
      });
      setMode("view");
    } else {
      reset({ title: "", description: "", price: 0, category: "", brand: "", stock: 0 });
      setMode("edit");
    }
  }, [product, reset]);

  const onSubmit = (values) => {
    onSave(values);
    onClose();
  };

  const handleClose = () => {
    setMode("view");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={isEdit ? "Product Details" : "Create Product"}>
      {mode === "view" && product ? (
        <div>
          <div style={{ marginBottom: "20px" }}>
            <p><strong>ID:</strong> {product.id || product.tempId}</p>
            <p><strong>Title:</strong> {product.title}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Brand:</strong> {product.brand}</p>
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Rating:</strong> {product.rating}</p>
            <p><strong>Description:</strong></p>
            <p style={{ whiteSpace: "pre-wrap", backgroundColor: "#f5f5f5", padding: "10px", borderRadius: "4px" }}>
              {product.description}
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
              <strong>Description</strong>
              <textarea
                {...register("description")}
                rows={4}
                style={{ width: "100%", marginTop: "4px", padding: "8px" }}
              />
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <label>
                <strong>Price</strong>
                <input
                  type="number"
                  step="0.01"
                  {...register("price", { valueAsNumber: true })}
                  style={{ width: "100%", marginTop: "4px", padding: "8px" }}
                />
              </label>
              <label>
                <strong>Stock</strong>
                <input
                  type="number"
                  {...register("stock", { valueAsNumber: true })}
                  style={{ width: "100%", marginTop: "4px", padding: "8px" }}
                />
              </label>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <label>
                <strong>Category</strong>
                <input
                  {...register("category")}
                  style={{ width: "100%", marginTop: "4px", padding: "8px" }}
                />
              </label>
              <label>
                <strong>Brand</strong>
                <input
                  {...register("brand")}
                  style={{ width: "100%", marginTop: "4px", padding: "8px" }}
                />
              </label>
            </div>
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