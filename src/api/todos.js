import api from "./axios";

/**
 * Todos API
 * Documentation: https://dummyjson.com/docs/todos
 */

// ============ GET All Todos ============
/**
 * Get all todos with optional pagination and filtering
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of todos
 * @param {number} params.skip - Skip todos
 * @returns {Promise} - Todos data
 */
export const getTodos = (params = {}) => {
  return api.get("/todos", { params });
};

// ============ GET Single Todo ============
/**
 * Get single todo by ID
 * @param {number} id - Todo ID
 * @returns {Promise} - Todo data
 */
export const getTodoById = (id) => {
  return api.get(`/todos/${id}`);
};

// ============ GET Todos by User ============
/**
 * Get todos by user ID
 * @param {number} userId - User ID
 * @param {Object} params - Query parameters
 * @param {number} params.limit - Limit number of todos
 * @param {number} params.skip - Skip todos
 * @returns {Promise} - Todos data
 */
export const getTodosByUser = (userId, params = {}) => {
  return api.get(`/todos/user/${userId}`, { params });
};

// ============ ADD Todo ============
/**
 * Add a new todo
 * Note: This is a simulated operation, the todo will not be actually added to the database
 * @param {Object} todoData - Todo data
 * @param {string} todoData.todo - Todo text (required)
 * @param {boolean} todoData.completed - Completed status
 * @param {number} todoData.userId - User ID (required)
 * @returns {Promise} - Created todo data (with id)
 */
export const addTodo = (todoData) => {
  return api.post("/todos/add", todoData);
};

// ============ UPDATE Todo ============
/**
 * Update a todo
 * Note: This is a simulated operation, the todo will not be actually updated in the database
 * @param {number} id - Todo ID
 * @param {Object} todoData - Todo data to update
 * @returns {Promise} - Updated todo data
 */
export const updateTodo = (id, todoData) => {
  return api.put(`/todos/${id}`, todoData);
};

/**
 * Partially update a todo
 * Note: This is a simulated operation, the todo will not be actually updated in the database
 * @param {number} id - Todo ID
 * @param {Object} todoData - Todo data to update
 * @returns {Promise} - Updated todo data
 */
export const patchTodo = (id, todoData) => {
  return api.patch(`/todos/${id}`, todoData);
};

// ============ DELETE Todo ============
/**
 * Delete a todo
 * Note: This is a simulated operation, the todo will not be actually deleted from the database
 * @param {number} id - Todo ID
 * @returns {Promise} - Deleted todo data with isDeleted: true
 */
export const deleteTodo = (id) => {
  return api.delete(`/todos/${id}`);
};

// ============ Helper Functions ============
/**
 * Get todos with advanced filtering
 * @param {Object} options - Filter options
 * @param {number} options.userId - User ID filter
 * @param {boolean} options.completed - Completed status filter
 * @param {number} options.limit - Limit number of todos
 * @param {number} options.skip - Skip todos
 * @returns {Promise} - Todos data
 */
export const getTodosAdvanced = async (options = {}) => {
  const { userId, limit = 1000, skip = 0 } = options;

  // If filtering by user, use user endpoint
  if (userId) {
    return getTodosByUser(userId, { limit, skip });
  }

  // Otherwise, use general todos endpoint
  return getTodos({ limit, skip });
};
