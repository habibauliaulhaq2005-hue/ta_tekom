import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Download, Calendar, User, FolderOpen, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ModalLogin from '../components/ModalLogin';
import { useAuth } from '../context/AuthContext';
import { taAPI } from '../services/api';

interface TADetail {
  id: number;
  judul: string;
  abstrak: string;
  nama: string;
  dosen?: string;
  tahun: number;
  kategori?: string;
  downloads: number;
  published_at: string;
  file_path?: string;
}

export default function DetailTA() {
  const { id } = useParams();
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [ta, setTa] = useState<TADetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchTADetail();
    }
  }, [id]);

  const fetchTADetail = async () => {
    try {
      setLoading(true);
      const response = await taAPI.getById(id!);
      if (response.success) {
        setTa(response.data.tugasAkhir);
      } else {
        setError('Tugas Akhir tidak ditemukan');
      }
    } catch (err: any) {
      setError(err.message || 'Gagal memuat detail');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (!ta) return;

    setDownloading(true);
    try {
      // Increment download count
      await taAPI.incrementDownload(ta.id.toString());
      
      // Download file
      const fileUrl = `http://localhost:5000/uploads/${ta.file_path}`;
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = `${ta.judul}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Refresh data to get updated download count
      fetchTADetail();
    } catch (err: any) {
      alert(err.message || 'Gagal mengunduh file');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800 mx-auto mb-4"></div>
            <p className="text-gray-600">Memuat detail...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !ta) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-gray-900 mb-2">Tugas Akhir Tidak Ditemukan</h2>
            <p className="text-gray-600 mb-6">
              Maaf, tugas akhir yang Anda cari tidak tersedia.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>

          {/* Main Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-br from-green-800 to-green-700 text-white p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                  {ta.kategori || 'Umum'}
                </span>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-green-50">
                    <Download className="w-4 h-4" />
                    <span className="text-sm">{ta.downloads} unduhan</span>
                  </div>
                </div>
              </div>
              <h1 className="text-white mb-6">
                {ta.judul}
              </h1>
              
              <div className="flex flex-wrap gap-6 text-green-50">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <div>
                    <p className="text-xs opacity-80">Penulis</p>
                    <p>{ta.nama}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <div>
                    <p className="text-xs opacity-80">Tahun</p>
                    <p>{ta.tahun}</p>
                  </div>
                </div>
                {ta.dosen && (
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    <div>
                      <p className="text-xs opacity-80">Dosen Pembimbing</p>
                      <p>{ta.dosen}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <FolderOpen className="w-5 h-5 text-green-800" />
                  <h2 className="text-gray-900">Abstrak</h2>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {ta.abstrak}
                </p>
              </div>

              {/* Download Section */}
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="text-gray-900 mb-1">Unduh Dokumen PDF</h3>
                    <p className="text-sm text-gray-600">
                      {user 
                        ? 'Klik tombol di samping untuk mengunduh file PDF lengkap'
                        : 'Anda harus login terlebih dahulu untuk mengunduh file PDF'
                      }
                    </p>
                  </div>
                  <button
                    onClick={handleDownload}
                    disabled={downloading}
                    className="flex items-center gap-2 px-6 py-3 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <Download className="w-5 h-5" />
                    <span>{downloading ? 'Mengunduh...' : 'Unduh PDF'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Info Card */}
          {!user && (
            <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-green-900 mb-2">Belum punya akun?</h3>
              <p className="text-green-800 mb-4">
                Daftar sekarang untuk mengakses ribuan dokumen Tugas Akhir dan fitur lainnya.
              </p>
              <div className="flex gap-3">
                <Link
                  to="/daftar"
                  className="px-6 py-2 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
                >
                  Daftar Sekarang
                </Link>
                <Link
                  to="/login"
                  className="px-6 py-2 border border-green-800 text-green-800 rounded-lg hover:bg-green-50 transition-colors"
                >
                  Login
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />

      {/* Modal Login */}
      <ModalLogin isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </div>
  );
}