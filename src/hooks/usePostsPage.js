import { useCallback, useState } from "react";
import { getPostsAdvanced } from "../api/posts";
import { getUsersLimited } from "../api/users";
import useUrlParams, { useDebouncedUrlParam } from "./useUrlParams";
import { useLocalChanges, useApplyLocalChanges, usePagination, useCrudHelpers } from "./useListHelpers";

export default function usePostsPage() {
  const [params, setParams] = useUrlParams({
    page: 1,
    pageSize: 10,
    search: "",
    userId: "",
    sortBy: "",
    sortOrder: "asc",
  });

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchInput, setSearchInput] = useDebouncedUrlParam(params.search, setParams, 'search');
  const { localChanges, setLocalChanges, hasLocalChanges, clearLocalChanges } = useLocalChanges("posts_local_changes");

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      const { data } = await getUsersLimited({ limit: 100 });
      setUsers(data?.users || []);
      return data?.users || [];
    } catch (err) {
      console.error("Failed to load users:", err);
      return [];
    }
  }, []);

  // Fetch posts from API
  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const apiParams = { limit: 1000, skip: 0, sortBy: params.sortBy || undefined, order: params.sortOrder || 'asc' };
      
      let response;
      if (params.search) {
        response = await getPostsAdvanced({ search: params.search, ...apiParams });
      } else if (params.userId) {
        response = await getPostsAdvanced({ userId: Number(params.userId), ...apiParams });
      } else {
        response = await getPostsAdvanced(apiParams);
      }

      const items = response.data?.posts || [];
      setPosts(items);
      setTotal(response.data?.total ?? items.length);
    } catch (e) {
      console.error("fetchPosts error:", e);
      setError(e?.message || "Failed to load posts");
      setPosts([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [params.search, params.userId, params.sortBy, params.sortOrder]);

  const modifiedPosts = useApplyLocalChanges(posts, localChanges);
  const { pageItems, totalPages, page, totalFiltered } = usePagination(modifiedPosts, params.page, params.pageSize);

  // CRUD operations
  const { handleCreate, handleUpdate, handleDelete, handleSync, createToggleSort } = useCrudHelpers(
    setLocalChanges,
    clearLocalChanges,
    fetchPosts,
    "post"
  );

  const toggleSort = createToggleSort(setParams);

  return {
    // Data
    items: pageItems,
    users,
    total,
    totalFiltered,
    loading,
    error,
    
    // Params
    params,
    setParams,
    
    // Search
    searchInput,
    setSearchInput,
    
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
    refresh: fetchPosts,
    fetchUsers,
  };
}
