# LKP 4B - Integrasi API dengan MongoDB Atlas

## Deskripsi

Proyek ini merupakan aplikasi REST API menggunakan Express.js dan MongoDB Atlas dengan Mongoose sebagai ODM.

## Teknologi

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Nodemon

## Instalasi

1. Install dependensi:

   npm install

2. Buat file `.env` dan isi dengan konfigurasi:

   MONGODB_URI=connection_string_mongodb
   PORT=3000

3. Jalankan aplikasi dalam mode development:

   npm run dev

## Endpoint API

| Method | Endpoint       | Fungsi                          |
| ------ | -------------- | ------------------------------- |
| GET    | /api/items     | Menampilkan semua item          |
| GET    | /api/items/:id | Menampilkan item berdasarkan ID |
| POST   | /api/items     | Menambahkan item                |
| PUT    | /api/items/:id | Memperbarui item                |
| DELETE | /api/items/:id | Menghapus item                  |

## Struktur Data Item

- nama: String (wajib)
- harga: Number (wajib, minimal 0)
- kategori: String (default: umum)
- timestamps: createdAt dan updatedAt

## Catatan

File `.env` berisi informasi koneksi database dan tidak boleh dibagikan atau diunggah ke GitHub.
