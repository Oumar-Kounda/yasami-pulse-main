/**
 * Client API pour YASAMI PULSE
 * Communique avec le backend Node.js/Express
 */

const API_BASE_URL = 'http://localhost:3001/api';

/**
 * Fonction générique pour les requêtes API
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Erreur serveur' }));
    throw new Error(error.error || 'Erreur serveur');
  }

  return response.json();
}

/**
 * API Authentification
 */
export const authApi = {
  register: (data: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    phone?: string;
  }) => apiRequest<{ message: string; token: string; user: any }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  login: (data: { email: string; password: string }) =>
    apiRequest<{ message: string; token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  me: () => apiRequest<{ user: any }>('/auth/me'),
};

/**
 * API Attendance
 */
export const attendanceApi = {
  getToday: (companyId: string, date?: string) =>
    apiRequest<{ records: any[] }>(`/attendance/today/${companyId}?date=${date || ''}`),

  getStats: (companyId: string, date?: string) =>
    apiRequest<{ stats: any }>(`/attendance/stats/${companyId}?date=${date || ''}`),

  checkIn: (data: {
    employee_id: string;
    zone_id: string;
    latitude?: number;
    longitude?: number;
    qr_code?: string;
  }) =>
    apiRequest<{ message: string; id: string }>('/attendance/checkin', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  checkOut: (id: string) =>
    apiRequest<{ message: string }>(`/attendance/checkout/${id}`, {
      method: 'PUT',
    }),

  getZones: (companyId: string) =>
    apiRequest<{ zones: any[] }>(`/attendance/zones/${companyId}`),
};

/**
 * API Employees
 */
export const employeesApi = {
  getAll: (companyId: string) =>
    apiRequest<{ employees: any[] }>(`/employees/${companyId}`),

  create: (data: any) =>
    apiRequest<{ message: string; id: string }>('/employees', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    apiRequest<{ message: string }>(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    apiRequest<{ message: string }>(`/employees/${id}`, {
      method: 'DELETE',
    }),
};

/**
 * API Companies
 */
export const companiesApi = {
  getAll: () => apiRequest<{ companies: any[] }>('/companies'),
  getById: (id: string) => apiRequest<{ company: any }>(`/companies/${id}`),
  create: (data: any) =>
    apiRequest<{ message: string; id: string }>('/companies', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest<{ message: string }>(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

export default apiRequest;
