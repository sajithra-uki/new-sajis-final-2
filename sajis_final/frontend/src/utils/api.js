const BASE = '/api';

const headers = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'x-auth-token': token } : {})
  };
};

async function req(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, { headers: headers(), ...opts });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  // Auth
  register: (b)       => req('/auth/register', { method: 'POST', body: JSON.stringify(b) }),
  login:    (b)       => req('/auth/login',    { method: 'POST', body: JSON.stringify(b) }),
  me:       ()        => req('/auth/me'),

  // Products
  getProducts: (p={}) => {
    const qs = new URLSearchParams(p).toString();
    return req(`/products${qs ? '?' + qs : ''}`);
  },
  getProduct:    (id)    => req(`/products/${id}`),
  createProduct: (b)     => req('/products',     { method: 'POST',   body: JSON.stringify(b) }),
  updateProduct: (id, b) => req(`/products/${id}`,{ method: 'PUT',   body: JSON.stringify(b) }),
  deleteProduct: (id)    => req(`/products/${id}`,{ method: 'DELETE' }),

  // Orders
  createOrder:       (b)        => req('/orders',              { method: 'POST', body: JSON.stringify(b) }),
  myOrders:          ()         => req('/orders/my-orders'),
  allOrders:         ()         => req('/orders'),
  updateOrderStatus: (id, status) => req(`/orders/${id}/status`,{ method: 'PUT', body: JSON.stringify({ status }) }),

  // Users
  getProfile:    ()  => req('/users/profile'),
  updateProfile: (b) => req('/users/profile', { method: 'PUT', body: JSON.stringify(b) }),
  allUsers:      ()  => req('/users'),

  // Admin
  adminStats: () => req('/admin/stats'),
};
