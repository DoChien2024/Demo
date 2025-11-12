import Pagination from "../../components/Pagination";
import TodoModal from "./TodoModal";
import useListPage from "../../hooks/useListPage";
import useListModal from "../../hooks/useListModal";

export default function TodosList() {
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
    resource: "todos",
    endpoint: "/todos",
    toItems: (data) => data?.todos || [],
    defaultParams: { completed: "" },
    filterFn: (items, params) => {
      if (!params.completed) return items;
      const isCompleted = params.completed === "true";
      return items.filter((item) => !!item.completed === isCompleted);
    },
  });

  const {
    modalOpen,
    selectedItem: selectedTodo,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
  } = useListModal(handleCreate, handleUpdate);

  const handleToggle = (todo) => {
    handleUpdate(todo.id || todo.tempId, { ...todo, completed: !todo.completed });
  };

  return (
    <>
      <div className="list-header" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <h2 style={{ marginRight: "auto" }}>
          Todos ({total})
          {hasChanges && <span style={{ color: "orange", fontSize: "14px", marginLeft: "8px" }}>● Unsaved</span>}
        </h2>
        <select
          value={params.completed}
          onChange={(e) => setParams({ ...params, completed: e.target.value, page: 1 })}
        >
          <option value="">All</option>
          <option value="true">Completed</option>
          <option value="false">Open</option>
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
              <th onClick={() => toggleSort("todo")} style={{ cursor: "pointer" }}>
                Todo {params.sortBy === "todo" ? (params.sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th onClick={() => toggleSort("userId")} style={{ cursor: "pointer" }}>
                User {params.sortBy === "userId" ? (params.sortOrder === "asc" ? "▲" : "▼") : ""}
              </th>
              <th>Completed</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((t) => (
              <tr key={t.id || t.tempId} style={{ backgroundColor: t.tempId ? "#fffacd" : "" }}>
                <td>{t.id || t.tempId}</td>
                <td>{t.todo}</td>
                <td>{t.userId}</td>
                <td>
                  <input type="checkbox" checked={!!t.completed} onChange={() => handleToggle(t)} />
                </td>
                <td>
                  <button onClick={() => openEditModal(t)}>View/Edit</button>
                  <button onClick={() => handleDelete(t.id || t.tempId)}>Delete</button>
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
      <TodoModal isOpen={modalOpen} onClose={closeModal} todo={selectedTodo} onSave={handleSave} />
    </>
  );
}
