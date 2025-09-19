# Alpukat - Legal Consultation Platform

Alpukat adalah platform konsultasi hukum online yang menghubungkan klien dengan advokat profesional. Platform ini dibangun menggunakan Next.js 15.5.3 dan React 19.1.0 dengan TypeScript dan Tailwind CSS.

## 🚀 Fitur Utama

### Untuk Klien
- **Dashboard Klien** - Kelola konsultasi dan kasus dengan mudah
- **Pencarian Pengacara** - Temukan pengacara spesialis sesuai kebutuhan
- **Chat Real-time** - Komunikasi langsung dengan pengacara
- **Manajemen Dokumen** - Upload dan kelola dokumen kasus
- **Sistem Pembayaran** - Pembayaran konsultasi yang aman
- **Rating & Review** - Berikan penilaian untuk pengacara

### Untuk Pengacara
- **Dashboard Pengacara** - Kelola klien dan kasus secara efisien
- **Manajemen Kasus** - Tracking kasus aktif dan deadline
- **Jadwal Konsultasi** - Atur jadwal meeting dan konsultasi
- **Laporan Keuangan** - Monitor pendapatan dan statistik
- **Profil Profesional** - Showcase keahlian dan pengalaman

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.3 (App Router)
- **React**: 19.1.0
- **TypeScript**: ^5
- **Styling**: Tailwind CSS v4.1.9
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Form Handling**: React Hook Form + Zod
- **Font**: Geist Sans & Geist Mono
- **Analytics**: Vercel Analytics

## 📦 Instalasi

### Prasyarat
- Node.js 18+ atau 20+
- npm, yarn, atau pnpm

### Clone Repository
\`\`\`bash
git clone <repository-url>
cd alpukat
\`\`\`

### Install Dependencies
\`\`\`bash
# Menggunakan npm
npm install

# Menggunakan yarn
yarn install

# Menggunakan pnpm
pnpm install
\`\`\`

### Jalankan Development Server
\`\`\`bash
# Menggunakan npm
npm run dev

# Menggunakan yarn
yarn dev

# Menggunakan pnpm
pnpm dev
\`\`\`

Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat aplikasi.

## 📁 Struktur Proyek

\`\`\`
alpukat/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── dashboard/         # Dashboard pages
│   ├── chat/              # Chat pages
│   ├── documents/         # Document pages
│   ├── payment/           # Payment pages
│   └── profile/           # Profile pages
├── components/            # React components
│   ├── ui/               # Shadcn/ui components
│   ├── dashboard/        # Dashboard components
│   ├── chat/             # Chat components
│   ├── documents/        # Document components
│   ├── payment/          # Payment components
│   ├── profile/          # Profile components
│   └── layout/           # Layout components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
└── types/                # TypeScript type definitions
\`\`\`

## 🎨 UI Components

Proyek ini menggunakan [Shadcn/ui](https://ui.shadcn.com/) sebagai sistem desain dengan komponen yang dapat disesuaikan:

- **Forms**: Button, Input, Label, Select, Checkbox, Radio Group
- **Navigation**: Navigation Menu, Breadcrumb, Pagination
- **Layout**: Card, Separator, Tabs, Accordion
- **Feedback**: Alert, Toast, Progress, Skeleton
- **Overlay**: Dialog, Popover, Tooltip, Sheet

## 🔧 Scripts

\`\`\`bash
# Development
npm run dev          # Jalankan development server dengan Turbo
npm run build        # Build aplikasi untuk production
npm run start        # Jalankan production server
npm run lint         # Jalankan ESLint

# Shadcn/ui
npx shadcn@latest add [component]  # Tambah komponen UI baru
\`\`\`

## 🌟 Fitur Demo

Aplikasi ini dilengkapi dengan **Role Switcher** di pojok kanan atas yang memungkinkan Anda beralih antara tampilan Pengacara dan Klien untuk melihat perbedaan interface dan fitur.

## 🚀 Deployment

### Vercel (Recommended)
1. Push kode ke GitHub repository
2. Import project di [Vercel](https://vercel.com)
3. Deploy otomatis akan berjalan

### Manual Build
\`\`\`bash
npm run build
npm run start
\`\`\`

## 🤝 Kontribusi

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b feature/amazing-feature`)
3. Commit perubahan (`git commit -m 'Add amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Buat Pull Request

## 📄 Lisensi

Proyek ini dilisensikan di bawah MIT License - lihat file [LICENSE](LICENSE) untuk detail.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Shadcn/ui](https://ui.shadcn.com/) - Re-usable components
- [Lucide](https://lucide.dev/) - Beautiful icons
- [Vercel](https://vercel.com/) - Deployment platform

---

**Alpukat** - Solusi konsultasi hukum digital yang terpercaya 🥑⚖️
