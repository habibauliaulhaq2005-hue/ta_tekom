import { Link } from 'react-router-dom';
import { Calendar, User, FolderOpen, Download } from 'lucide-react';

interface KartuTAProps {
  id: string;
  judul: string;
  penulis: string;
  tahun: number;
  kategori: string;
  downloads: number;
  abstrak: string;
}

export default function KartuTA({ id, judul, penulis, tahun, kategori, downloads, abstrak }: KartuTAProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-gray-900 line-clamp-2 flex-1">
          {judul}
        </h3>
        <span className="px-3 py-1 bg-green-50 text-green-800 text-xs rounded-full whitespace-nowrap">
          {kategori}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {abstrak}
      </p>

      <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500">
        <div className="flex items-center gap-1.5">
          <User className="w-4 h-4" />
          <span>{penulis}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          <span>{tahun}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Download className="w-4 h-4" />
          <span>{downloads}x</span>
        </div>
      </div>

      <Link
        to={`/detail/${id}`}
        className="inline-flex items-center gap-2 text-green-800 hover:text-green-900 transition-colors"
      >
        <FolderOpen className="w-4 h-4" />
        <span>Lihat Detail</span>
      </Link>
    </div>
  );
}