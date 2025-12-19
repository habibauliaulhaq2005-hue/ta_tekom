import { FileText } from 'lucide-react';
import logo from 'figma:asset/dff36efd96896b10368dfca32a02b6213e21542d.png';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="TEKOM TA Logo" className="h-10" />
            <div>
              <h2 className="text-green-800">TEKOM TA</h2>
              <p className="text-xs text-gray-500">Repositori Tugas Akhir</p>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-600">
              © 2025 TEKOM TA - Teknik Komputer
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Sistem Informasi Repositori Tugas Akhir
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}