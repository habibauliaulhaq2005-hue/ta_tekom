-- TEKOM TA Database Schema
-- Drop existing tables if they exist
DROP TABLE IF EXISTS ta_published;
DROP TABLE IF EXISTS pengajuan_ta;
DROP TABLE IF EXISTS users;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nama VARCHAR(150) NOT NULL,
    nim VARCHAR(30),
    prodi VARCHAR(100),
    angkatan INT,
    email VARCHAR(150) UNIQUE NOT NULL,
    avatar TEXT,
    role ENUM('admin','user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- Pengajuan TA table
CREATE TABLE pengajuan_ta (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    abstrak TEXT,
    nama VARCHAR(150) NOT NULL,
    dosen VARCHAR(150),
    tahun INT NOT NULL,
    kategori VARCHAR(100),
    file_path TEXT,
    owner_id INT,
    status ENUM('pending','accepted','rejected') DEFAULT 'pending',
    alasan_penolakan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_owner (owner_id),
    INDEX idx_status (status)
);

-- Published TA table
CREATE TABLE ta_published (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    abstrak TEXT,
    nama VARCHAR(150) NOT NULL,
    dosen VARCHAR(150),
    tahun INT NOT NULL,
    kategori VARCHAR(100),
    file_path TEXT,
    owner_id INT,
    published_by INT,
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    downloads INT DEFAULT 0,
    delete_requested TINYINT(1) DEFAULT 0,
    delete_requested_at DATETIME NULL,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (published_by) REFERENCES users(id),
    INDEX idx_tahun (tahun),
    INDEX idx_kategori (kategori)
);

-- Insert default admin user
-- Password: admin123
INSERT INTO users (username, password, nama, email, role) VALUES 
('admin', '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGQEKKYBqI7iNqkUX.laFQq', 'Admin TEKOM', 'admin@tekom.ac.id', 'admin');

