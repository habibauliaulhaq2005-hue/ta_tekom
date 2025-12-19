export interface TugasAkhir {
  id: string;
  judul: string;
  penulis: string;
  tahun: number;
  kategori: string;
  abstrak: string;
  pdfUrl: string;
  downloads: number;
  status: 'approved' | 'pending' | 'rejected';
  userId: string;
  nim?: string;
  createdAt: string;
}

export const mockTugasAkhir: TugasAkhir[] = [
  {
    id: '1',
    judul: 'Sistem Informasi Akademik Berbasis Web dengan Framework Laravel',
    penulis: 'Ahmad Fauzi',
    tahun: 2024,
    kategori: 'Web Development',
    abstrak: 'Penelitian ini membahas tentang pengembangan sistem informasi akademik berbasis web menggunakan framework Laravel. Sistem ini dirancang untuk memudahkan pengelolaan data akademik seperti data mahasiswa, nilai, dan jadwal kuliah. Dengan menggunakan Laravel, sistem menjadi lebih terstruktur dan mudah untuk dikembangkan. Hasil penelitian menunjukkan bahwa sistem dapat berjalan dengan baik dan memenuhi kebutuhan pengguna.',
    pdfUrl: '/files/ta-001.pdf',
    downloads: 45,
    status: 'approved',
    userId: '2',
    nim: '12345001',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    judul: 'Implementasi Machine Learning untuk Prediksi Kelulusan Mahasiswa',
    penulis: 'Dewi Kusuma',
    tahun: 2024,
    kategori: 'Machine Learning',
    abstrak: 'Tugas akhir ini mengimplementasikan algoritma machine learning untuk memprediksi tingkat kelulusan mahasiswa berdasarkan data historis. Menggunakan algoritma Random Forest dan Neural Network, sistem dapat memprediksi dengan akurasi mencapai 87%. Data yang digunakan meliputi IPK, kehadiran, dan aktivitas akademik lainnya. Hasil penelitian menunjukkan bahwa machine learning dapat membantu institusi pendidikan dalam mengidentifikasi mahasiswa yang memerlukan perhatian khusus.',
    pdfUrl: '/files/ta-002.pdf',
    downloads: 67,
    status: 'approved',
    userId: '3',
    nim: '12345002',
    createdAt: '2024-02-20',
  },
  {
    id: '3',
    judul: 'Aplikasi Mobile E-Commerce dengan React Native',
    penulis: 'Reza Pratama',
    tahun: 2023,
    kategori: 'Mobile Development',
    abstrak: 'Pengembangan aplikasi mobile e-commerce menggunakan React Native memungkinkan pengembangan aplikasi cross-platform yang efisien. Aplikasi ini memiliki fitur katalog produk, keranjang belanja, pembayaran, dan pelacakan pesanan. Penelitian ini juga membahas optimasi performa aplikasi dan user experience. Hasil testing menunjukkan aplikasi berjalan lancar di platform Android dan iOS.',
    pdfUrl: '/files/ta-003.pdf',
    downloads: 89,
    status: 'approved',
    userId: '4',
    nim: '12345003',
    createdAt: '2023-11-10',
  },
  {
    id: '4',
    judul: 'Sistem Keamanan Jaringan dengan Implementasi Firewall dan IDS',
    penulis: 'Andi Wijaya',
    tahun: 2023,
    kategori: 'Network Security',
    abstrak: 'Keamanan jaringan merupakan aspek penting dalam infrastruktur teknologi informasi. Penelitian ini mengimplementasikan firewall dan Intrusion Detection System (IDS) untuk meningkatkan keamanan jaringan. Sistem yang dikembangkan dapat mendeteksi dan mencegah berbagai jenis serangan jaringan seperti DDoS, port scanning, dan malware. Pengujian menunjukkan sistem berhasil mendeteksi 95% serangan yang disimulasikan.',
    pdfUrl: '/files/ta-004.pdf',
    downloads: 56,
    status: 'approved',
    userId: '5',
    nim: '12345004',
    createdAt: '2023-12-05',
  },
  {
    id: '5',
    judul: 'Chatbot Customer Service Menggunakan Natural Language Processing',
    penulis: 'Linda Permata',
    tahun: 2024,
    kategori: 'Artificial Intelligence',
    abstrak: 'Chatbot dengan teknologi Natural Language Processing (NLP) dapat meningkatkan efisiensi layanan customer service. Penelitian ini mengembangkan chatbot yang dapat memahami dan merespon pertanyaan pelanggan secara otomatis. Menggunakan teknologi BERT dan transformer, chatbot dapat memberikan respon yang relevan dengan tingkat akurasi 82%. Sistem ini dapat menghemat waktu dan biaya operasional customer service.',
    pdfUrl: '/files/ta-005.pdf',
    downloads: 73,
    status: 'approved',
    userId: '6',
    nim: '12345005',
    createdAt: '2024-03-12',
  },
  {
    id: '6',
    judul: 'IoT untuk Smart Home Automation System',
    penulis: 'Eko Prasetyo',
    tahun: 2023,
    kategori: 'Internet of Things',
    abstrak: 'Sistem smart home automation menggunakan teknologi Internet of Things (IoT) untuk mengontrol perangkat rumah secara otomatis dan remote. Penelitian ini mengintegrasikan sensor, actuator, dan microcontroller ESP32 dengan aplikasi mobile. Sistem dapat mengontrol lampu, AC, dan keamanan rumah melalui smartphone. Implementasi berhasil meningkatkan efisiensi energi hingga 30% dan memberikan kenyamanan bagi penghuni.',
    pdfUrl: '/files/ta-006.pdf',
    downloads: 92,
    status: 'approved',
    userId: '7',
    nim: '12345006',
    createdAt: '2023-09-18',
  },
];

