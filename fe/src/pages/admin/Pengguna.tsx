import { useState, useEffect } from 'react';
import { Mail, Calendar, Trash2 } from 'lucide-react';
import SidebarAdmin from '../../components/SidebarAdmin';
import { adminAPI } from '../../services/api';

interface User {
  id: number;
  nama: string;
  email: string;
  nim?: string;
  prodi?: string;
  angkatan?: number;
  role: string;
  created_at: string;
}

export default function AdminPengguna() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'admin' | 'user'>('all');
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await adminAPI.getUsers();
      if (response.success) {
        setUsers(response.data.users);
      }
    } catch (err) {
      console.error('Failed to fetch users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, nama: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus pengguna "${nama}"?`)) {
      return;
    }

    setDeleting(id);
    try {
      const response = await adminAPI.deleteUser(id.toString());
      if (response.success) {
        setUsers(users.filter(u => u.id !== id));
        alert('Pengguna berhasil dihapus');
      }
    } catch (err: any) {
      console.error('Failed to delete user:', err);
      alert(err.message || 'Gagal menghapus pengguna');
    } finally {
      setDeleting(null);
    }
  };

  const filteredUsers = users.filter(user => {
    if (filter === 'all') return true;
    return user.role === filter;
  });

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <SidebarAdmin />
        <main className="flex-1 p-8">
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800 mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat data...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarAdmin />

      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Manajemen Pengguna</h1>
            <p className="text-gray-600">
              Kelola pengguna dan hak akses sistem
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Pengguna</p>
                <h3 className="text-3xl font-bold text-gray-900">{users.length}</h3>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">User</p>
                <h3 className="text-3xl font-bold text-gray-900">
                  {users.filter(u => u.role === 'user').length}
                </h3>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Admin</p>
                <h3 className="text-3xl font-bold text-gray-900">
                  {users.filter(u => u.role === 'admin').length}
                </h3>
              </div>
            </div>
          </div>

          {/* Filter */}
          <div className="mb-6 flex gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'all'
                  ? 'bg-green-800 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Semua ({users.length})
            </button>
            <button
              onClick={() => setFilter('user')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'user'
                  ? 'bg-green-800 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              User ({users.filter(u => u.role === 'user').length})
            </button>
            <button
              onClick={() => setFilter('admin')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'admin'
                  ? 'bg-green-800 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Admin ({users.filter(u => u.role === 'admin').length})
            </button>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Nama</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">NIM</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Prodi</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Role</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Terdaftar</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-900">{user.nama}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Mail className="w-4 h-4" />
                          <span className="text-sm">{user.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {user.nim || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {user.prodi || '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 text-xs rounded-full ${
                            user.role === 'admin'
                              ? 'bg-purple-50 text-purple-700'
                              : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          {user.role === 'admin' ? 'Admin' : 'User'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">
                            {new Date(user.created_at).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {user.role !== 'admin' && (
                          <button
                            onClick={() => handleDelete(user.id, user.nama)}
                            disabled={deleting === user.id}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                            title="Hapus Pengguna"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <div className="p-12 text-center text-gray-500">
                Tidak ada pengguna ditemukan
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}