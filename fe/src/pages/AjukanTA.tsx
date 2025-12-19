import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Upload, CheckCircle, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { pengajuanAPI } from '../services/api';

// Kategori list - bisa juga diambil dari API
const kategoriList = [
  'Web Development',
  'Mobile Development',
  'Machine Learning',
  'Artificial Intelligence',
  'Network Security',
  'Internet of Things',
  'Blockchain',
  'Data Science',
  'Cloud Computing',
  'Game Development',
];

export default function AjukanTA() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [nama, setNama] = useState(user?.nama || '');
  const [nim, setNim] = useState(user?.nim || '');
  const [judul, setJudul] = useState('');
  const [tahun, setTahun] = useState(new Date().getFullYear().toString());
  const [kategori, setKategori] = useState('');
  const [abstrak, setAbstrak] = useState('');
  const [dosen, setDosen] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        setError('File harus berformat PDF');
        return;
      }
      if (selectedFile.size > 10 * 1024 * 1024) { // 10MB
        setError('Ukuran file maksimal 10MB');
        return;
      }
      setFile(selectedFile);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!file) {
      setError('Mohon upload file PDF Tugas Akhir');
      return;
    }

    if (!kategori) {
      setError('Mohon pilih kategori');
      return;
    }

    setLoading(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('nama', nama);
      formData.append('nim', nim);
      formData.append('judul', judul);
      formData.append('tahun', tahun);
      formData.append('kategori', kategori);
      formData.append('abstrak', abstrak);
      formData.append('dosen', dosen);
      formData.append('file', file);

      // Call API
      const response = await pengajuanAPI.create(formData);

      if (response.success) {
        setSuccess(true);
      } else {
        setError(response.message || 'Gagal mengajukan Tugas Akhir');
      }
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-800" />
              </div>
              <h2 className="text-gray-900 mb-2">Pengajuan Berhasil!</h2>
              <p className="text-gray-600 mb-6">
                Tugas Akhir Anda telah berhasil diajukan dan sedang menunggu persetujuan admin. 
                Anda akan menerima notifikasi setelah pengajuan diproses.
              </p>
              <Link
                to="/"
                className="inline-block px-6 py-3 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
              >
                Kembali ke Beranda
              </Link>
            </div>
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
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>

          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-gray-900 mb-2">Ajukan Tugas Akhir</h1>
            <p className="text-gray-600">
              Lengkapi formulir di bawah untuk mengajukan Tugas Akhir Anda
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nama */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nama" className="block text-sm text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    id="nama"
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Masukkan nama lengkap"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
                  />
                </div>

                {/* NIM */}
                <div>
                  <label htmlFor="nim" className="block text-sm text-gray-700 mb-2">
                    NIM
                  </label>
                  <input
                    id="nim"
                    type="text"
                    value={nim}
                    onChange={(e) => setNim(e.target.value)}
                    placeholder="Masukkan NIM"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Judul */}
              <div>
                <label htmlFor="judul" className="block text-sm text-gray-700 mb-2">
                  Judul Tugas Akhir
                </label>
                <input
                  id="judul"
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  placeholder="Masukkan judul tugas akhir"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
                />
              </div>

              {/* Tahun dan Kategori */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="tahun" className="block text-sm text-gray-700 mb-2">
                    Tahun
                  </label>
                  <input
                    id="tahun"
                    type="number"
                    value={tahun}
                    onChange={(e) => setTahun(e.target.value)}
                    placeholder="2024"
                    required
                    min="2000"
                    max="2100"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="kategori" className="block text-sm text-gray-700 mb-2">
                    Kategori
                  </label>
                  <select
                    id="kategori"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
                  >
                    <option value="">Pilih Kategori</option>
                    {kategoriList.map(kat => (
                      <option key={kat} value={kat}>{kat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Abstrak */}
              <div>
                <label htmlFor="abstrak" className="block text-sm text-gray-700 mb-2">
                  Abstrak
                </label>
                <textarea
                  id="abstrak"
                  value={abstrak}
                  onChange={(e) => setAbstrak(e.target.value)}
                  placeholder="Masukkan abstrak tugas akhir..."
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent resize-none"
                />
              </div>

              {/* Dosen Pembimbing */}
              <div>
                <label htmlFor="dosen" className="block text-sm text-gray-700 mb-2">
                  Dosen Pembimbing (Opsional)
                </label>
                <input
                  id="dosen"
                  type="text"
                  value={dosen}
                  onChange={(e) => setDosen(e.target.value)}
                  placeholder="Nama dosen pembimbing"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
                />
              </div>

              {/* Upload File */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Upload File PDF
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-800 transition-colors">
                  <input
                    id="file"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label htmlFor="file" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    {file ? (
                      <div className="space-y-2">
                        <p className="text-green-800">{file.name}</p>
                        <p className="text-sm text-gray-600">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <button
                          type="button"
                          onClick={() => setFile(null)}
                          className="text-sm text-red-600 hover:text-red-700"
                        >
                          Hapus file
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-gray-700">
                          Klik untuk upload atau drag and drop
                        </p>
                        <p className="text-sm text-gray-500">
                          PDF (maksimal 10MB)
                        </p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FileText className="w-5 h-5" />
                  <span>{loading ? 'Mengajukan...' : 'Ajukan Tugas Akhir'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <X className="w-5 h-5" />
                  <span>Batal</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}