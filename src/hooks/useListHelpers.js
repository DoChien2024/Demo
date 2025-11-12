import { useEffect, useMemo, useState } from "react";

/**
 * Hook quản lý local changes (add/update/delete) với localStorage
 */
export function useLocalChanges(storageKey) {
  const [localChanges, setLocalChanges] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : { added: [], updated: {}, deleted: [] };
    } catch {
      return { added: [], updated: {}, deleted: [] };
    }
  });

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(localChanges));
    } catch (e) {
      console.error("Failed to save local changes:", e);
    }
  }, [localChanges, storageKey]);

  // Check if has changes
  const hasLocalChanges = useMemo(() => {
    return localChanges.added.length > 0 || 
           Object.keys(localChanges.updated).length > 0 || 
           localChanges.deleted.length > 0;
  }, [localChanges]);

  // Clear all local changes
  const clearLocalChanges = () => {
    setLocalChanges({ added: [], updated: {}, deleted: [] });
    localStorage.removeItem(storageKey);
  };

  return { localChanges, setLocalChanges, hasLocalChanges, clearLocalChanges };
}

/**
 * Hook áp dụng local changes vào API data
 */
export function useApplyLocalChanges(items, localChanges) {
  return useMemo(() => {
    let result = [...items];
    
    // Remove deleted items
    result = result.filter(item => !localChanges.deleted.includes(item.id));
    
    // Apply updates
    result = result.map(item => {
      if (localChanges.updated[item.id]) {
        return { ...item, ...localChanges.updated[item.id] };
      }
      return item;
    });
    
    // Add new items (prepend to top)
    result = [...localChanges.added, ...result];
    
    return result;
  }, [items, localChanges]);
}

/**
 * Hook quản lý pagination
 */
export function usePagination(items, currentPage, pageSize) {
  const totalPages = Math.ceil(items.length / pageSize);
  const page = Math.min(currentPage, totalPages || 1);
  
  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return items.slice(start, end);
  }, [items, page, pageSize]);

  return { pageItems, totalPages, page, totalFiltered: items.length };
}

/**
 * Hook quản lý CRUD operations (Create, Read, Update, Delete) cho local changes
 * Sử dụng cùng với useLocalChanges để tạo ra các handler functions
 */
export function useCrudHelpers(setLocalChanges, clearLocalChanges, fetchData, resourceName = "item") {
  // Create (local only)
  const handleCreate = (data) => {
    const tempId = -(Date.now());
    const newItem = { ...data, id: tempId };
    
    setLocalChanges(prev => ({
      ...prev,
      added: [newItem, ...prev.added],
    }));
    
    return newItem;
  };

  // Update (local only)
  const handleUpdate = (id, data) => {
    setLocalChanges(prev => ({
      ...prev,
      updated: {
        ...prev.updated,
        [id]: data,
      },
    }));
    
    return data;
  };

  // Delete (local only)
  const handleDelete = (id) => {
    if (!confirm(`Are you sure you want to delete this ${resourceName}?`)) return;
    
    if (id < 0) {
      // Remove from added items
      setLocalChanges(prev => ({
        ...prev,
        added: prev.added.filter(item => item.id !== id),
      }));
    } else {
      // Mark as deleted
      setLocalChanges(prev => ({
        ...prev,
        deleted: [...prev.deleted, id],
      }));
    }
    
    return { id };
  };

  // Sync: Clear local changes and refetch from API
  const handleSync = async () => {
    if (!confirm("This will discard all local changes and sync with API. Continue?")) return;
    
    clearLocalChanges();
    await fetchData();
    alert("Synced with API successfully!");
  };

  // Toggle sort helper
  const createToggleSort = (setParams) => {
    return (field) => {
      setParams((prev) => {
        if (prev.sortBy === field) {
          // asc → desc → default (no sort)
          if (prev.sortOrder === "asc") {
            return { ...prev, sortOrder: "desc" };
          } else if (prev.sortOrder === "desc") {
            return { ...prev, sortBy: "", sortOrder: "asc" };
          }
        }
        return { ...prev, sortBy: field, sortOrder: "asc" };
      });
    };
  };

  return {
    handleCreate,
    handleUpdate,
    handleDelete,
    handleSync,
    createToggleSort,
  };
}
