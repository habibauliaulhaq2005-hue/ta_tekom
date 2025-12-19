import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Beranda from './pages/Beranda';
import Login from './pages/Login';
import Daftar from './pages/Daftar';
import DetailTA from './pages/DetailTA';
import EditProfil from './pages/EditProfil';
import AjukanTA from './pages/AjukanTA';
import RiwayatPengajuan from './pages/RiwayatPengajuan';
import AdminOverview from './pages/admin/Overview';
import AdminPengajuan from './pages/admin/Pengajuan';
import AdminProject from './pages/admin/Project';
import AdminPengguna from './pages/admin/Pengguna';

// Protected Route untuk user yang sudah login
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  return <>{children}</>;
}

// Protected Route khusus admin
function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-800"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  if (user.role !== 'admin') {
    return <Navigate to="/" />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Halaman publik */}
          <Route path="/" element={<Beranda />} />
          <Route path="/login" element={<Login />} />
          <Route path="/daftar" element={<Daftar />} />
          <Route path="/detail/:id" element={<DetailTA />} />
          
          {/* Halaman user (butuh login) */}
          <Route 
            path="/profil" 
            element={
              <ProtectedRoute>
                <EditProfil />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/ajukan-ta" 
            element={
              <ProtectedRoute>
                <AjukanTA />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/riwayat-pengajuan" 
            element={
              <ProtectedRoute>
                <RiwayatPengajuan />
              </ProtectedRoute>
            } 
          />
          
          {/* Halaman admin */}
          <Route 
            path="/admin" 
            element={
              <AdminRoute>
                <AdminOverview />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/pengajuan" 
            element={
              <AdminRoute>
                <AdminPengajuan />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/project" 
            element={
              <AdminRoute>
                <AdminProject />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/pengguna" 
            element={
              <AdminRoute>
                <AdminPengguna />
              </AdminRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}