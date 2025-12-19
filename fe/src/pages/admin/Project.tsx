import { useState, useEffect } from 'react';
import { Search, Download, Eye, Trash2 } from 'lucide-react';
import SidebarAdmin from '../../components/SidebarAdmin';
import { taAPI, adminAPI } from '../../services/api';

interface PublishedTA {
  id: number;
  judul: string;
  abstrak: string;
  nama: string;
  dosen?: string;
  tahun: number;
  kategori?: string;
  downloads: number;
  published_at: string;
}

export default function AdminProject() {
  const [projects, setProjects] = useState<PublishedTA[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKategori, setSelectedKategori] = useState('');
  const [categories, setCategories] = useState<string[]>([]);
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    fetchProjects();
    fetchCategories();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await taAPI.getAll();
      if (response.success) {
        setProjects(response.data.tugasAkhir);
      }
    } catch (err) {
      console.error('Failed to fetch projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await taAPI.getCategories();
      if (response.success) {
        setCategories(response.data.categories);
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus project ini?')) {
      return;
    }

    setDeleting(id);
    try {
      const response = await adminAPI.deleteTA(id.toString());
      if (response.success) {
        setProjects(projects.filter(p => p.id !== id));
        alert('Project berhasil dihapus');
      }
    } catch (err) {
      console.error('Failed to delete project:', err);
      alert('Gagal menghapus project');
    } finally {
      setDeleting(null);
    }
  };

  const handleView = (id: number) => {
    window.open(`/detail/${id}`, '_blank');
  };

  const filteredProjects = projects.filter(project => {
    const matchSearch = 
      project.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.kategori && project.kategori.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchKategori = !selectedKategori || project.kategori === selectedKategori;
    return matchSearch && matchKategori;
  });

  const totalDownloads = projects.reduce((sum, p) => sum + p.downloads, 0);
  const hasilPencarian = filteredProjects.length;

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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Kelola Project</h1>
            <p className="text-gray-600">
              Kelola semua tugas akhir yang telah disetujui
            </p>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari berdasarkan judul, penulis, atau kategori..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Project</p>
                <h3 className="text-3xl font-bold text-gray-900">{projects.length}</h3>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Download</p>
                <h3 className="text-3xl font-bold text-gray-900">{totalDownloads}</h3>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div>
                <p className="text-sm text-blue-600 mb-1">Hasil Pencarian</p>
                <h3 className="text-3xl font-bold text-gray-900">{hasilPencarian}</h3>
              </div>
            </div>
          </div>

          {/* Projects Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Judul</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Penulis</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Kategori</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tahun</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Download</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer max-w-md">
                          {project.judul}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-900">{project.nama}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 text-xs rounded-full bg-green-50 text-green-700">
                          {project.kategori || '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {project.tahun}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Download className="w-4 h-4" />
                          <span className="text-sm font-medium">{project.downloads}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleView(project.id)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Lihat Detail"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(project.id)}
                            disabled={deleting === project.id}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                            title="Hapus"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredProjects.length === 0 && (
              <div className="p-12 text-center text-gray-500">
                {searchQuery || selectedKategori
                  ? 'Tidak ada project yang sesuai dengan pencarian'
                  : 'Belum ada project yang dipublikasikan'}
              </div>
            )}
          </div>

          {/* Summary */}
          {filteredProjects.length > 0 && (
            <div className="mt-4 text-sm text-gray-600">
              Menampilkan {filteredProjects.length} dari {projects.length} project
            </div>
          )}
        </div>
      </main>
    </div>
  );
}