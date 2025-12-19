import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ModalLoginProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ModalLogin({ isOpen, onClose }: ModalLoginProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-gray-900 mb-2">Login Diperlukan</h2>
          <p className="text-gray-600">
            Anda harus login terlebih dahulu untuk mengunduh file PDF Tugas Akhir.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/login"
            className="flex-1 px-4 py-3 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors text-center"
          >
            Login
          </Link>
          <Link
            to="/daftar"
            className="flex-1 px-4 py-3 border border-green-800 text-green-800 rounded-lg hover:bg-green-50 transition-colors text-center"
          >
            Daftar
          </Link>
        </div>
      </div>
    </div>
  );
}