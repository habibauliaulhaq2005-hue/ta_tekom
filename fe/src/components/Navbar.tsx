import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, LogOut, FileText, Clock } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/dff36efd96896b10368dfca32a02b6213e21542d.png';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo dan Nama */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="TEKOM TA Logo" className="h-10" />
            <div>
              <h1 className="text-green-800">TEKOM TA</h1>
              <p className="text-xs text-gray-500">Repository Tugas Akhir</p>
            </div>
          </Link>

          {/* Navigation Kanan */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                {user.role === 'user' && (
                  <Link
                    to="/ajukan-ta"
                    className="hidden sm:flex items-center gap-2 px-4 py-2 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Ajukan Tugas Akhir</span>
                  </Link>
                )}

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-3 hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors"
                  >
                    <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center">
                      {user.fotoProfil ? (
                        <img src={user.fotoProfil} alt={user.nama} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <User className="w-5 h-5 text-green-800" />
                      )}
                    </div>
                    <span className="hidden sm:block text-gray-700">{user.nama}</span>
                  </button>

                  {/* Dropdown Menu */}
                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                      {user.role === 'admin' ? (
                        <Link
                          to="/admin"
                          onClick={() => setShowDropdown(false)}
                          className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
                        >
                          <User className="w-4 h-4" />
                          <span>Dashboard Admin</span>
                        </Link>
                      ) : (
                        <>
                          <Link
                            to="/riwayat-pengajuan"
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
                          >
                            <Clock className="w-4 h-4" />
                            <span>Riwayat Pengajuan</span>
                          </Link>
                          <Link
                            to="/profil"
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-gray-700"
                          >
                            <User className="w-4 h-4" />
                            <span>Edit Profil</span>
                          </Link>
                        </>
                      )}
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-red-600 w-full"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-700 hover:text-green-800 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/daftar"
                  className="px-4 py-2 bg-green-800 text-white rounded-lg hover:bg-green-900 transition-colors"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}