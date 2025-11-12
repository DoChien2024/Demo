import { useCallback, useMemo, useState } from "react";
import api from "../api/axios";
import useUrlParams from "./useUrlParams";
import { useLocalChanges, useApplyLocalChanges, usePagination, useCrudHelpers } from "./useListHelpers";

/**
 * Hook for managing todos with local storage mockup
 */
export default function useTodosPage() {
  const [params, setParams] = useUrlParams({
    page: 1,
    pageSize: 10,
    completed: "",
    sortBy: "",
    sortOrder: "asc",
  });

  const [todos, setTodos] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const { localChanges, setLocalChanges, hasLocalChanges, clearLocalChanges } = useLocalChanges("todos_local_changes");

  // Fetch todos from API
  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const apiParams = { limit: 0, skip: 0 };
      if (params.sortBy) {
        apiParams.sortBy = params.sortBy;
        apiParams.order = params.sortOrder || 'asc';
      }

      const { data } = await api.get("/todos", { params: apiParams });
      setTodos(data?.todos || []);
      setTotal(data?.total ?? data?.todos?.length ?? 0);
    } catch (e) {
      console.error("fetchTodos error:", e);
      setError(e?.message || "Failed to load todos");
      setTodos([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [params.sortBy, params.sortOrder]);

  // Apply local changes and filters
  const modifiedTodos = useApplyLocalChanges(todos, localChanges);
  const filteredTodos = useMemo(() => {
    if (!params.completed) return modifiedTodos;
    const isCompleted = params.completed === "true";
    return modifiedTodos.filter(item => !!item.completed === isCompleted);
  }, [modifiedTodos, params.completed]);

  const { pageItems, totalPages, page, totalFiltered } = usePagination(filteredTodos, params.page, params.pageSize);

  // CRUD operations
  const { handleCreate, handleUpdate, handleDelete, handleSync, createToggleSort } = useCrudHelpers(
    setLocalChanges,
    clearLocalChanges,
    fetchTodos,
    "todo"
  );

  const toggleSort = createToggleSort(setParams);

  return {
    // Data
    items: pageItems,
    total,
    totalFiltered,
    loading,
    error,
    
    // Params
    params,
    setParams,
    
    // Pagination
    page,
    pageSize: params.pageSize,
    totalPages,
    
    // Actions
    handleCreate,
    handleUpdate,
    handleDelete,
    toggleSort,
    
    // Sync
    handleSync,
    hasLocalChanges,
    
    // Refresh
    refresh: fetchTodos,
  };
}