export const mockPengajuan: TugasAkhir[] = [
  {
    id: 'p1',
    judul: 'Blockchain untuk Supply Chain Management',
    penulis: 'Fitri Handayani',
    tahun: 2024,
    kategori: 'Blockchain',
    abstrak: 'Implementasi teknologi blockchain untuk meningkatkan transparansi dan efisiensi dalam supply chain management. Sistem menggunakan smart contract untuk automasi proses dan memastikan integritas data.',
    pdfUrl: '/files/pending-001.pdf',
    downloads: 0,
    status: 'pending',
    userId: '8',
    nim: '12345007',
    createdAt: '2024-11-28',
  },
  {
    id: 'p2',
    judul: 'Analisis Sentimen Media Sosial dengan Deep Learning',
    penulis: 'Hendra Gunawan',
    tahun: 2024,
    kategori: 'Data Science',
    abstrak: 'Penelitian ini menggunakan teknik deep learning untuk menganalisis sentimen pada data media sosial. Model yang dikembangkan dapat mengklasifikasikan sentimen positif, negatif, dan netral dengan akurasi tinggi.',
    pdfUrl: '/files/pending-002.pdf',
    downloads: 0,
    status: 'pending',
    userId: '9',
    nim: '12345008',
    createdAt: '2024-11-30',
  },
];

export const mockUsers = [
  {
    id: '2',
    nama: 'Budi Santoso',
    email: 'budi@student.tekom.ac.id',
    role: 'user',
    nim: '12345001',
    joinDate: '2024-01-10',
  },
  {
    id: '3',
    nama: 'Siti Rahayu',
    email: 'siti@student.tekom.ac.id',
    role: 'user',
    nim: '12345002',
    joinDate: '2024-01-12',
  },
  {
    id: '8',
    nama: 'Fitri Handayani',
    email: 'fitri@student.tekom.ac.id',
    role: 'user',
    nim: '12345007',
    joinDate: '2024-11-20',
  },
  {
    id: '9',
    nama: 'Hendra Gunawan',
    email: 'hendra@student.tekom.ac.id',
    role: 'user',
    nim: '12345008',
    joinDate: '2024-11-25',
  },
];

export const kategoriList = [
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
