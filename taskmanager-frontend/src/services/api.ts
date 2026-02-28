import { API_ENDPOINTS, getAuthHeader, fetchWithCors } from '../config/api';

export interface ApiResponse<T> {
  status: number;
  data: T;
  message?: string;
}

export interface LoginResponse {
  token: string;
  id: number;
  name: string;
  email: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  createdAt?: string;
  updatedAt?: string;
}

// Callback for handling unauthorized errors
let unauthorizedCallback: (() => void) | null = null;

export const setUnauthorizedCallback = (callback: () => void) => {
  unauthorizedCallback = callback;
};

async function apiCall<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    const authHeader = getAuthHeader();
    const baseHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    // Merge all headers
    const allHeaders = {
      ...baseHeaders,
      ...(typeof options.headers === 'object' ? options.headers : {}),
      ...authHeader,
    } as Record<string, string>;

    console.log('[apiCall] Request to:', url);
    console.log('[apiCall] Headers being sent:', {
      'Content-Type': allHeaders['Content-Type'],
      'Authorization': allHeaders['Authorization'] ? `${allHeaders['Authorization'].substring(0, 30)}...` : 'NONE',
    });

    const response = await fetchWithCors(url, {
      ...options,
      headers: allHeaders,
    });

    // Handle 401 Unauthorized
    if (response.status === 401) {
      console.error('[apiCall] 401 Unauthorized received');
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');

      if (unauthorizedCallback) {
        unauthorizedCallback();
      }
      window.location.href = '/';
      throw new Error('Unauthorized - please login again');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('[apiCall] Error response:', response.status, errorData);
      throw new Error(errorData.message || `Error: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('[apiCall] Success response:', data);
    return data;
  } catch (error) {
    console.error('[apiCall] Exception:', error);
    throw error;
  }
}

// Auth endpoints
export const authAPI = {
  register: async (name: string, email: string, password: string): Promise<LoginResponse> => {
    console.log('[authAPI] Calling /auth/register');
    const response = await apiCall<LoginResponse>(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    console.log('[authAPI] /auth/register response:', response);
    return response;
  },

  login: async (email: string, password: string): Promise<LoginResponse> => {
    console.log('[authAPI] Calling /auth/login');
    const response = await apiCall<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    console.log('[authAPI] /auth/login response:', response);
    return response;
  },
};

// Task endpoints
export const taskAPI = {
  getTasks: async (): Promise<Task[]> => {
    console.log('[taskAPI] Fetching tasks...');
    const response = await apiCall<Task[]>(API_ENDPOINTS.TASKS.LIST);
    console.log('[taskAPI] Tasks fetched:', response);
    return response;
  },

  createTask: async (title: string, description: string, status: string): Promise<Task> => {
    console.log('[taskAPI] Creating task with token in header');
    const token = localStorage.getItem('token');
    console.log('[taskAPI] Token being used:', token ? `${token.substring(0, 20)}...` : 'NULL/UNDEFINED');
    const response = await apiCall<Task>(API_ENDPOINTS.TASKS.CREATE, {
      method: 'POST',
      body: JSON.stringify({ title, description, status }),
    });
    console.log('[taskAPI] Task created:', response);
    return response;
  },

  updateTask: async (id: number, updates: Partial<Task>): Promise<Task> => {
    console.log('[taskAPI] Updating task', id);
    const response = await apiCall<Task>(API_ENDPOINTS.TASKS.UPDATE(id), {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    console.log('[taskAPI] Task updated:', response);
    return response;
  },

  deleteTask: async (id: number): Promise<void> => {
    console.log('[taskAPI] Deleting task', id);
    await apiCall<void>(API_ENDPOINTS.TASKS.DELETE(id), {
      method: 'DELETE',
    });
    console.log('[taskAPI] Task deleted:', id);
  },
};
