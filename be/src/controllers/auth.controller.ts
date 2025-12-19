import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import db from '../config/database';
import { generateToken } from '../utils/jwt';
import { LoginRequest, RegisterRequest, AuthRequest } from '../types';

export const register = async (req: Request, res: Response) => {
  try {
    const { nama, email, password, nim }: RegisterRequest = req.body;

    // Validation
    if (!nama || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nama, email, and password are required'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }

    // Check if email already exists
    const [existingUsers]: any = await db.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create username from email
    const username = email.split('@')[0];

    // Insert user
    const [result]: any = await db.query(
      'INSERT INTO users (username, password, nama, email, nim, role) VALUES (?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, nama, email, nim || null, 'user']
    );

    // Get created user
    const [users]: any = await db.query(
      'SELECT id, username, nama, nim, email, role, created_at FROM users WHERE id = ?',
      [result.insertId]
    );

    const user = users[0];
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          nim: user.nim,
          role: user.role
        },
        token
      }
    });
  } catch (error: any) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password }: LoginRequest = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Find user
    const [users]: any = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const user = users[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate token
    const token = generateToken(user);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          nim: user.nim,
          role: user.role,
          avatar: user.avatar
        },
        token
      }
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error.message
    });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    res.json({
      success: true,
      data: {
        user: {
          id: req.user.id,
          nama: req.user.nama,
          email: req.user.email,
          nim: req.user.nim,
          role: req.user.role,
          avatar: req.user.avatar
        }
      }
    });
  } catch (error: any) {
    console.error('Get me error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user data',
      error: error.message
    });
  }
};
