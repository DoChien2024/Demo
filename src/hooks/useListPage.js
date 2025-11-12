import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import useUrlParams from "./useUrlParams";
import useDebounce from "./useDebounce";
import useLocalData from "./useLocalData";

/**
 * Universal hook for list pages with URL params, local changes, and sync
 * @param {Object} config
 * @param {string} config.resource - API resource name (e.g., 'posts', 'products')
 * @param {string} config.endpoint - API endpoint for fetching list
 * @param {Function} config.toItems - Function to extract items from API response
 * @param {Object} config.defaultParams - Default URL params
 * @param {Function} config.filterFn - Optional function to filter items based on params
 * @param {Function} config.sortFn - Optional function to sort items based on params
 */
export default function useListPage({
  resource,
  endpoint,
  toItems = (data) => data?.items || [],
  defaultParams = {},
  filterFn = null,
  sortFn = null,
}) {
  const [params, setParams] = useUrlParams({
    page: 1,
    pageSize: 10,
    search: "",
    sortBy: "",
    sortOrder: "asc",
    ...defaultParams,
  });

  const [apiItems, setApiItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(params.search, 300);

  // Local data management
  const storageKey = `${resource}.localChanges`;
  const localData = useLocalData(storageKey);

  // Fetch from API
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const url = typeof endpoint === "function" ? endpoint(params) : endpoint;
      
      // Fetch all items in one request
      const apiParams = { limit: 1000, skip: 0 };
      if (debouncedSearch) apiParams.q = debouncedSearch;
      
      const { data } = await api.get(url, { params: apiParams });
      const items = toItems(data);
      
      // Validate items is an array
      if (!Array.isArray(items)) {
        console.warn(`toItems() returned non-array:`, items);
        setApiItems([]);
        setTotal(0);
      } else {
        setApiItems(items);
        setTotal(data?.total ?? items.length);
      }
    } catch (e) {
      console.error("fetchData error:", e);
      setError(e?.message || "Failed to load data");
      setApiItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, debouncedSearch, toItems]);

  // Auto-fetch on mount and when search changes
  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  // Merge API items with local changes
  const mergedItems = useMemo(() => {
    let items = [...apiItems];

    // Apply updates
    items = items.map((item) => {
      const updated = localData.localChanges.updated[item.id];
      return updated ? { ...item, ...updated } : item;
    });

    // Filter out deleted items
    items = items.filter((item) => !localData.localChanges.deleted.includes(item.id));

    // Add created items
    items = [...localData.localChanges.created, ...items];

    return items;
  }, [apiItems, localData.localChanges]);

  // Apply filters
  const filteredItems = useMemo(() => {
    if (!filterFn) return mergedItems;
    return filterFn(mergedItems, params);
  }, [mergedItems, params, filterFn]);

  // Apply sorting
  const sortedItems = useMemo(() => {
    if (!params.sortBy) return filteredItems;
    
    if (sortFn) {
      return sortFn(filteredItems, params);
    }

    // Default sort
    const sorted = [...filteredItems];
    sorted.sort((a, b) => {
      const aVal = a[params.sortBy];
      const bVal = b[params.sortBy];
      const order = params.sortOrder === "desc" ? -1 : 1;
      
      if (aVal < bVal) return -1 * order;
      if (aVal > bVal) return 1 * order;
      return 0;
    });
    return sorted;
  }, [filteredItems, params, sortFn]);

  // Pagination
  const totalFiltered = sortedItems.length;
  const totalPages = Math.ceil(totalFiltered / params.pageSize);
  const page = Math.min(params.page, totalPages || 1);
  
  const pageItems = useMemo(() => {
    const start = (page - 1) * params.pageSize;
    const end = start + params.pageSize;
    return sortedItems.slice(start, end);
  }, [sortedItems, page, params.pageSize]);

  // Actions
  const handleCreate = useCallback((item) => {
    localData.addCreated(item);
  }, [localData]);

  const handleUpdate = useCallback((id, item) => {
    localData.addUpdated(id, item);
  }, [localData]);

  const handleDelete = useCallback((id) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    if (typeof id === "string" && id.startsWith("temp-")) {
      const newCreated = localData.localChanges.created.filter(
        (item) => item.tempId !== id
      );
      localData.setLocalChanges({
        ...localData.localChanges,
        created: newCreated,
      });
    } else {
      // For existing items, mark as deleted
      localData.addDeleted(id);
    }
  }, [localData]);

  const handleSync = useCallback(async () => {
    if (!confirm("Sync all changes with the server? This will clear local changes.")) return;
    
    setLoading(true);
    try {
      await fetchData();
      localData.clearChanges();
      alert("Synced successfully!");
    } catch (e) {
      alert("Sync failed: " + (e?.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  }, [fetchData, localData]);

  const toggleSort = useCallback((field) => {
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
  }, [setParams]);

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
    handleSync,
    toggleSort,
    
    // Local changes
    hasChanges: localData.hasChanges,
    localChanges: localData.localChanges,
  };
}
