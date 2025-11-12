import { useCallback, useState } from "react";
import { getProductsAdvanced } from "../api/products";
import useUrlParams, { useDebouncedUrlParam } from "./useUrlParams";
import { useLocalChanges, useApplyLocalChanges, usePagination, useCrudHelpers } from "./useListHelpers";

export default function useProductsPage() {
  const [params, setParams] = useUrlParams({
    page: 1,
    pageSize: 10,
    search: "",
    category: "",
    sortBy: "",
    sortOrder: "asc",
  });

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchInput, setSearchInput] = useDebouncedUrlParam(params.search, setParams, 'search');
  const { localChanges, setLocalChanges, hasLocalChanges, clearLocalChanges } = useLocalChanges("products_local_changes");

  // Fetch products from API
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const apiParams = { limit: 1000, skip: 0, sortBy: params.sortBy || undefined, order: params.sortOrder || 'asc' };
      
      let response;
      if (params.search) {
        response = await getProductsAdvanced({ search: params.search, ...apiParams });
      } else if (params.category) {
        response = await getProductsAdvanced({ category: params.category, ...apiParams });
      } else {
        response = await getProductsAdvanced(apiParams);
      }

      const items = response.data?.products || [];
      setProducts(items);
      setTotal(response.data?.total ?? items.length);
    } catch (e) {
      console.error("fetchProducts error:", e);
      setError(e?.message || "Failed to load products");
      setProducts([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [params.search, params.category, params.sortBy, params.sortOrder]);

  const modifiedProducts = useApplyLocalChanges(products, localChanges);
  const { pageItems, totalPages, page, totalFiltered } = usePagination(modifiedProducts, params.page, params.pageSize);

  // CRUD operations
  const { handleCreate, handleUpdate, handleDelete, handleSync, createToggleSort } = useCrudHelpers(
    setLocalChanges,
    clearLocalChanges,
    fetchProducts,
    "product"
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
    refresh: fetchProducts,
  };
}
