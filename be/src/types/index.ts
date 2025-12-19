import { Request } from 'express';

export interface User {
  id: number;
  username: string;
  nama: string;
  nim?: string;
  prodi?: string;
  angkatan?: number;
  email: string;
  avatar?: string;
  role: 'admin' | 'user';
  created_at: Date;
}

export interface AuthRequest extends Request {
  user?: User;
}

export interface PengajuanTA {
  id: number;
  judul: string;
  abstrak: string;
  nama: string;
  dosen?: string;
  tahun: number;
  kategori?: string;
  file_path?: string;
  owner_id: number;
  status: 'pending' | 'accepted' | 'rejected';
  alasan_penolakan?: string;
  created_at: Date;
}

export interface TAPublished {
  id: number;
  judul: string;
  abstrak: string;
  nama: string;
  dosen: string;
  tahun: number;
  kategori?: string;
  file_path?: string;
  owner_id: number;
  published_by: number;
  published_at: Date;
  downloads?: number;
  delete_requested: boolean;
  delete_requested_at?: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nama: string;
  email: string;
  password: string;
  nim?: string;
}

export interface UpdateProfileRequest {
  nama?: string;
  email?: string;
  nim?: string;
  prodi?: string;
  angkatan?: number;
}

export interface UpdatePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface CreatePengajuanRequest {
  nama: string;
  nim: string;
  judul: string;
  tahun: number;
  kategori: string;
  abstrak: string;
  dosen?: string;
}
