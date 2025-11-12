import { useState, useEffect, useCallback } from "react";

/**
 * @param {string} storageKey - localStorage key for pending changes
 */
export default function useLocalData(storageKey) {
  const [localChanges, setLocalChanges] = useState(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : { created: [], updated: {}, deleted: [] };
    } catch {
      return { created: [], updated: {}, deleted: [] };
    }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(localChanges));
  }, [localChanges, storageKey]);

  const addCreated = useCallback((item) => {
    setLocalChanges((prev) => ({
      ...prev,
      created: [...prev.created, { ...item, tempId: `temp_${Date.now()}_${Math.random()}` }],
    }));
  }, []);

  const addUpdated = useCallback((id, item) => {
    setLocalChanges((prev) => ({
      ...prev,
      updated: { ...prev.updated, [id]: item },
    }));
  }, []);

  const addDeleted = useCallback((id) => {
    setLocalChanges((prev) => {
      // If it was created locally, just remove it from created list
      const wasLocal = prev.created.find((item) => item.tempId === id);
      if (wasLocal) {
        return {
          ...prev,
          created: prev.created.filter((item) => item.tempId !== id),
        };
      }
      
      // Remove from updated if exists
      const newUpdated = { ...prev.updated };
      delete newUpdated[id];
      
      return {
        ...prev,
        updated: newUpdated,
        deleted: [...prev.deleted, id],
      };
    });
  }, []);

  const clearChanges = useCallback(() => {
    setLocalChanges({ created: [], updated: {}, deleted: [] });
  }, []);

  const hasChanges = localChanges.created.length > 0 || 
                     Object.keys(localChanges.updated).length > 0 || 
                     localChanges.deleted.length > 0;

  return {
    localChanges,
    hasChanges,
    addCreated,
    addUpdated,
    addDeleted,
    clearChanges,
  };
}
