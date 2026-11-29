const API_BASE = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'tvoydom_token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY)
};

const requestJson = async (endpoint, options = {}) => {
  const token = tokenStorage.get();
  let response;
  try {
    response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    });
  } catch {
    throw new Error('Сервер недоступен. Запустите backend (npm run server) и повторите попытку.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    /* пустой ответ */
  }

  if (!response.ok) {
    if (response.status === 401 && token && !endpoint.startsWith('/auth/login')) {
      tokenStorage.clear();
      window.dispatchEvent(new Event('auth-expired'));
    }
    throw new Error(data?.message || data?.error || `Ошибка запроса (HTTP ${response.status})`);
  }
  return data;
};

const send = (method, endpoint, body) =>
  requestJson(endpoint, { method, body: body ? JSON.stringify(body) : undefined });

export const api = {
  getProperties: () => requestJson('/properties'),
  createProperty: (payload) => send('POST', '/properties', payload),
  updateProperty: (id, payload) => send('PUT', `/properties/${id}`, payload),
  updatePropertyStatus: (id, status) => send('PATCH', `/properties/${id}/status`, { status }),
  deleteProperty: (id) => send('DELETE', `/properties/${id}`),

  login: (email, password, role) => send('POST', '/auth/login', { email, password, role }),
  register: (userData) => send('POST', '/auth/register', userData),
  me: () => requestJson('/auth/me'),
  updateUserProfile: (id, fields) => send('PUT', `/users/${id}`, fields),

  getRequests: () => requestJson('/requests'),
  createRequest: (payload) => send('POST', '/requests', payload),
  updateRequestStatus: (id, status) => send('PATCH', `/requests/${id}/status`, { status }),

  submitCallback: (payload) => send('POST', '/callbacks', payload),

  uploadPhotos: async (fileList) => {
    const token = tokenStorage.get();
    const formData = new FormData();
    for (const file of fileList) {
      formData.append('photos', file);
    }
    const response = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: formData
    });
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Ошибка загрузки файлов');
    }
    return response.json();
  }
};
