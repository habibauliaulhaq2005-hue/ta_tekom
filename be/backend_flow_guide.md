# 📚 Panduan Lengkap Alur Backend untuk Pemula

## 🎯 Tujuan Dokumen

Dokumen ini menjelaskan **seluruh proses backend** dari awal hingga data tampil di web frontend, dengan contoh konkret dari aplikasi TEKOM TA.

---

## 🏗️ Arsitektur Aplikasi TEKOM TA

```mermaid
graph TB
    subgraph "Frontend (React + Vite)"
        A[User Interface<br/>Browser] --> B[React Components]
        B --> C[API Service<br/>api.ts]
    end

    subgraph "Backend (Node.js + Express)"
        D[Server.ts<br/>Port 5000] --> E[Routes]
        E --> F[Middleware]
        F --> G[Controllers]
        G --> H[Database Query]
    end

    subgraph "Database"
        I[(MySQL Database)]
    end

    C -->|HTTP Request| D
    H -->|SQL Query| I
    I -->|Data Result| H
    G -->|JSON Response| C
    C -->|Update UI| B
    B -->|Display| A
```

---

## 📋 Komponen Backend

### 1️⃣ **Server (Entry Point)**

**File**: [src/server.ts](file:///c:/Users/Lenovo/Downloads/webrplanjayy/be/src/server.ts)

**Fungsi**: Titik awal aplikasi backend, mengatur server Express dan menghubungkan semua komponen.

```typescript
// Struktur dasar server.ts
import express from "express";
import cors from "cors";
import routes from "./routes";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Izinkan request dari frontend
app.use(express.json()); // Parse JSON dari request body

// Routes
app.use("/api", routes); // Semua route dimulai dengan /api

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```

**Penjelasan**:

- **Express**: Framework untuk membuat web server
- **CORS**: Mengizinkan frontend (localhost:5173) mengakses backend (localhost:5000)
- **express.json()**: Mengubah data JSON dari request menjadi JavaScript object
- **Routes**: Mengarahkan request ke handler yang tepat

---

### 2️⃣ **Database Connection**

**File**: [src/config/database.ts](file:///c:/Users/Lenovo/Downloads/webrplanjayy/be/src/config/database.ts)

**Fungsi**: Menghubungkan aplikasi ke MySQL database.

```typescript
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "tekom_ta",
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
```

**Penjelasan**:

- **Connection Pool**: Kumpulan koneksi database yang dapat digunakan ulang (lebih efisien)
- **connectionLimit**: Maksimal 10 koneksi simultan
- **Promise**: Menggunakan async/await untuk query database

---

### 3️⃣ **Routes (Routing)**

**File**: [src/routes/admin.routes.ts](file:///c:/Users/Lenovo/Downloads/webrplanjayy/be/src/routes/admin.routes.ts)

**Fungsi**: Menentukan endpoint API dan menghubungkan ke controller yang sesuai.

```typescript
import { Router } from "express";
import {
  getAllUsers,
  deleteUser,
  deletePublishedTA,
} from "../controllers/admin.controller";
import { authenticate } from "../middleware/auth";
import { requireAdmin } from "../middleware/roleCheck";

const router = Router();

// Middleware untuk semua route admin
router.use(authenticate); // Cek apakah user sudah login
router.use(requireAdmin); // Cek apakah user adalah admin

// Define routes
router.get("/users", getAllUsers); // GET /api/admin/users
router.delete("/users/:id", deleteUser); // DELETE /api/admin/users/123
router.delete("/ta/:id", deletePublishedTA); // DELETE /api/admin/ta/456

export default router;
```

**Penjelasan**:

- **Router**: Mengelompokkan routes berdasarkan fitur (admin, user, ta, dll)
- **HTTP Methods**:
  - `GET`: Mengambil data
  - `POST`: Membuat data baru
  - `PUT`: Update data
  - `DELETE`: Hapus data
- **Middleware**: Fungsi yang dijalankan sebelum controller (untuk autentikasi, validasi, dll)
- **Route Parameters**: `:id` adalah parameter dinamis (bisa 1, 2, 3, dst)

---

### 4️⃣ **Middleware**

**File**: [src/middleware/auth.ts](file:///c:/Users/Lenovo/Downloads/webrplanjayy/be/src/middleware/auth.ts)

**Fungsi**: Memverifikasi token JWT dan mengecek hak akses user.

```typescript
import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
  // Ambil token dari header
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided",
    });
  }

  try {
    // Verifikasi token
    const decoded = jwt.verify(token, "SECRET_KEY");
    req.user = decoded; // Simpan data user ke request
    next(); // Lanjut ke controller
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export const requireAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required",
    });
  }
  next();
};
```

**Penjelasan**:

- **JWT (JSON Web Token)**: Token untuk autentikasi user
- **next()**: Melanjutkan ke middleware/controller berikutnya
- **req.user**: Menyimpan data user yang sudah login

---

### 5️⃣ **Controllers**

**File**: [src/controllers/admin.controller.ts](file:///c:/Users/Lenovo/Downloads/webrplanjayy/be/src/controllers/admin.controller.ts)

**Fungsi**: Logika bisnis aplikasi, memproses request dan mengembalikan response.

```typescript
import db from "../config/database";

// Controller untuk mendapatkan semua user
export const getAllUsers = async (req, res) => {
  try {
    // 1. Query database
    const [users] = await db.query(
      "SELECT id, nama, email, role FROM users WHERE role = ?",
      ["user"]
    );

    // 2. Kirim response sukses
    res.json({
      success: true,
      data: { users },
    });
  } catch (error) {
    // 3. Kirim response error
    res.status(500).json({
      success: false,
      message: "Failed to get users",
      error: error.message,
    });
  }
};

// Controller untuk menghapus user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params; // Ambil ID dari URL parameter

    // 1. Cek apakah user ada
    const [userList] = await db.query("SELECT * FROM users WHERE id = ?", [id]);

    if (userList.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 2. Cek apakah user adalah admin (tidak boleh dihapus)
    if (userList[0].role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Cannot delete admin users",
      });
    }

    // 3. Hapus user dari database
    await db.query("DELETE FROM users WHERE id = ?", [id]);

    // 4. Kirim response sukses
    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
};

// Controller untuk menghapus published TA
export const deletePublishedTA = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Cek apakah TA ada
    const [taList] = await db.query("SELECT * FROM ta_published WHERE id = ?", [
      id,
    ]);

    if (taList.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Published TA not found",
      });
    }

    // 2. Hapus TA dari database
    await db.query("DELETE FROM ta_published WHERE id = ?", [id]);

    // 3. Kirim response sukses
    res.json({
      success: true,
      message: "Published TA deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete published TA",
      error: error.message,
    });
  }
};
```

**Penjelasan**:

- **async/await**: Menunggu hasil query database
- **req.params**: Parameter dari URL (contoh: `/users/123` → `id = 123`)
- **req.body**: Data dari request body (untuk POST/PUT)
- **res.json()**: Mengirim response dalam format JSON
- **Status Codes**:
  - `200`: OK (sukses)
  - `404`: Not Found (data tidak ditemukan)
  - `403`: Forbidden (tidak punya akses)
  - `500`: Internal Server Error (error di server)

---

## 🔄 Alur Lengkap: Request → Response

Mari kita ikuti alur **menghapus user** dari awal hingga akhir:

### **Skenario**: Admin ingin menghapus user dengan ID 5

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant F as Frontend (React)
    participant A as API Service
    participant S as Server (Express)
    participant M as Middleware
    participant C as Controller
    participant D as Database (MySQL)

    U->>F: Klik tombol "Hapus" pada user ID 5
    F->>F: Tampilkan konfirmasi
    U->>F: Konfirmasi hapus

    F->>A: handleDelete(5)
    A->>S: DELETE /api/admin/users/5<br/>Header: Authorization: Bearer token123

    S->>M: authenticate(req, res, next)
    M->>M: Verifikasi JWT token
    M->>M: Simpan user data ke req.user
    M->>S: next() - lanjut

    S->>M: requireAdmin(req, res, next)
    M->>M: Cek req.user.role === 'admin'
    M->>S: next() - lanjut

    S->>C: deleteUser(req, res)
    C->>D: SELECT * FROM users WHERE id = 5
    D->>C: [{ id: 5, nama: "Budi", role: "user" }]

    C->>C: Validasi: user ada ✓
    C->>C: Validasi: bukan admin ✓

    C->>D: DELETE FROM users WHERE id = 5
    D->>C: OK (1 row affected)

    C->>S: res.json({ success: true, message: "..." })
    S->>A: Response 200 OK
    A->>F: { success: true, message: "User deleted" }

    F->>F: Update state: hapus user dari array
    F->>U: Tampilkan alert "Pengguna berhasil dihapus"
    F->>U: Refresh tabel (user ID 5 hilang)
```

---

## 📝 Penjelasan Detail Setiap Langkah

### **Langkah 1: User Action di Browser**

```typescript
// Di Pengguna.tsx (Frontend)
const handleDelete = async (id: number, nama: string) => {
  // Konfirmasi dulu
  if (!confirm(`Apakah Anda yakin ingin menghapus "${nama}"?`)) {
    return;
  }

  setDeleting(id); // Set loading state

  try {
    // Panggil API
    const response = await adminAPI.deleteUser(id.toString());

    if (response.success) {
      // Update UI: hapus user dari array
      setUsers(users.filter((u) => u.id !== id));
      alert("Pengguna berhasil dihapus");
    }
  } catch (err) {
    alert("Gagal menghapus pengguna");
  } finally {
    setDeleting(null); // Clear loading state
  }
};
```

### **Langkah 2: API Service (Frontend)**

```typescript
// Di api.ts (Frontend)
export const adminAPI = {
  async deleteUser(id: string) {
    const response = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("tekomta_token")}`,
      },
    });

    return handleResponse(response);
  },
};
```

**Yang terjadi**:

- Membuat HTTP DELETE request ke `http://localhost:5000/api/admin/users/5`
- Menambahkan token JWT di header untuk autentikasi
- Menunggu response dari server

### **Langkah 3: Server Menerima Request**

```typescript
// Di server.ts (Backend)
app.use("/api/admin", adminRoutes); // Route ke admin.routes.ts
```

Server menerima request dan mencari route yang cocok.

### **Langkah 4: Routing**

```typescript
// Di admin.routes.ts (Backend)
router.delete("/users/:id", deleteUser);
```

Route cocok! Request diteruskan ke middleware dan controller.

### **Langkah 5: Middleware - Authenticate**

```typescript
// Di auth.ts (Backend)
export const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }

  const decoded = jwt.verify(token, "SECRET_KEY");
  req.user = decoded; // { id: 1, email: "admin@example.com", role: "admin" }
  next();
};
```

**Yang terjadi**:

- Ambil token dari header: `Bearer token123` → `token123`
- Verifikasi token dengan JWT
- Simpan data user ke `req.user`
- Panggil `next()` untuk lanjut ke middleware berikutnya

### **Langkah 6: Middleware - Require Admin**

```typescript
// Di roleCheck.ts (Backend)
export const requireAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only" });
  }
  next();
};
```

**Yang terjadi**:

- Cek apakah `req.user.role === 'admin'`
- Jika bukan admin, kirim error 403
- Jika admin, lanjut ke controller

### **Langkah 7: Controller - Delete User**

```typescript
// Di admin.controller.ts (Backend)
export const deleteUser = async (req, res) => {
  const { id } = req.params; // id = "5"

  // Query 1: Cek user ada atau tidak
  const [userList] = await db.query("SELECT * FROM users WHERE id = ?", [id]);

  if (userList.length === 0) {
    return res.status(404).json({ message: "User not found" });
  }

  // Validasi: jangan hapus admin
  if (userList[0].role === "admin") {
    return res.status(403).json({ message: "Cannot delete admin" });
  }

  // Query 2: Hapus user
  await db.query("DELETE FROM users WHERE id = ?", [id]);

  // Kirim response sukses
  res.json({
    success: true,
    message: "User deleted successfully",
  });
};
```

**Yang terjadi**:

1. Ambil ID dari URL parameter
2. Query database untuk cek user ada
3. Validasi: user tidak boleh admin
4. Hapus user dari database
5. Kirim response sukses

### **Langkah 8: Database Query**

```sql
-- Query 1: Cek user
SELECT * FROM users WHERE id = 5;
-- Result: [{ id: 5, nama: "Budi", email: "budi@example.com", role: "user" }]

-- Query 2: Hapus user
DELETE FROM users WHERE id = 5;
-- Result: OK, 1 row affected
```

### **Langkah 9: Response ke Frontend**

```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

Response dikirim kembali ke frontend melalui HTTP.

### **Langkah 10: Frontend Update UI**

```typescript
// Di Pengguna.tsx (Frontend)
if (response.success) {
  // Update state React
  setUsers(users.filter((u) => u.id !== id));

  // Tampilkan notifikasi
  alert("Pengguna berhasil dihapus");
}
```

**Yang terjadi**:

- React state di-update (user ID 5 dihapus dari array)
- React otomatis re-render komponen
- Tabel pengguna di-refresh, user ID 5 hilang
- Alert muncul untuk konfirmasi

---

## 🗂️ Struktur Folder Backend

```
be/
├── src/
│   ├── server.ts              # Entry point, start server
│   ├── config/
│   │   └── database.ts        # Koneksi database
│   ├── routes/
│   │   ├── admin.routes.ts    # Routes untuk admin
│   │   ├── auth.routes.ts     # Routes untuk autentikasi
│   │   ├── user.routes.ts     # Routes untuk user
│   │   ├── ta.routes.ts       # Routes untuk TA
│   │   └── pengajuan.routes.ts
│   ├── controllers/
│   │   ├── admin.controller.ts    # Logic admin
│   │   ├── auth.controller.ts     # Logic login/register
│   │   ├── user.controller.ts     # Logic user profile
│   │   ├── ta.controller.ts       # Logic TA published
│   │   └── pengajuan.controller.ts
│   ├── middleware/
│   │   ├── auth.ts            # Autentikasi JWT
│   │   └── roleCheck.ts       # Cek role user
│   └── types/
│       └── index.ts           # TypeScript types
├── package.json
└── tsconfig.json
```

---

## 🔑 Konsep Penting

### **1. RESTful API**

Standar penamaan endpoint API:

| Method | Endpoint       | Fungsi           |
| ------ | -------------- | ---------------- |
| GET    | `/api/users`   | Ambil semua user |
| GET    | `/api/users/5` | Ambil user ID 5  |
| POST   | `/api/users`   | Buat user baru   |
| PUT    | `/api/users/5` | Update user ID 5 |
| DELETE | `/api/users/5` | Hapus user ID 5  |

### **2. Middleware Chain**

Request melewati middleware secara berurutan:

```
Request → authenticate → requireAdmin → controller → Response
```

Jika salah satu middleware gagal, request berhenti dan kirim error.

### **3. Async/Await**

```typescript
// ❌ Tanpa await (SALAH)
const users = db.query("SELECT * FROM users");
console.log(users); // Promise { <pending> }

// ✅ Dengan await (BENAR)
const [users] = await db.query("SELECT * FROM users");
console.log(users); // [{ id: 1, nama: "..." }, ...]
```

### **4. Error Handling**

```typescript
try {
  // Code yang mungkin error
  const result = await db.query("...");
} catch (error) {
  // Tangani error
  res.status(500).json({ message: error.message });
}
```

---

## 📊 Contoh Alur Lainnya

### **Alur GET All Users**

```mermaid
graph LR
    A[Frontend:<br/>useEffect] --> B[API:<br/>adminAPI.getUsers]
    B --> C[Backend:<br/>GET /api/admin/users]
    C --> D[Middleware:<br/>authenticate]
    D --> E[Middleware:<br/>requireAdmin]
    E --> F[Controller:<br/>getAllUsers]
    F --> G[Database:<br/>SELECT * FROM users]
    G --> H[Response:<br/>JSON users array]
    H --> I[Frontend:<br/>setUsers state]
    I --> J[UI:<br/>Render tabel]
```

**Code Frontend**:

```typescript
useEffect(() => {
  const fetchUsers = async () => {
    const response = await adminAPI.getUsers();
    setUsers(response.data.users);
  };
  fetchUsers();
}, []);
```

**Code Backend**:

```typescript
export const getAllUsers = async (req, res) => {
  const [users] = await db.query("SELECT * FROM users");
  res.json({ success: true, data: { users } });
};
```

---

## 🎓 Tips untuk Pemula

### **1. Gunakan Console.log untuk Debugging**

```typescript
export const deleteUser = async (req, res) => {
  console.log("📥 Request params:", req.params);
  console.log("👤 User from token:", req.user);

  const { id } = req.params;
  console.log("🔍 Deleting user ID:", id);

  // ... rest of code
};
```

### **2. Test dengan Postman/Thunder Client**

Sebelum integrasi dengan frontend, test API dulu:

- Method: DELETE
- URL: `http://localhost:5000/api/admin/users/5`
- Headers: `Authorization: Bearer <your_token>`

### **3. Pahami HTTP Status Codes**

- `200-299`: Sukses
- `400-499`: Error dari client (request salah)
- `500-599`: Error dari server (bug di backend)

### **4. Baca Error Message**

Error message memberikan petunjuk:

```
Error: ER_NO_SUCH_TABLE: Table 'users' doesn't exist
→ Cek nama tabel di database

Error: Cannot read property 'id' of undefined
→ req.params.id tidak ada, cek routing

Error: jwt malformed
→ Token JWT tidak valid
```

---

## 🚀 Kesimpulan

**Alur Singkat Backend**:

1. **Server** menerima HTTP request
2. **Routes** mencocokkan URL dengan handler
3. **Middleware** memverifikasi autentikasi & autorisasi
4. **Controller** memproses logika bisnis
5. **Database** menyimpan/mengambil data
6. **Response** dikirim kembali ke frontend dalam JSON
7. **Frontend** update UI berdasarkan response

**Key Takeaways**:

- Backend adalah **jembatan** antara frontend dan database
- Setiap request melewati **middleware chain**
- Controller berisi **logika bisnis**
- Database menyimpan **data persisten**
- Response selalu dalam format **JSON**

Semoga panduan ini membantu Anda memahami alur backend! 🎉
