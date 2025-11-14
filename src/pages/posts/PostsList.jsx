import { useEffect } from "react";
import Pagination from "../../hooks/components/Pagination";
import PostModal from "./PostModal";
import usePostsPage from "../../hooks/usePostsPage";
import useListModal from "../../hooks/useListModal";

export default function PostsList() {
  const {
    items: pageItems,
    users,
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
    fetchUsers,
  } = usePostsPage();

  const {
    modalOpen,
    selectedItem: selectedPost,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
  } = useListModal(handleCreate, handleUpdate);

  // Fetch data on mount and when search/filter/sort changes
  useEffect(() => {
    refresh(); // Fetch posts
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.search, params.userId, params.sortBy, params.sortOrder]);

  // Fetch users on mount
  useEffect(() => {
    fetchUsers(); // Fetch users for dropdown
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="list-header" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <h2 style={{ marginRight: "auto" }}>
          Posts ({total})
        </h2>
        <input
          placeholder="Search title..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <select value={params.userId} onChange={(e) => setParams({ ...params, userId: e.target.value, page: 1 })}>
          <option value="">All users</option>
          {users.map((user) => (
            <option value={user.id} key={user.id}>
              {user.firstName} {user.lastName} (@{user.username})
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
              <th>User</th>
              <th>Reactions </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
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
      <PostModal isOpen={modalOpen} onClose={closeModal} post={selectedPost} onSave={handleSave} />
    </>
  );
}
