# LaundryFlow — SaaS POS Laundry

Platform operasional laundry modern berbasis web untuk meningkatkan **Customer Experience (CX)** dan **Owner Experience (OX)**. Frontend-first dengan data dummy; backend belum diimplementasikan.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Shadcn UI
- Recharts (grafik KPI)
- @dnd-kit (Kanban workflow)

## Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Halaman

| Route | Deskripsi |
|-------|-----------|
| `/` | Landing page |
| `/dashboard` | Owner dashboard & KPI |
| `/workflow` | Kanban board operasional |
| `/pos` | Point of Sale |
| `/customers` | Manajemen pelanggan |
| `/complaints` | Manajemen komplain |
| `/employees` | Manajemen karyawan |
| `/finance` | Keuangan & laba rugi |
| `/marketing` | Marketing automation |
| `/insights` | AI insights & prediksi |
| `/portal` | Customer portal |
| `/track/[orderId]` | Tracking laundry realtime |
| `/pickup` | Request pickup & delivery |

## Demo Customer Portal

Login demo menggunakan pelanggan **Budi Santoso** (`/portal`). Contoh tracking: `/track/o1`

## Catatan

- Semua data dari `src/lib/data/dummy.ts`
- WhatsApp API, PostgreSQL, Prisma, dan Auth.js direncanakan untuk fase backend berikutnya
- PWA manifest tersedia di `public/manifest.json`
