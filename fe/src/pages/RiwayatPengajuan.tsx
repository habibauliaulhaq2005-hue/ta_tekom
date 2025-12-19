import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  FileText, 
  Calendar, 
  Edit2, 
  Trash2,
  ArrowLeft,
  AlertCircle,
  Save,
  X
} from 'lucide-react';
import { pengajuanAPI } from '../services/api';

interface Pengajuan {
  id: number;
  judul: string;
  abstrak: string;
  nama: string;
  nim?: string;
  dosen?: string;
  tahun: number;
  kategori?: string;
  status: string;
  alasan_penolakan?: string;
  created_at: string;
}

export default function RiwayatPengajuan() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [pengajuanList, setPengajuanList] = useState<Pengajuan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedPengajuan, setSelectedPengajuan] = useState<Pengajuan | null>(null);
  const [editForm, setEditForm] = useState({
    judul: '',
    kategori: '',
    tahun: '',
    abstrak: '',
  });

  useEffect(() => {
    if (user && user.role === 'user') {
      fetchPengajuan();
    }
  }, [user]);

  const fetchPengajuan = async () => {
    try {
      setLoading(true);
      const response = await pengajuanAPI.getAll();
      if (response.success) {
        setPengajuanList(response.data.pengajuan);
      }
    } catch (err) {
      console.error('Failed to fetch pengajuan:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'user') {
    navigate('/');
    return null;
  }

  const handleEdit = (pengajuan: Pengajuan) => {
    setSelectedPengajuan(pengajuan);
    setEditForm({
      judul: pengajuan.judul,
      kategori: pengajuan.kategori || '',
      tahun: pengajuan.tahun.toString(),
      abstrak: pengajuan.abstrak,
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedPengajuan) return;

    try {
      const response = await pengajuanAPI.update(selectedPengajuan.id.toString(), {
        judul: editForm.judul,
        kategori: editForm.kategori,
        tahun: parseInt(editForm.tahun),
        abstrak: editForm.abstrak,
      });

      if (response.success) {
        // Refresh list
        fetchPengajuan();
        setShowEditModal(false);
        setSelectedPengajuan(null);
        alert('Pengajuan berhasil diperbarui!');
      }
    } catch (err: any) {
      alert(err.message || 'Gagal memperbarui pengajuan');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pengajuan ini?')) {
      try {
        const response = await pengajuanAPI.delete(id.toString());
        if (response.success) {
          // Refresh list
          fetchPengajuan();
          alert('Pengajuan berhasil dihapus!');
        }
      } catch (err: any) {
        alert(err.message || 'Gagal menghapus pengajuan');
      }
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'accepted':
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-800 text-sm rounded-full">
            <CheckCircle className="w-4 h-4" />
            Disetujui
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-50 text-red-700 text-sm rounded-full">
            <XCircle className="w-4 h-4" />
            Ditolak
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-orange-50 text-orange-700 text-sm rounded-full">
            <Clock className="w-4 h-4" />
            Menunggu
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800 mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat riwayat pengajuan...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <h1 className="text-gray-900 mb-2">Riwayat Pengajuan</h1>
          <p className="text-gray-600">
            Kelola dan pantau status pengajuan tugas akhir Anda
          </p>
        </div>

        {/* Pengajuan List */}
        {pengajuanList.length > 0 ? (
          <div className="space-y-4">
            {pengajuanList.map((pengajuan) => (
              <div
                key={pengajuan.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 flex-1">
                        {pengajuan.judul}
                      </h3>
                      {getStatusBadge(pengajuan.status)}
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-4 h-4" />
                        <span>{pengajuan.kategori || 'Umum'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{pengajuan.tahun}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>
                          {new Date(pengajuan.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-700 line-clamp-2 mb-3">
                      {pengajuan.abstrak}
                    </p>

                    {/* Rejection Reason */}
                    {pengajuan.status === 'rejected' && pengajuan.alasan_penolakan && (
                      <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-red-900 mb-1">
                              Alasan Penolakan:
                            </p>
                            <p className="text-sm text-red-800">
                              {pengajuan.alasan_penolakan}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                {pengajuan.status === 'pending' && (
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleEdit(pengajuan)}
                      className="flex items-center gap-2 px-4 py-2 text-green-800 border border-green-800 rounded-lg hover:bg-green-50 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(pengajuan.id)}
                      className="flex items-center gap-2 px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      Hapus
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Belum Ada Pengajuan
            </h3>
            <p className="text-gray-600 mb-6">
              Anda belum memiliki riwayat pengajuan tugas akhir
            </p>
            <Link
              to="/ajukan-ta"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
            >
              Ajukan Tugas Akhir
            </Link>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {showEditModal && selectedPengajuan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Edit Pengajuan</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Judul Tugas Akhir
                </label>
                <input
                  type="text"
                  value={editForm.judul}
                  onChange={(e) => setEditForm({ ...editForm, judul: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kategori
                  </label>
                  <input
                    type="text"
                    value={editForm.kategori}
                    onChange={(e) => setEditForm({ ...editForm, kategori: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tahun
                  </label>
                  <input
                    type="number"
                    value={editForm.tahun}
                    onChange={(e) => setEditForm({ ...editForm, tahun: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Abstrak
                </label>
                <textarea
                  value={editForm.abstrak}
                  onChange={(e) => setEditForm({ ...editForm, abstrak: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
              >
                <Save className="w-5 h-5" />
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}