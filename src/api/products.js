import api from "./axios";

/**
 * Products API
 * Documentation: https://dummyjson.com/docs/products
 */

// ============ GET Products (with sorting) ============
/**
 * Get all products with optional sorting
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of products
 * @param {number} params.skip - Skip products
 * @param {string} params.sortBy - Field to sort by (e.g., 'title', 'price')
 * @param {string} params.order - Sort order ('asc' or 'desc')
 * @returns {Promise} - Products data
 */
export const getProducts = (params = {}) => {
  return api.get("/products", { params });
};

/**
 * Get single product by ID
 * @param {number} id - Product ID
 * @returns {Promise} - Product data
 */
export const getProductById = (id) => {
  return api.get(`/products/${id}`);
};

// ============ GET Products by Category ============
/**
 * Get all product categories
 * @returns {Promise} - Array of categories
 */
export const getCategories = () => {
  return api.get("/products/categories");
};

/**
 * Get products by category
 * @param {string} category - Category name (slug)
 * @returns {Promise} - Products data
 */
export const getProductsByCategory = (category) => {
  return api.get(`/products/category/${category}`);
};

/**
 * Get products by category with pagination
 * @param {string} category - Category name (slug)
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of products
 * @param {number} params.skip - Skip products
 * @returns {Promise} - Products data
 */
export const getProductsByCategoryPaginated = (category, params = {}) => {
  return api.get(`/products/category/${category}`, { params });
};

// ============ SEARCH Products ============
/**
 * Search products by query
 * @param {string} query - Search query
 * @param {Object} params - Additional query parameters
 * @param {number} params.limit - Limit number of products
 * @param {number} params.skip - Skip products
 * @returns {Promise} - Products data
 */
export const searchProducts = (query, params = {}) => {
  return api.get("/products/search", {
    params: { q: query, ...params },
  });
};

// ============ ADD Product ============
/**
 * Add a new product
 * Note: This is a simulated operation, the product will not be actually added to the database
 * @param {Object} productData - Product data
 * @param {string} productData.title - Product title (required)
 * @param {string} productData.description - Product description
 * @param {number} productData.price - Product price
 * @param {string} productData.category - Product category
 * @param {string} productData.brand - Product brand
 * @param {number} productData.stock - Product stock
 * @returns {Promise} - Created product data (with id)
 */
export const addProduct = (productData) => {
  return api.post("/products/add", productData);
};

// ============ UPDATE Product ============
/**
 * Update a product
 * Note: This is a simulated operation, the product will not be actually updated in the database
 * @param {number} id - Product ID
 * @param {Object} productData - Product data to update
 * @returns {Promise} - Updated product data
 */
export const updateProduct = (id, productData) => {
  return api.put(`/products/${id}`, productData);
};

/**
 * Partially update a product
 * Note: This is a simulated operation, the product will not be actually updated in the database
 * @param {number} id - Product ID
 * @param {Object} productData - Product data to update
 * @returns {Promise} - Updated product data
 */
export const patchProduct = (id, productData) => {
  return api.patch(`/products/${id}`, productData);
};

// ============ DELETE Product ============
/**
 * Delete a product
 * Note: This is a simulated operation, the product will not be actually deleted from the database
 * @param {number} id - Product ID
 * @returns {Promise} - Deleted product data with isDeleted: true
 */
export const deleteProduct = (id) => {
  return api.delete(`/products/${id}`);
};

// ============ Helper Functions ============
/**
 * Get products with advanced filtering and sorting
 * @param {Object} options - Filter and sort options
 * @param {string} options.search - Search query
 * @param {string} options.category - Category filter
 * @param {string} options.sortBy - Field to sort by
 * @param {string} options.order - Sort order ('asc' or 'desc')
 * @param {number} options.limit - Limit number of products
 * @param {number} options.skip - Skip products
 * @returns {Promise} - Products data
 */
export const getProductsAdvanced = async (options = {}) => {
  const { search, category, sortBy, order, limit = 30, skip = 0 } = options;

  // If searching, use search endpoint
  if (search) {
    return searchProducts(search, { limit, skip, sortBy, order });
  }

  // If filtering by category, use category endpoint
  if (category) {
    return getProductsByCategoryPaginated(category, { limit, skip, sortBy, order });
  }

  // Otherwise, use general products endpoint
  return getProducts({ limit, skip, sortBy, order });
};
