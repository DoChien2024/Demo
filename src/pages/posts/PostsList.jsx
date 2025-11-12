import Pagination from "../../components/Pagination";
import PostModal from "./PostModal";
import useListPage from "../../hooks/useListPage";
import useListModal from "../../hooks/useListModal";

export default function PostsList() {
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
    resource: "posts",
    endpoint: (p) => (p.search ? "/posts/search" : "/posts"),
    toItems: (data) => data?.posts || [],
    defaultParams: { userId: "" },
    filterFn: (items, params) => {
      if (!params.userId) return items;
      return items.filter((item) => String(item.userId) === String(params.userId));
    },
  });

  const {
    modalOpen,
    selectedItem: selectedPost,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
  } = useListModal(handleCreate, handleUpdate);

  return (
    <>
      <div className="list-header" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <h2 style={{ marginRight: "auto" }}>
          Posts ({total})
          {hasChanges && <span style={{ color: "orange", fontSize: "14px", marginLeft: "8px" }}>● Unsaved</span>}
        </h2>
        <input
          placeholder="Search title..."
          value={params.search}
          onChange={(e) => setParams({ ...params, search: e.target.value, page: 1 })}
        />
        <select value={params.userId} onChange={(e) => setParams({ ...params, userId: e.target.value, page: 1 })}>
          <option value="">All users</option>
          {[...Array(10)].map((_, i) => (
            <option value={i + 1} key={i + 1}>
              User {i + 1}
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
              <th>User</th>
              <th>Reactions </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((p) => (
              <tr key={p.id || p.tempId} style={{ backgroundColor: p.tempId ? "#fffacd" : "" }}>
                <td>{p.id || p.tempId}</td>
                <td>{p.title}</td>
                <td>{p.userId}</td>
                <td>
                  {typeof p.reactions === "object" && p.reactions ? (
                    <span>
                      👍 {p.reactions.likes ?? 0} · 👎 {p.reactions.dislikes ?? 0}
                    </span>
                  ) : (
                    p.reactions ?? 0
                  )}
                </td>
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
      <PostModal isOpen={modalOpen} onClose={closeModal} post={selectedPost} onSave={handleSave} />
    </>
  );
}
