import { useEffect, useState } from "react";
import Pagination from "../../hooks/components/Pagination";
import ProductModal from "./ProductModal";
import useProductsPage from "../../hooks/useProductsPage";
import useListModal from "../../hooks/useListModal";
import { getCategories } from "../../api/products";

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
    searchInput,
    setSearchInput,
    page,
    pageSize,
    totalPages,
    handleCreate,
    handleUpdate,
    handleDelete,
    toggleSort,
    handleSync,
    hasLocalChanges,
    refresh,
  } = useProductsPage();

  const {
    modalOpen,
    selectedItem: selectedProduct,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
  } = useListModal(handleCreate, handleUpdate);

  // Fetch data on mount and when search/filter/sort changes
  useEffect(() => {
    refresh(); // Fetch products
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.search, params.category, params.sortBy, params.sortOrder]);

  // Fetch categories on mount
  useEffect(() => {
    getCategories()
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
        </h2>
        <input
          placeholder="Search title..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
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
        {hasLocalChanges && (
          <button 
            onClick={handleSync}
            style={{ 
              backgroundColor: "#4caf50", 
              color: "white",
              fontWeight: "bold" 
            }}
          >
            🔄 Sync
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
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>${p.price}</td>
                <td>{p.rating}</td>
                <td>
                  <button onClick={() => openEditModal(p)}>View/Edit</button>
                  <button onClick={() => handleDelete(p.id)}>Delete</button>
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
