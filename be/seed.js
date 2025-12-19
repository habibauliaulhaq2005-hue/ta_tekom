// Seeder script to populate database with initial data
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
require('dotenv').config();

const users = [
  {
    username: 'admin',
    password: 'admin123',
    nama: 'Admin TEKOM',
    email: 'admin@tekom.ac.id',
    role: 'admin'
  },
  {
    username: 'bima',
    password: 'bima123',
    nama: 'Bima Setia Pratama',
    nim: '2311512018',
    prodi: 'Teknik Komputer',
    angkatan: 2023,
    email: 'bima@student.tekom.ac.id',
    role: 'user'
  },
  {
    username: 'sovia',
    password: 'sovia123',
    nama: 'Sovia Rahmawati',
    nim: '2311512002',
    prodi: 'Teknik Komputer',
    angkatan: 2023,
    email: 'sovia@student.tekom.ac.id',
    role: 'user'
  },
  {
    username: 'ahmad',
    password: 'ahmad123',
    nama: 'Ahmad Fauzi',
    nim: '2311512005',
    prodi: 'Teknik Komputer',
    angkatan: 2023,
    email: 'ahmad@student.tekom.ac.id',
    role: 'user'
  },
  {
    username: 'dewi',
    password: 'dewi123',
    nama: 'Dewi Kusuma',
    nim: '2311512010',
    prodi: 'Teknik Komputer',
    angkatan: 2023,
    email: 'dewi@student.tekom.ac.id',
    role: 'user'
  },
  {
    username: 'reza',
    password: 'reza123',
    nama: 'Reza Pratama',
    nim: '2311512015',
    prodi: 'Teknik Komputer',
    angkatan: 2023,
    email: 'reza@student.tekom.ac.id',
    role: 'user'
  }
];

async function seed() {
  let connection;
  
  try {
    // Create database connection
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'tekom_ta_db',
      port: parseInt(process.env.DB_PORT || '3306')
    });

    console.log('✅ Connected to database');
    console.log('🌱 Starting seeding process...\n');

    // Clear existing users (optional - comment out if you want to keep existing data)
    // await connection.query('DELETE FROM users');
    // console.log('🗑️  Cleared existing users');

    // Insert users
    for (const user of users) {
      try {
        // Hash password
        const hashedPassword = await bcrypt.hash(user.password, 10);

        // Insert user
        await connection.query(
          'INSERT INTO users (username, password, nama, nim, prodi, angkatan, email, role) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [
            user.username,
            hashedPassword,
            user.nama,
            user.nim || null,
            user.prodi || null,
            user.angkatan || null,
            user.email,
            user.role
          ]
        );

        console.log(`✅ Created ${user.role}: ${user.email} (password: ${user.password})`);
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          console.log(`⚠️  User ${user.email} already exists, skipping...`);
        } else {
          throw error;
        }
      }
    }

    console.log('\n🎉 Seeding completed successfully!');
    console.log('\n📋 Account Summary:');
    console.log('==========================================');
    console.log('Admin Account:');
    console.log('  Email: admin@tekom.ac.id');
    console.log('  Password: admin123');
    console.log('\nUser Accounts:');
    users.filter(u => u.role === 'user').forEach(u => {
      console.log(`  Email: ${u.email}`);
      console.log(`  Password: ${u.password}`);
      console.log('  ---');
    });
    console.log('==========================================');

  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
      console.log('\n✅ Database connection closed');
    }
  }
}

// Run seeder
seed();
