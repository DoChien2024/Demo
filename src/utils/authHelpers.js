import phoneCodes from "../assets/phoneCodes";

/* ==================== AUTH MODE ==================== */

/**
 * @returns {'api' | 'local'} - Auth mode
 */
export function getAuthMode() {
  return localStorage.getItem("authMode") || "local";
}

/**
 * @param {object} userData - Optional user data from props
 * @returns {boolean}
 */
export function hasLocalAuth(userData = null) {
  if (userData) return true;
  const loggedUser = localStorage.getItem("loggedUser");
  return !!JSON.parse(loggedUser || "null");
}

/**
 * @returns {boolean} - check accessToken trong lcS -> true
 */
export function hasApiAuth() {
  return !!getAccessToken();
}

/**
 * @param {object} userData - Optional user data from props
 * @returns {boolean}
 */
export function isAuthenticated(userData = null) {
  const mode = getAuthMode();
  return mode === "api" ? hasApiAuth() : hasLocalAuth(userData);
}

/**
 * @returns {boolean} - check if in API mode with valid token
 */
export function isApiModeWithToken() {
  return getAuthMode() === "api" && hasApiAuth();
}

/* ==================== USER MANAGEMENT ==================== */

/**
 * Get logged user from localStorage
 * @returns {object|null} - User object or null
 */
export function getLoggedUser() {
  try {
    const data = localStorage.getItem("loggedUser");
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error parsing logged user:", error);
    return null;
  }
}

/**
 * Get API user from localStorage
 * @returns {object|null} - API user object or null
 */
export function getApiUser() {
  try {
    const data = localStorage.getItem("apiUser");
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Error parsing API user:", error);
    return null;
  }
}

/**
 * Get current user (based on auth mode)
 * @returns {object|null} - Current user object or null
 */
export function getCurrentUser() {
  const mode = getAuthMode();
  return mode === "api" ? getApiUser() : getLoggedUser();
}

/**
 * Get access token from localStorage
 * @returns {string|null} - Access token or null
 */
export function getAccessToken() {
  return localStorage.getItem("accessToken");
}

/**
 * Save logged user to localStorage
 */
export function saveLoggedUser(user) {
  try {
    localStorage.setItem("loggedUser", JSON.stringify(user));
  } catch (error) {
    console.error("Error saving logged user:", error);
  }
}

/**
 * Get all users from localStorage
 */
export function getAllUsers() {
  try {
    const data = localStorage.getItem("users");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error parsing users:", error);
    return [];
  }
}

/**
 * Check if user exists by email
 */
export function findUserByEmail(email) {
  const users = getAllUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

/**
 * Register new user
 */
export function registerUser(userData) {
  try {
    const users = getAllUsers();
    
    if (findUserByEmail(userData.email)) {
      return false;
    }
    
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));
    saveLoggedUser(userData);
    
    return true;
  } catch (error) {
    console.error("Error registering user:", error);
    return false;
  }
}

/**
 * Logout user and clear all auth data
 */
export function logout() {
  localStorage.removeItem("loggedUser");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("apiUser");
  localStorage.removeItem("authMode");
  window.dispatchEvent(new Event("auth-changed"));
}

/**
 * Set auth mode
 * @param {'api' | 'local'} mode - Auth mode
 */
export function setAuthMode(mode) {
  localStorage.setItem("authMode", mode);
}

/* ==================== PHONE HELPERS ==================== */

export const DEFAULT_PHONE = {
  code: phoneCodes[0]?.code || "+84",
  number: "",
};

/**
 * Normalize phone data to consistent format
 */
export function normalizePhones(rawPhones) {
  if (!rawPhones) return [DEFAULT_PHONE];
  
  const phones = Array.isArray(rawPhones) ? rawPhones : [rawPhones];
  
  if (phones.length === 0) return [DEFAULT_PHONE];

  return phones.map((phone) => {
    if (phone && typeof phone === "object" && phone.code && phone.number) {
      return { code: phone.code, number: phone.number };
    }

    if (typeof phone === "string") {
      const trimmed = phone.trim();
      if (!trimmed) return DEFAULT_PHONE;

      const [first, ...rest] = trimmed.split(/\s+/);
      if (/^\+\d+$/.test(first)) {
        return { code: first, number: rest.join(" ") };
      }
      return { code: DEFAULT_PHONE.code, number: trimmed };
    }

    return DEFAULT_PHONE;
  });
}

/**
 * Convert phone objects to string format for storage
 */
export function formatPhonesForStorage(phones = []) {
  return phones
    .map(({ code = "", number = "" }) => {
      const phoneCode = code.trim();
      const phoneNumber = String(number).trim();
      
      if (!phoneNumber) return phoneCode;
      
      const cleanNumber = phoneNumber
        .replace(phoneCode, "")
        .replace(phoneCode.replace(/^\+/, ""), "")
        .trim();
      
      return `${phoneCode} ${cleanNumber}`.trim();
    })
    .filter(Boolean);
}
