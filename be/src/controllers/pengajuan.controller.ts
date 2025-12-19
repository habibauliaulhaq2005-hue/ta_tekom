import { Response } from 'express';
import db from '../config/database';
import { AuthRequest, CreatePengajuanRequest } from '../types';
import fs from 'fs';
import path from 'path';

export const createPengajuan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const { nama, nim, judul, tahun, kategori, abstrak, dosen }: CreatePengajuanRequest = req.body;

    // Validation
    if (!nama || !nim || !judul || !tahun || !kategori || !abstrak) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'PDF file is required'
      });
    }

    // Insert pengajuan
    const [result]: any = await db.query(
      'INSERT INTO pengajuan_ta (judul, abstrak, nama, dosen, tahun, kategori, file_path, owner_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [judul, abstrak, nama, dosen || '', tahun, kategori, req.file.filename, req.user.id, 'pending']
    );

    res.status(201).json({
      success: true,
      message: 'Pengajuan TA berhasil diajukan',
      data: {
        id: result.insertId,
        judul,
        status: 'pending'
      }
    });
  } catch (error: any) {
    console.error('Create pengajuan error:', error);
    
    // Delete uploaded file if error occurs
    if (req.file) {
      const filePath = path.join(process.env.UPLOAD_DIR || 'uploads', req.file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create pengajuan',
      error: error.message
    });
  }
};

export const getUserPengajuan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const [pengajuanList]: any = await db.query(
      'SELECT * FROM pengajuan_ta WHERE owner_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({
      success: true,
      data: { pengajuan: pengajuanList }
    });
  } catch (error: any) {
    console.error('Get user pengajuan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get pengajuan',
      error: error.message
    });
  }
};

export const getPengajuanById = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const { id } = req.params;

    const [pengajuanList]: any = await db.query(
      'SELECT * FROM pengajuan_ta WHERE id = ? AND owner_id = ?',
      [id, req.user.id]
    );

    if (pengajuanList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pengajuan not found'
      });
    }

    res.json({
      success: true,
      data: { pengajuan: pengajuanList[0] }
    });
  } catch (error: any) {
    console.error('Get pengajuan by id error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get pengajuan',
      error: error.message
    });
  }
};

export const updatePengajuan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const { id } = req.params;
    const { judul, abstrak, kategori, tahun, dosen } = req.body;

    // Check if pengajuan exists and belongs to user
    const [pengajuanList]: any = await db.query(
      'SELECT * FROM pengajuan_ta WHERE id = ? AND owner_id = ?',
      [id, req.user.id]
    );

    if (pengajuanList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pengajuan not found'
      });
    }

    const pengajuan = pengajuanList[0];

    // Only allow editing if status is pending
    if (pengajuan.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Can only edit pending pengajuan'
      });
    }

    // Update pengajuan
    await db.query(
      'UPDATE pengajuan_ta SET judul = ?, abstrak = ?, kategori = ?, tahun = ?, dosen = ? WHERE id = ?',
      [judul || pengajuan.judul, abstrak || pengajuan.abstrak, kategori || pengajuan.kategori, tahun || pengajuan.tahun, dosen || pengajuan.dosen, id]
    );

    // Get updated pengajuan
    const [updated]: any = await db.query(
      'SELECT * FROM pengajuan_ta WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Pengajuan updated successfully',
      data: { pengajuan: updated[0] }
    });
  } catch (error: any) {
    console.error('Update pengajuan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update pengajuan',
      error: error.message
    });
  }
};

export const deletePengajuan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const { id } = req.params;

    // Check if pengajuan exists and belongs to user
    const [pengajuanList]: any = await db.query(
      'SELECT * FROM pengajuan_ta WHERE id = ? AND owner_id = ?',
      [id, req.user.id]
    );

    if (pengajuanList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pengajuan not found'
      });
    }

    const pengajuan = pengajuanList[0];

    // Only allow deleting if status is pending
    if (pengajuan.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Can only delete pending pengajuan'
      });
    }

    // Delete file if exists
    if (pengajuan.file_path) {
      const filePath = path.join(process.env.UPLOAD_DIR || 'uploads', pengajuan.file_path);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete pengajuan
    await db.query('DELETE FROM pengajuan_ta WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Pengajuan deleted successfully'
    });
  } catch (error: any) {
    console.error('Delete pengajuan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete pengajuan',
      error: error.message
    });
  }
};
