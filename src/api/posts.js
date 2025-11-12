import api from "./axios";

// ============ Search ============
/**
 * Search posts by query
 * @param {string} query - Search query
 * @param {Object} params - Additional query parameters
 * @param {number} params.limit - Limit number of posts
 * @param {number} params.skip - Skip posts
 * @returns {Promise} - Posts data
 */
export const searchPosts = (query, params = {}) => {
  return api.get("/posts/search", {
    params: { q: query, ...params },
  });
};

// ============ GET Posts ============
/**
 * Get all posts with optional sorting
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of posts
 * @param {number} params.skip - Skip posts
 * @param {string} params.sortBy - Field to sort by (e.g., 'title', 'reactions')
 * @param {string} params.order - Sort order ('asc' or 'desc')
 * @returns {Promise} - Posts data
 */
export const getPosts = (params = {}) => {
  return api.get("/posts", { params });
};

/**
 * Get single post by ID
 * @param {number} id - Post ID
 * @returns {Promise} - Post data
 */
export const getPostById = (id) => {
  return api.get(`/posts/${id}`);
};

// ============ GET Posts by User ============
/**
 * Get posts by user ID
 * @param {number} userId - User ID
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of posts
 * @param {number} params.skip - Skip posts
 * @returns {Promise} - Posts data
 */
export const getPostsByUser = (userId, params = {}) => {
  return api.get(`/posts/user/${userId}`, { params });
};

// ============ ADD Post ============
/**
 * Add a new post
 * Note: This is a simulated operation, the post will not be actually added to the database
 * @param {Object} postData - Post data
 * @param {string} postData.title - Post title (required)
 * @param {string} postData.body - Post body
 * @param {number} postData.userId - User ID (required)
 * @param {string[]} postData.tags - Array of tags
 * @returns {Promise} - Created post data (with id)
 */
export const addPost = (postData) => {
  return api.post("/posts/add", postData);
};

// ============ UPDATE Post ============
/**
 * Update a post
 * Note: This is a simulated operation, the post will not be actually updated in the database
 * @param {number} id - Post ID
 * @param {Object} postData - Post data to update
 * @returns {Promise} - Updated post data
 */
export const updatePost = (id, postData) => {
  return api.put(`/posts/${id}`, postData);
};

/**
 * Partially update a post
 * Note: This is a simulated operation, the post will not be actually updated in the database
 * @param {number} id - Post ID
 * @param {Object} postData - Post data to update
 * @returns {Promise} - Updated post data
 */
export const patchPost = (id, postData) => {
  return api.patch(`/posts/${id}`, postData);
};

// ============ DELETE Post ============
/**
 * Delete a post
 * Note: This is a simulated operation, the post will not be actually deleted from the database
 * @param {number} id - Post ID
 * @returns {Promise} - Deleted post data with isDeleted: true
 */
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};

// ============ GET Posts by Tag ============
/**
 * Get posts by tag
 * @param {string} tag - Tag name
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of posts
 * @param {number} params.skip - Skip posts
 * @returns {Promise} - Posts data
 */
export const getPostsByTag = (tag, params = {}) => {
  return api.get(`/posts/tag/${tag}`, { params });
};

// ============ GET Tag List ============
/**
 * Get all available tags
 * @returns {Promise} - Array of tag objects with slug and name
 */
export const getTagList = () => {
  return api.get("/posts/tags");
};

// ============ Helper Functions ============
/**
 * Get posts with advanced filtering and sorting
 * @param {Object} options - Filter and sort options
 * @param {string} options.search - Search query
 * @param {number} options.userId - User ID filter
 * @param {string} options.tag - Tag filter
 * @param {string} options.sortBy - Field to sort by
 * @param {string} options.order - Sort order ('asc' or 'desc')
 * @param {number} options.limit - Limit number of posts
 * @param {number} options.skip - Skip posts
 * @returns {Promise} - Posts data
 */
export const getPostsAdvanced = async (options = {}) => {
  const { search, userId, tag, sortBy, order, limit = 30, skip = 0 } = options;

  // If searching, use search endpoint
  if (search) {
    return searchPosts(search, { limit, skip, sortBy, order });
  }

  // If filtering by tag, use tag endpoint
  if (tag) {
    return getPostsByTag(tag, { limit, skip, sortBy, order });
  }

  // If filtering by user, use user endpoint
  if (userId) {
    return getPostsByUser(userId, { limit, skip, sortBy, order });
  }

  // Otherwise, use general posts endpoint
  return getPosts({ limit, skip, sortBy, order });
};
