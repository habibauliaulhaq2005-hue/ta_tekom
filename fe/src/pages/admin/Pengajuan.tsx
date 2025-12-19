import { useState, useEffect } from 'react';
import { Calendar, User, FolderOpen, Eye, Check, X, FileText } from 'lucide-react';
import SidebarAdmin from '../../components/SidebarAdmin';
import { adminAPI } from '../../services/api';

interface Pengajuan {
  id: number;
  judul: string;
  abstrak: string;
  nama: string;
  nim?: string;
  dosen?: string;
  tahun: number;
  kategori?: string;
  file_path?: string;
  status: string;
  created_at: string;
  user_email?: string;
}

export default function AdminPengajuan() {
  const [pengajuanList, setPengajuanList] = useState<Pengajuan[]>([]);
  const [selectedTA, setSelectedTA] = useState<Pengajuan | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectingId, setRejectingId] = useState<number | null>(null);

  useEffect(() => {
    fetchPengajuan();
  }, []);

  const fetchPengajuan = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getPendingPengajuan();
      if (response.success) {
        setPengajuanList(response.data.pengajuan);
      }
    } catch (err: any) {
      setError(err.message || 'Gagal memuat data pengajuan');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    if (confirm('Apakah Anda yakin ingin menyetujui pengajuan ini?')) {
      try {
        const response = await adminAPI.approvePengajuan(id.toString());
        if (response.success) {
          alert('Pengajuan berhasil disetujui!');
          fetchPengajuan(); // Refresh list
        }
      } catch (err: any) {
        alert(err.message || 'Gagal menyetujui pengajuan');
      }
    }
  };

  const handleRejectClick = (id: number) => {
    setRejectingId(id);
    setRejectReason('');
    setShowRejectModal(true);
  };

  const handleRejectSubmit = async () => {
    if (!rejectingId) return;
    
    if (!rejectReason.trim()) {
      alert('Mohon masukkan alasan penolakan');
      return;
    }

    try {
      const response = await adminAPI.rejectPengajuan(rejectingId.toString(), rejectReason);
      if (response.success) {
        alert('Pengajuan berhasil ditolak!');
        setShowRejectModal(false);
        setRejectingId(null);
        setRejectReason('');
        fetchPengajuan(); // Refresh list
      }
    } catch (err: any) {
      alert(err.message || 'Gagal menolak pengajuan');
    }
  };

  const handleViewDetail = (ta: Pengajuan) => {
    setSelectedTA(ta);
    setShowDetailModal(true);
  };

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
            <h1 className="text-gray-900 mb-2">Pengajuan Tugas Akhir</h1>
            <p className="text-gray-600">
              Kelola dan review pengajuan tugas akhir dari mahasiswa
            </p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {error}
            </div>
          )}

          {/* Pengajuan List */}
          {pengajuanList.length > 0 ? (
            <div className="space-y-4">
              {pengajuanList.map((ta) => (
                <div
                  key={ta.id}
                  className="bg-white rounded-xl border border-gray-200 p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {ta.judul}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <User className="w-4 h-4" />
                          <div>
                            <p className="text-xs text-gray-500">Penulis</p>
                            <p className="text-sm">{ta.nama}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <div>
                            <p className="text-xs text-gray-500">Tahun</p>
                            <p className="text-sm">{ta.tahun}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <FolderOpen className="w-4 h-4" />
                          <div>
                            <p className="text-xs text-gray-500">Kategori</p>
                            <p className="text-sm">{ta.kategori || '-'}</p>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm line-clamp-2">
                        {ta.abstrak}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => handleViewDetail(ta)}
                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        Detail
                      </button>
                      <button
                        onClick={() => handleApprove(ta.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        Setujui
                      </button>
                      <button
                        onClick={() => handleRejectClick(ta.id)}
                        className="flex items-center gap-2 px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Tolak
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-gray-900 mb-2">Tidak ada pengajuan</h3>
              <p className="text-gray-600">
                Belum ada pengajuan tugas akhir yang perlu direview
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Tolak Pengajuan</h3>
            <div className="mb-4">
              <label className="block text-sm text-gray-700 mb-2">
                Alasan Penolakan
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="Masukkan alasan penolakan..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 resize-none"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRejectModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleRejectSubmit}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Tolak Pengajuan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedTA && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Detail Pengajuan</h2>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">Judul</label>
                <p className="text-gray-900 font-medium">{selectedTA.judul}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Penulis</label>
                  <p className="text-gray-900">{selectedTA.nama}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">NIM</label>
                  <p className="text-gray-900">{selectedTA.nim || '-'}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500">Tahun</label>
                  <p className="text-gray-900">{selectedTA.tahun}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Kategori</label>
                  <p className="text-gray-900">{selectedTA.kategori || '-'}</p>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500">Dosen Pembimbing</label>
                <p className="text-gray-900">{selectedTA.dosen || '-'}</p>
              </div>

              <div>
                <label className="text-sm text-gray-500">Abstrak</label>
                <p className="text-gray-900 whitespace-pre-line">{selectedTA.abstrak}</p>
              </div>

              {selectedTA.file_path && (
                <div>
                  <label className="text-sm text-gray-500">File PDF</label>
                  <p className="text-gray-900">{selectedTA.file_path}</p>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  handleApprove(selectedTA.id);
                }}
                className="flex-1 px-4 py-2 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
              >
                Setujui
              </button>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  handleRejectClick(selectedTA.id);
                }}
                className="flex-1 px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                Tolak
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}