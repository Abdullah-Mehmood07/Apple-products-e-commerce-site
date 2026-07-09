const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function getToken() {
  const auth = localStorage.getItem('noir-auth')
  if (!auth) return null
  try { return JSON.parse(auth).token } catch { return null }
}

async function request(method, path, body) {
  const token = getToken()
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || `Error ${res.status}`)
  return data
}

// ── Auth ────────────────────────────────────────────────────────
export const authAPI = {
  register: (name, email, password) =>
    request('POST', '/api/auth/register', { name, email, password }),
  login: (email, password) =>
    request('POST', '/api/auth/login', { email, password }),
  me: () => request('GET', '/api/auth/me'),
}

// ── Products ────────────────────────────────────────────────────
export const productsAPI = {
  getAll:  (params = {}) => {
    const q = new URLSearchParams(params).toString()
    return request('GET', `/api/products${q ? `?${q}` : ''}`)
  },
  getById: (id)       => request('GET',    `/api/products/${id}`),
  create:  (data)     => request('POST',   '/api/products', data),
  update:  (id, data) => request('PUT',    `/api/products/${id}`, data),
  remove:  (id)       => request('DELETE', `/api/products/${id}`),
}

// ── Cart ────────────────────────────────────────────────────────
export const cartAPI = {
  get:    ()                      => request('GET',    '/api/cart'),
  add:    (productId, variant)    => request('POST',   '/api/cart/add', { productId, variant }),
  update: (index, delta)          => request('PUT',    '/api/cart/update', { index, delta }),
  clear:  ()                      => request('DELETE', '/api/cart/clear'),
}

// ── Orders ─────────────────────────────────────────────────────
export const ordersAPI = {
  getAll:        ()             => request('GET',   '/api/orders'),
  getById:       (id)           => request('GET',   `/api/orders/${id}`),
  create:        (data)         => request('POST',  '/api/orders', data),
  updateStatus:  (id, status)   => request('PUT',   `/api/orders/${id}/status`, { status }),
}

// ── Wishlist ────────────────────────────────────────────────────
export const wishlistAPI = {
  get:    ()          => request('GET',    '/api/wishlist'),
  add:    (productId) => request('POST',   '/api/wishlist/add', { productId }),
  remove: (productId) => request('DELETE', `/api/wishlist/${productId}`),
}
