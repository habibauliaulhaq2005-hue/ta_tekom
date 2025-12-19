# TEKOM TA Backend API

Backend API untuk sistem repository Tugas Akhir TEKOM menggunakan Express.js, TypeScript, dan MySQL.

## 🚀 Features

- **Authentication & Authorization**

  - JWT-based authentication
  - Role-based access control (Admin & User)
  - Secure password hashing with bcrypt

- **User Management**

  - User registration and login
  - Profile management
  - Password update
  - Avatar upload

- **TA Submission (Pengajuan)**

  - Submit TA with PDF file upload
  - View submission history
  - Edit pending submissions
  - Delete pending submissions

- **Admin Features**

  - View all pending submissions
  - Approve/reject submissions
  - View all users
  - Dashboard statistics

- **Published TA**
  - Browse published TA
  - Search and filter
  - Download tracking
  - Category management

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   cd be
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` file with your configuration:

   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=tekom_ta_db
   JWT_SECRET=your-secret-key
   ```

4. **Create database**

   ```bash
   mysql -u root -p
   CREATE DATABASE tekom_ta_db;
   USE tekom_ta_db;
   SOURCE schema.sql;
   ```

5. **Generate admin password hash**

   ```bash
   node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('admin123', 10));"
   ```

   Update the hash in `schema.sql` and re-run the INSERT statement.

## 🏃 Running the Server

**Development mode:**

```bash
npm run dev
```

**Production mode:**

```bash
npm run build
npm start
```

Server will run on `http://localhost:5000`

## 📚 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### User

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/password` - Update password
- `PUT /api/users/avatar` - Update avatar

### Pengajuan (TA Submission)

- `POST /api/pengajuan` - Create new submission (with file upload)
- `GET /api/pengajuan` - Get user's submissions
- `GET /api/pengajuan/:id` - Get submission by ID
- `PUT /api/pengajuan/:id` - Update submission
- `DELETE /api/pengajuan/:id` - Delete submission

### Admin

- `GET /api/admin/pengajuan` - Get all pending submissions
- `PUT /api/admin/pengajuan/:id/approve` - Approve submission
- `PUT /api/admin/pengajuan/:id/reject` - Reject submission
- `GET /api/admin/users` - Get all users
- `GET /api/admin/statistics` - Get dashboard statistics

### Published TA

- `GET /api/ta` - Get all published TA (with search & filter)
- `GET /api/ta/:id` - Get TA by ID
- `POST /api/ta/:id/download` - Increment download count
- `GET /api/ta/categories` - Get all categories

## 📁 Project Structure

```
be/
├── src/
│   ├── config/
│   │   ├── database.ts      # Database connection
│   │   └── multer.ts        # File upload config
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── user.controller.ts
│   │   ├── pengajuan.controller.ts
│   │   ├── admin.controller.ts
│   │   └── ta.controller.ts
│   ├── middleware/
│   │   ├── auth.ts          # JWT authentication
│   │   └── roleCheck.ts     # Role-based access
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── user.routes.ts
│   │   ├── pengajuan.routes.ts
│   │   ├── admin.routes.ts
│   │   └── ta.routes.ts
│   ├── types/
│   │   └── index.ts         # TypeScript types
│   ├── utils/
│   │   └── jwt.ts           # JWT utilities
│   └── server.ts            # Main server file
├── uploads/                 # Uploaded files
├── .env                     # Environment variables
├── .env.example            # Environment template
├── schema.sql              # Database schema
├── package.json
└── tsconfig.json
```

## 🔐 Default Admin Credentials

- Email: `admin@tekom.ac.id`
- Password: `admin123`

**⚠️ Important:** Change the admin password after first login!

## 📝 File Upload

- **Allowed format:** PDF only
- **Max file size:** 10MB
- **Upload directory:** `uploads/`

## 🛡️ Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Role-based access control
- File type validation
- SQL injection prevention with parameterized queries

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

ISC

## 👨‍💻 Author

TEKOM Development Team
