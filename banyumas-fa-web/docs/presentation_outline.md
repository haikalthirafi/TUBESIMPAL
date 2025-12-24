# Outline Presentasi: Code Review & Refactoring + Managing Software Construction

Bahasa: Indonesia

## Slide 1 — Judul
- Judul: "Code Review & Refactoring serta Managing Software Construction"
- Subjudul: contoh praktis dari proyek `banyumas-fa-web`

## Slide 2 — Struktur Repo (konteks)
- Tampilkan tree singkat: `client/`, `server/`, `client/public`, `client/src`.
- Catatan: frontend (React + Vite), backend (Express + TypeScript).

## Slide 3 — Contoh bug yang ditemukan lewat code review
- Bug: route handler undefined (teams controller sebelumnya salah export).
- Bug: path gambar menggunakan path Windows local (tidak bekerja di browser).
- Tunjukkan potongan kode sebelum dan setelah perbaikan.

## Slide 4 — Refactor kecil (demo)
- Tujuan: pusatkan panggilan API dan manajemen token.
- Tunjukkan sebelum/ sesudah `Login.tsx` → sekarang menggunakan `client/src/utils/api.ts`.
- Jelaskan keuntungan: single responsibility, mudah diuji, konsisten header auth.

## Slide 5 — Managing Software Construction
- Topik: build, project references (`tsconfig`), dev servers, port management.
- Tunjukkan `tsconfig` project references yang ditambahkan ke repo.
- Diskusikan `npm run dev`, `npm run build`, dan opsi CI.

## Slide 6 — CI / Automation (recommended)
- Tampilkan contoh file workflow (GitHub Actions) untuk build server & client.
- Alasan: catch build errors early, enforce type checks, instal deps otomatis.

## Slide 7 — Checklist Code Review
- Naming, error handling, secret management, tests, types, performance, security.
- Contoh komentar review untuk repo ini (singkat): pindahkan secret ke env, tambah error middleware, gunakan helper API.

## Slide 8 — Langkah-langkah Refactoring yang Disarankan
- Extract service layer untuk `teams` dan `auth`.
- Tambah unit test untuk auth flow.
- Tambah CI yang menjalankan `npx tsc -b` dan `npm run build`.

## Slide 9 — Demo singkat (opsional)
- Jalankan server dan client, tunjukkan login (admin/adminpass), buka DevTools → Network → lihat token dan request `/api/auth/me`.

## Catatan Pembicara (speaker notes) — ringkasan tiap slide
- Sertakan poin-poin yang ingin disampaikan, contoh impact, dan perintah terminal singkat untuk demo.
