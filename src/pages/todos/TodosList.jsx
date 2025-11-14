import { useEffect } from "react";
import Pagination from "../../hooks/components/Pagination";
import TodoModal from "./TodoModal";
import useTodosPage from "../../hooks/useTodosPage";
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
    toggleSort,
    handleSync,
    hasLocalChanges,
    refresh,
  } = useTodosPage();

  const {
    modalOpen,
    selectedItem: selectedTodo,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
  } = useListModal(handleCreate, handleUpdate);

  // Fetch data on mount and when filter/sort changes
  useEffect(() => {
    refresh(); // Fetch todos
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.sortBy, params.sortOrder]);

  const handleToggle = (todo) => {
    handleUpdate(todo.id, { ...todo, completed: !todo.completed });
  };

  return (
    <>
      <div className="list-header" style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <h2 style={{ marginRight: "auto" }}>
          Todos ({total})
        </h2>
        <select
          value={params.completed}
          onChange={(e) => setParams({ ...params, completed: e.target.value, page: 1 })}
        >
          <option value="">All</option>
          <option value="true">Completed</option>
          <option value="false">Open</option>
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
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.todo}</td>
                <td>{t.userId}</td>
                <td>
                  <input type="checkbox" checked={!!t.completed} onChange={() => handleToggle(t)} />
                </td>
                <td>
                  <button onClick={() => openEditModal(t)}>View/Edit</button>
                  <button onClick={() => handleDelete(t.id)}>Delete</button>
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
