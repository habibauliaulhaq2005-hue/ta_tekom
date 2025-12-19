import { Request, Response } from 'express';
import db from '../config/database';

export const getAllPublishedTA = async (req: Request, res: Response) => {
  try {
    const { search, kategori, tahun } = req.query;
    
    let query = 'SELECT * FROM ta_published WHERE 1=1';
    const params: any[] = [];

    if (search) {
      query += ' AND (judul LIKE ? OR nama LIKE ? OR abstrak LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (kategori) {
      query += ' AND kategori = ?';
      params.push(kategori);
    }

    if (tahun) {
      query += ' AND tahun = ?';
      params.push(tahun);
    }

    query += ' ORDER BY published_at DESC';

    const [taList]: any = await db.query(query, params);

    res.json({
      success: true,
      data: { tugasAkhir: taList }
    });
  } catch (error: any) {
    console.error('Get all published TA error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get published TA',
      error: error.message
    });
  }
};

export const getTAById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const [taList]: any = await db.query(
      'SELECT * FROM ta_published WHERE id = ?',
      [id]
    );

    if (taList.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Tugas Akhir not found'
      });
    }

    res.json({
      success: true,
      data: { tugasAkhir: taList[0] }
    });
  } catch (error: any) {
    console.error('Get TA by id error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get Tugas Akhir',
      error: error.message
    });
  }
};

export const incrementDownload = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await db.query(
      'UPDATE ta_published SET downloads = downloads + 1 WHERE id = ?',
      [id]
    );

    res.json({
      success: true,
      message: 'Download count incremented'
    });
  } catch (error: any) {
    console.error('Increment download error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to increment download',
      error: error.message
    });
  }
};

export const getCategories = async (req: Request, res: Response) => {
  try {
    const [categories]: any = await db.query(
      'SELECT DISTINCT kategori FROM ta_published WHERE kategori IS NOT NULL AND kategori != "" ORDER BY kategori'
    );

    res.json({
      success: true,
      data: { categories: categories.map((c: any) => c.kategori) }
    });
  } catch (error: any) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get categories',
      error: error.message
    });
  }
};
