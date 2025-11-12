import api from "./axios";

// ============ GET All Users ============
/**
 * Get all users with optional pagination
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of users
 * @param {number} params.skip - Skip users
 * @param {string} params.select - Select specific fields (comma-separated)
 * @returns {Promise} - Users data
 */
export const getUsers = (params = {}) => {
  return api.get("/users", { params });
};

// ============ GET Single User ============
/**
 * Get single user by ID
 * @param {number} id - User ID
 * @returns {Promise} - User data
 */
export const getUserById = (id) => {
  return api.get(`/users/${id}`);
};

/**
 * Get users with limited fields (for dropdowns, etc.)
 * @param {Object} params - Query parameters
 * @returns {Promise} - Users data with limited fields
 */
export const getUsersLimited = (params = {}) => {
  return getUsers({
    ...params,
    select: "id,firstName,lastName,username",
  });
};
