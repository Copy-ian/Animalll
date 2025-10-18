const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000';

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return await res.json();
}

export const AnimalsAPI = {
  async list() {
    return await request('/animals?_sort=id&_order=desc');
  },
  async create(animal) {
    return await request('/animals', { method: 'POST', body: JSON.stringify(animal) });
  },
  async update(id, patch) {
    return await request(`/animals/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
  },
  async remove(id) {
    return await request(`/animals/${id}`, { method: 'DELETE' });
  },
  async byPublisher(userId) {
    return await request(`/animals?publisher=${encodeURIComponent(userId)}`);
  }
};

export const UsersAPI = {
  async upsert(user) {
    // try get existing
    const found = await request(`/users?userId=${encodeURIComponent(user.userId)}`).catch(() => []);
    if (Array.isArray(found) && found.length > 0) {
      return await request(`/users/${found[0].id}`, { method: 'PATCH', body: JSON.stringify(user) });
    }
    return await request('/users', { method: 'POST', body: JSON.stringify(user) });
  }
};


