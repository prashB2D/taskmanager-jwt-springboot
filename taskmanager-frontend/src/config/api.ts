// Global API Base URL Configuration
export const BASE_URL = "http://localhost:8080";

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: `${BASE_URL}/api/v1/auth/register`,
    LOGIN: `${BASE_URL}/api/v1/auth/login`,
  },
  TASKS: {
    LIST: `${BASE_URL}/api/v1/tasks`,
    CREATE: `${BASE_URL}/api/v1/tasks`,
    UPDATE: (id: number) => `${BASE_URL}/api/v1/tasks/${id}`,
    DELETE: (id: number) => `${BASE_URL}/api/v1/tasks/${id}`,
  },
};

// Get Authorization Header
export const getAuthHeader = (): Record<string, string> => {
  const token = localStorage.getItem("token");
  console.log('[API] Token retrieved from localStorage:', token ? `${token.substring(0, 20)}...` : 'NULL/UNDEFINED');
  if (!token) {
    console.warn('[API] WARNING: No token found in localStorage!');
  }
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Global Fetch Helper with CORS
export const fetchWithCors = async (url: string, options: RequestInit = {}) => {
  return fetch(url, {
    ...options,
    mode: "cors",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
};
