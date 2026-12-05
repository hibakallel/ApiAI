const API_BASE = '/api';

export function getToken() {
  return localStorage.getItem('token');
}

export function setAuth(authData) {
  localStorage.setItem('token', authData.token);
  localStorage.setItem('user', JSON.stringify({ email: authData.email, roles: authData.roles }));
}

export function getStoredUser() {
  const raw = localStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
}

export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

async function request(url, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const authApi = {
  login: (email, password) =>
    request('/Auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
};

export const carCategoriesApi = {
  getAll: () => request('/CarCategories'),
  getById: (id) => request(`/CarCategories/${id}`),
  create: (data) => request('/CarCategories', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/CarCategories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/CarCategories/${id}`, { method: 'DELETE' }),
};

export const carsApi = {
  getAll: () => request('/Cars'),
  getById: (id) => request(`/Cars/${id}`),
  create: (data) => request('/Cars', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/Cars/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/Cars/${id}`, { method: 'DELETE' }),
};

export const usersApi = {
  getAll: () => request('/Users'),
  create: (data) => request('/Users', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/Users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/Users/${id}`, { method: 'DELETE' }),
};
