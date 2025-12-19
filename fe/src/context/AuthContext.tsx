import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { authAPI } from '../services/api';

interface User {
  id: string;
  nama: string;
  email: string;
  role: 'user' | 'admin';
  fotoProfil?: string;
  nim?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (nama: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user dari localStorage saat pertama kali
  useEffect(() => {
    const savedUser = localStorage.getItem('tekomta_user');
    const savedToken = localStorage.getItem('tekomta_token');
    
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await authAPI.login(email, password);
      
      if (response.success && response.data) {
        const { user: userData, token } = response.data;
        
        // Convert backend user format to frontend format
        const formattedUser: User = {
          id: userData.id.toString(),
          nama: userData.nama,
          email: userData.email,
          role: userData.role,
          fotoProfil: userData.avatar || '',
          nim: userData.nim
        };
        
        setUser(formattedUser);
        localStorage.setItem('tekomta_user', JSON.stringify(formattedUser));
        localStorage.setItem('tekomta_token', token);
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (nama: string, email: string, password: string): Promise<boolean> => {
    try {
      const response = await authAPI.register(nama, email, password);
      
      if (response.success) {
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Register error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tekomta_user');
    localStorage.removeItem('tekomta_token');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('tekomta_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
