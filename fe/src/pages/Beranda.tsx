import { useState, useMemo, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import KartuTA from '../components/KartuTA';
import { taAPI } from '../services/api';

interface TugasAkhir {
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

export default function Beranda() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKategori, setSelectedKategori] = useState<string>('');
  const [selectedTahun, setSelectedTahun] = useState<string>('');
  const [tugasAkhirList, setTugasAkhirList] = useState<TugasAkhir[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch all published TA
      const taResponse = await taAPI.getAll();
      if (taResponse.success) {
        setTugasAkhirList(taResponse.data.tugasAkhir);
      }

      // Fetch categories
      const catResponse = await taAPI.getCategories();
      if (catResponse.success) {
        setCategories(catResponse.data.categories);
      }
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Ambil daftar tahun unik
  const tahunList = useMemo(() => {
    const tahuns = tugasAkhirList.map(ta => ta.tahun);
    return Array.from(new Set(tahuns)).sort((a, b) => b - a);
  }, [tugasAkhirList]);

  // Filter TA berdasarkan pencarian dan filter
  const filteredTA = useMemo(() => {
    return tugasAkhirList.filter(ta => {
      const matchSearch = 
        ta.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ta.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (ta.kategori && ta.kategori.toLowerCase().includes(searchQuery.toLowerCase())) ||
        ta.abstrak.toLowerCase().includes(searchQuery.toLowerCase());

      const matchKategori = !selectedKategori || ta.kategori === selectedKategori;
      const matchTahun = !selectedTahun || ta.tahun === parseInt(selectedTahun);

      return matchSearch && matchKategori && matchTahun;
    });
  }, [searchQuery, selectedKategori, selectedTahun, tugasAkhirList]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-800 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-white mb-3">Repository Tugas Akhir</h1>
            <p className="text-green-50 max-w-2xl mx-auto">
              Temukan dan eksplorasi berbagai Tugas Akhir mahasiswa Teknik Komputer. 
              Akses ribuan penelitian dan karya ilmiah dalam satu platform.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari berdasarkan judul, penulis, atau kategori..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-0 shadow-lg text-gray-900 placeholder:text-gray-400 bg-white"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-gray-700">
              <Filter className="w-5 h-5" />
              <span>Filter:</span>
            </div>

            <select
              value={selectedKategori}
              onChange={(e) => setSelectedKategori(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 bg-white"
            >
              <option value="">Semua Kategori</option>
              {categories.map(kat => (
                <option key={kat} value={kat}>{kat}</option>
              ))}
            </select>

            <select
              value={selectedTahun}
              onChange={(e) => setSelectedTahun(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-800 bg-white"
            >
              <option value="">Semua Tahun</option>
              {tahunList.map(tahun => (
                <option key={tahun} value={tahun}>{tahun}</option>
              ))}
            </select>

            {(searchQuery || selectedKategori || selectedTahun) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedKategori('');
                  setSelectedTahun('');
                }}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Results Info */}
        <div className="mb-6">
          <p className="text-gray-600">
            Menampilkan <span className="font-semibold text-gray-900">{filteredTA.length}</span> dari{' '}
            <span className="font-semibold text-gray-900">{tugasAkhirList.length}</span> Tugas Akhir
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800 mx-auto mb-4"></div>
              <p className="text-gray-600">Memuat data...</p>
            </div>
          </div>
        ) : filteredTA.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTA.map((ta) => (
              <KartuTA
                key={ta.id}
                id={ta.id.toString()}
                judul={ta.judul}
                penulis={ta.nama}
                tahun={ta.tahun}
                kategori={ta.kategori || 'Umum'}
                downloads={ta.downloads}
                abstrak={ta.abstrak}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Tidak ada hasil ditemukan
            </h3>
            <p className="text-gray-600 mb-4">
              Coba ubah kata kunci pencarian atau filter Anda
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedKategori('');
                setSelectedTahun('');
              }}
              className="px-6 py-2 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}