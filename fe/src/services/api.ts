// API Configuration and Helper Functions
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to handle API responses
async function handleResponse(response: Response) {
  const data = await response.json();
  
  // Handle unauthorized (token expired or invalid)
  if (response.status === 401) {
    localStorage.removeItem('tekomta_user');
    localStorage.removeItem('tekomta_token');
    window.location.href = '/login';
    throw new Error('Session expired. Please login again.');
  }
  
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  
  return data;
}

// Helper function to get auth headers
function getAuthHeaders() {
  const token = localStorage.getItem('tekomta_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
}

// Auth API
export const authAPI = {
  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return handleResponse(response);
  },

  async register(nama: string, email: string, password: string, nim?: string) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, email, password, nim })
    });
    return handleResponse(response);
  },

  async getMe() {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// User API
export const userAPI = {
  async getProfile() {
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async updateProfile(data: any) {
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },

  async updatePassword(currentPassword: string, newPassword: string) {
    const response = await fetch(`${API_BASE_URL}/users/password`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ currentPassword, newPassword })
    });
    return handleResponse(response);
  },

  async updateAvatar(avatar: string) {
    const response = await fetch(`${API_BASE_URL}/users/avatar`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ avatar })
    });
    return handleResponse(response);
  }
};

// Pengajuan API
export const pengajuanAPI = {
  async create(formData: FormData) {
    const token = localStorage.getItem('tekomta_token');
    const response = await fetch(`${API_BASE_URL}/pengajuan`, {
      method: 'POST',
      headers: {
        ...(token && { 'Authorization': `Bearer ${token}` })
      },
      body: formData
    });
    return handleResponse(response);
  },

  async getAll() {
    const response = await fetch(`${API_BASE_URL}/pengajuan`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async getById(id: string) {
    const response = await fetch(`${API_BASE_URL}/pengajuan/${id}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async update(id: string, data: any) {
    const response = await fetch(`${API_BASE_URL}/pengajuan/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },

  async delete(id: string) {
    const response = await fetch(`${API_BASE_URL}/pengajuan/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Admin API
export const adminAPI = {
  async getPendingPengajuan() {
    const response = await fetch(`${API_BASE_URL}/admin/pengajuan`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async approvePengajuan(id: string) {
    const response = await fetch(`${API_BASE_URL}/admin/pengajuan/${id}/approve`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async rejectPengajuan(id: string, alasan_penolakan: string) {
    const response = await fetch(`${API_BASE_URL}/admin/pengajuan/${id}/reject`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ alasan_penolakan })
    });
    return handleResponse(response);
  },

  async getUsers() {
    const response = await fetch(`${API_BASE_URL}/admin/users`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async deleteUser(id: string) {
    const response = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async getStatistics() {
    const response = await fetch(`${API_BASE_URL}/admin/statistics`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  },

  async deleteTA(id: string) {
    const response = await fetch(`${API_BASE_URL}/admin/ta/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// TA API
export const taAPI = {
  async getAll(params?: { search?: string; kategori?: string; tahun?: string }) {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.kategori) queryParams.append('kategori', params.kategori);
    if (params?.tahun) queryParams.append('tahun', params.tahun);
    
    const url = `${API_BASE_URL}/ta${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await fetch(url);
    return handleResponse(response);
  },

  async getById(id: string) {
    const response = await fetch(`${API_BASE_URL}/ta/${id}`);
    return handleResponse(response);
  },

  async incrementDownload(id: string) {
    const response = await fetch(`${API_BASE_URL}/ta/${id}/download`, {
      method: 'POST'
    });
    return handleResponse(response);
  },

  async getCategories() {
    const response = await fetch(`${API_BASE_URL}/ta/categories`);
    return handleResponse(response);
  }
};

export default {
  authAPI,
  userAPI,
  pengajuanAPI,
  adminAPI,
  taAPI
};
