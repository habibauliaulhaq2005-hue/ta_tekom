import { Response } from 'express';
import db from '../config/database';
import { AuthRequest } from '../types';

export const getAllPendingPengajuan = async (req: AuthRequest, res: Response) => {
  try {
    const [pengajuanList]: any = await db.query(
      `SELECT p.*, u.email as user_email 
       FROM pengajuan_ta p 
       LEFT JOIN users u ON p.owner_id = u.id 
       WHERE p.status = 'pending' 
       ORDER BY p.created_at DESC`
    );

    res.json({
      success: true,
      data: { pengajuan: pengajuanList }
    });
  } catch (error: any) {
    console.error('Get all pending pengajuan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get pending pengajuan',
      error: error.message
    });
  }
};

export const approvePengajuan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const { id } = req.params;

    // Check if pengajuan exists
    const [pengajuanList]: any = await db.query(
      'SELECT * FROM pengajuan_ta WHERE id = ?',
      [id]
    );

    if (pengajuanList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pengajuan not found'
      });
    }

    const pengajuan = pengajuanList[0];

    // Update status to accepted
    await db.query(
      'UPDATE pengajuan_ta SET status = ? WHERE id = ?',
      ['accepted', id]
    );

    // Move to published table
    await db.query(
      `INSERT INTO ta_published (judul, abstrak, nama, dosen, tahun, kategori, file_path, owner_id, published_by, downloads) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        pengajuan.judul,
        pengajuan.abstrak,
        pengajuan.nama,
        pengajuan.dosen || '',
        pengajuan.tahun,
        pengajuan.kategori || '',
        pengajuan.file_path,
        pengajuan.owner_id,
        req.user.id,
        0
      ]
    );

    res.json({
      success: true,
      message: 'Pengajuan approved successfully'
    });
  } catch (error: any) {
    console.error('Approve pengajuan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to approve pengajuan',
      error: error.message
    });
  }
};

export const rejectPengajuan = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { alasan_penolakan } = req.body;

    // Check if pengajuan exists
    const [pengajuanList]: any = await db.query(
      'SELECT * FROM pengajuan_ta WHERE id = ?',
      [id]
    );

    if (pengajuanList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Pengajuan not found'
      });
    }

    // Update status to rejected
    await db.query(
      'UPDATE pengajuan_ta SET status = ?, alasan_penolakan = ? WHERE id = ?',
      ['rejected', alasan_penolakan || 'Tidak memenuhi kriteria', id]
    );

    res.json({
      success: true,
      message: 'Pengajuan rejected successfully'
    });
  } catch (error: any) {
    console.error('Reject pengajuan error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to reject pengajuan',
      error: error.message
    });
  }
};

export const getAllUsers = async (req: AuthRequest, res: Response) => {
  try {
    const [users]: any = await db.query(
      'SELECT id, username, nama, nim, prodi, angkatan, email, role, created_at FROM users WHERE role = ? ORDER BY created_at DESC',
      ['user']
    );

    res.json({
      success: true,
      data: { users }
    });
  } catch (error: any) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get users',
      error: error.message
    });
  }
};

export const getStatistics = async (req: AuthRequest, res: Response) => {
  try {
    // Get total users
    const [userCount]: any = await db.query(
      'SELECT COUNT(*) as total FROM users WHERE role = ?',
      ['user']
    );

    // Get total published TA
    const [publishedCount]: any = await db.query(
      'SELECT COUNT(*) as total FROM ta_published'
    );

    // Get pending pengajuan
    const [pendingCount]: any = await db.query(
      'SELECT COUNT(*) as total FROM pengajuan_ta WHERE status = ?',
      ['pending']
    );

    // Get total downloads
    const [downloadCount]: any = await db.query(
      'SELECT SUM(downloads) as total FROM ta_published'
    );

    res.json({
      success: true,
      data: {
        statistics: {
          totalUsers: userCount[0].total,
          totalPublished: publishedCount[0].total,
          totalPending: pendingCount[0].total,
          totalDownloads: downloadCount[0].total || 0
        }
      }
    });
  } catch (error: any) {
    console.error('Get statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get statistics',
      error: error.message
    });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const [userList]: any = await db.query(
      'SELECT * FROM users WHERE id = ?',
      [id]
    );

    if (userList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent deleting admin users
    if (userList[0].role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Cannot delete admin users'
      });
    }

    // Delete user
    await db.query('DELETE FROM users WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error: any) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete user',
      error: error.message
    });
  }
};

export const deletePublishedTA = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check if TA exists
    const [taList]: any = await db.query(
      'SELECT * FROM ta_published WHERE id = ?',
      [id]
    );

    if (taList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Published TA not found'
      });
    }

    // Delete published TA
    await db.query('DELETE FROM ta_published WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Published TA deleted successfully'
    });
  } catch (error: any) {
    console.error('Delete published TA error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete published TA',
      error: error.message
    });
  }
};
