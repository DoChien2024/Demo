import { useEffect, useState } from "react";
import Pagination from "../../components/Pagination";
import ProductModal from "./ProductModal";
import useListPage from "../../hooks/useListPage";
import useListModal from "../../hooks/useListModal";
import api from "../../api/axios";

export default function ProductsList() {
  const [categories, setCategories] = useState([]);

  const {
    items: pageItems,
    total,
    totalFiltered,
    loading,
    error,
    params,
    setParams,
    page,
    pageSize,
    totalPages,
    handleCreate,
    handleUpdate,
    handleDelete,
    handleSync,
    toggleSort,
    hasChanges,
  } = useListPage({
    resource: "products",
    endpoint: (p) => (p.search ? "/products/search" : "/products"),
    toItems: (data) => data?.products || [],
    defaultParams: { category: "" },
    filterFn: (items, params) => {
      if (!params.category) return items;
      return items.filter((item) => item.category === params.category);
    },
  });

  const {
    modalOpen,
    selectedItem: selectedProduct,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
  } = useListModal(handleCreate, handleUpdate);

  // Fetch categories
  useEffect(() => {
    api
      .get("/products/categories")
      .then(({ data }) => {
        const arr = Array.isArray(data) ? data : [];
        const normalized = arr
          .map((c) => (typeof c === "string" ? c : c?.slug || c?.name || ""))
          .filter(Boolean);
        setCategories(normalized);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <div className="list-header" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <h2 style={{ marginRight: "auto" }}>
          Products ({total})
          {hasChanges && <span style={{ color: "orange", fontSize: "14px", marginLeft: "8px" }}>● Unsaved</span>}
        </h2>
        <input
          placeholder="Search title..."
          value={params.search}
          onChange={(e) => setParams({ ...params, search: e.target.value, page: 1 })}
        />
        <select
          value={params.category || ""}
          onChange={(e) => setParams({ ...params, category: e.target.value, page: 1 })}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option value={c} key={c}>
              {c}
            </option>
          ))}
        </select>
        {hasChanges && (
          <button onClick={handleSync} style={{ backgroundColor: "#4CAF50", color: "white" }}>
            Sync
          </button>
        )}
        <button onClick={openCreateModal}>Create</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="table-wrapper" style={{ overflowX: "auto" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th onClick={() => toggleSort("title")} style={{ cursor: "pointer" }}>
                Title {params.sortBy === "title" ? (params.sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th>Category</th>
              <th onClick={() => toggleSort("price")} style={{ cursor: "pointer" }}>
                Price {params.sortBy === "price" ? (params.sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th onClick={() => toggleSort("rating")} style={{ cursor: "pointer" }}>
                Rating {params.sortBy === "rating" ? (params.sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((p) => (
              <tr key={p.id || p.tempId} style={{ backgroundColor: p.tempId ? "#fffacd" : "" }}>
                <td>{p.id || p.tempId}</td>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>${p.price}</td>
                <td>{p.rating}</td>
                <td>
                  <button onClick={() => openEditModal(p)}>View/Edit</button>
                  <button onClick={() => handleDelete(p.id || p.tempId)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination
        page={page}
        totalPages={totalPages}
        pageSize={pageSize}
        totalFiltered={totalFiltered}
        onPageChange={(p) => setParams({ ...params, page: p })}
        onPageSizeChange={(s) => setParams({ ...params, pageSize: s, page: 1 })}
      />
      <ProductModal
        isOpen={modalOpen}
        onClose={closeModal}
        product={selectedProduct}
        onSave={handleSave}
      />
    </>
  );
}
