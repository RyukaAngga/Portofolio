import type { ArtPreset } from '@/components/ui/glass-folder-cards'

export type ExpCategory =
  | 'All'
  | 'Projek Pribadi'
  | 'Projek Klien'
  | 'Praktik Kerja Lapangan'
  | 'Projek Lomba'
  | 'Sertifikat'

export interface ExperienceEntry {
  id: string
  category: Exclude<ExpCategory, 'All'>
  title: string
  subtitle: string
  overview: string
  highlights: string[]
  stack: string[]
  badge?: string
  imgSrc: string
  fullImgSrc?: string
  videoSrc?: string
  githubUrl?: string
  liveUrl?: string
  liveLabel?: string
  reportUrl?: string
  documentUrl?: string
  year: string
}

export interface CertificateEntry {
  id: string
  title: string
  issuer: string
  imgSrc: string
  backImgSrc?: string
  href: string
  year: string
}

export interface FolderConfig {
  id: ExpCategory
  label: string
  art: ArtPreset | 'none'
  tone: 'light' | 'dark'
  seed: number
}

export const FOLDERS: FolderConfig[] = [
  { id: 'All', label: 'Semua', art: 'ember', tone: 'dark', seed: 1 },
  { id: 'Projek Pribadi', label: 'Projek Pribadi', art: 'aurora', tone: 'light', seed: 3 },
  { id: 'Projek Klien', label: 'Projek Klien', art: 'dusk', tone: 'dark', seed: 7 },
  { id: 'Praktik Kerja Lapangan', label: 'PKL', art: 'verdant', tone: 'dark', seed: 11 },
  { id: 'Projek Lomba', label: 'Projek Lomba', art: 'ember', tone: 'light', seed: 15 },
  { id: 'Sertifikat', label: 'Sertifikat', art: 'glacier', tone: 'light', seed: 19 },
]

export const CERTIFICATES: CertificateEntry[] = [
  {
    id: 'cert-1',
    title: 'Juara 1 Web Development',
    issuer: 'Innoventure Chapter II · Tim Marhas Digital Solution, 2026',
    imgSrc: '/sertifikat/previews/cert-innoventure-juara1.webp',
    href: '/sertifikat/SERTIF%20WEB%20DEV%20JUARA%201%20(1).pdf',
    year: '2026',
  },
  {
    id: 'cert-2',
    title: 'Partisipasi Web Development',
    issuer: 'Innoventure Chapter II · HMIF & NoeronLabs, 2026',
    imgSrc: '/sertifikat/previews/cert-innoventure-partisipasi.webp',
    href: '/sertifikat/428_Webdev_Fachri_Angga_Pratama.pdf',
    year: '2026',
  },
  {
    id: 'cert-3',
    title: 'KID 3: The Next-Gen Talent Summit',
    issuer: 'Telkom Indonesia · Digistar Club, 2026',
    imgSrc: '/sertifikat/previews/cert-telkom-digistar.webp',
    href: '/sertifikat/KID3TelkomDigistar.pdf',
    year: '2026',
  },
  {
    id: 'cert-4',
    title: 'Juara 2 · Axioo Smart Solution Challenge 2025',
    issuer: 'PT Tera Data Indonusa Tbk · Axioo Class Program, 2025',
    imgSrc: '/sertifikat/previews/cert-axioo-smart-solution.webp',
    href: '/sertifikat/fachri-angga-pratama-certificate-05-07-2026-07-07-32.pdf',
    year: '2025',
  },
  {
    id: 'cert-5',
    title: 'Juara 5 Lomba UMKM Tech Web',
    issuer: 'IT FEST 2026 · HMPS Informatika UIN Pekalongan, 2026',
    imgSrc: '/sertifikat/previews/cert-itfest-umkm.webp',
    href: '/sertifikat/juara%205%20lomba%20meningkatkan%20UMKM%20menggunakan%20tech%20web.jpg',
    year: '2026',
  },
  {
    id: 'cert-6',
    title: 'Pelatihan Digital Marketing',
    issuer: 'SMK MARHAS Margahayu, 2025',
    imgSrc: '/sertifikat/previews/cert-digital-marketing.webp',
    href: '/sertifikat/cert-digital-marketing.pdf',
    year: '2025',
  },
  {
    id: 'cert-7',
    title: 'Juara 5 · HIMTEC 2026 (TERALIO)',
    issuer: 'HIMATIF Universitas Teknologi Bandung, 2026',
    imgSrc: '/sertifikat/previews/cert-himtec-utb.webp',
    href: '/sertifikat/Sertifikat%20Himtec%20an%20Fachri%20Angga%20Pratama%20(juara%205).pdf',
    year: '2026',
  },
  {
    id: 'cert-8',
    title: 'Telkom KIDI · Internet of Things (IoT)',
    issuer: 'PT Telkom Indonesia & Educourse.id, 2026',
    imgSrc: '/sertifikat/previews/cert-kidi-iot.webp',
    href: '/sertifikat/cert-kidi-iot.pdf',
    year: '2026',
  },
  {
    id: 'cert-9',
    title: 'Sertifikat Uji Kompetensi Keahlian Level 1',
    issuer: 'SMK MARHAS Margahayu · Nilai Ujikom 94, 2025',
    imgSrc: '/sertifikat/previews/cert-ujikom-level1-front.webp',
    backImgSrc: '/sertifikat/previews/cert-ujikom-level1-back.webp',
    href: '/sertifikat/cert-ujikom-level1.pdf',
    year: '2025',
  },
  {
    id: 'cert-10',
    title: 'From Zero to Ready: Persiapan TKA 2026',
    issuer: 'PT Simbus Generasi Unggul, 2026',
    imgSrc: '/sertifikat/previews/cert-simbus-tka.webp',
    href: '/sertifikat/Fachri%20Angga%20Pratama.pdf',
    year: '2026',
  },
  {
    id: 'cert-11',
    title: 'Kunjungan Industri Telkom Indonesia',
    issuer: 'PT Telkom Indonesia Witel Bandung, 2025',
    imgSrc: '/sertifikat/previews/cert-kunjungan-telkom.webp',
    href: '/sertifikat/cert-kunjungan-telkom.pdf',
    year: '2025',
  },
]

export const PROJECT_EXPERIENCES: ExperienceEntry[] = [
  // ======================== PROJEK LOMBA ========================
  {
    id: 'lomba-whispercart',
    category: 'Projek Lomba',
    badge: 'Juara 1 Se-Jawa Barat · UNIKOM',
    title: 'WhisperCart',
    subtitle: 'Platform e-commerce berbasis Intent-Based AI yang menyusun keranjang belanja dari kebutuhan kontekstual.',
    overview:
      'WhisperCart adalah aplikasi web e-commerce berbasis AI (Intent-Based AI E-Commerce) yang dikembangkan bersama Tim Marhas Digital Solutions untuk INNOVENTURE Chapter II 2026 di UNIKOM. Pengguna cukup mendeskripsikan kebutuhan dan anggaran secara alami tanpa pencarian kata kunci manual, lalu AI merangkai rekomendasi produk dan keranjang belanja yang relevan secara instan.',
    highlights: [
      'Intent-Based AI search yang memahami konteks kebutuhan dan batas anggaran pengguna',
      'Smart Shopping Cart otomatis berbasis rekomendasi model OpenRouter / Gemini AI',
      'Backend Express.js terintegrasi Supabase untuk katalog, autentikasi, dan transaksi',
      'Meraih Juara 1 Kompetisi Web Development Tingkat SMA/K Se-Jawa Barat (UNIKOM)',
    ],
    stack: ['JavaScript', 'Node.js', 'Express.js', 'OpenRouter / Gemini AI', 'Supabase', 'Bootstrap 5', 'Vercel'],
    imgSrc: '/projects/gif/whispercart.gif',
    githubUrl: 'https://github.com/RyukaAngga/WhisperCart',
    liveUrl: 'https://whisper-cart.vercel.app/',
    year: '2026',
  },
  {
    id: 'lomba-ehs',
    category: 'Projek Lomba',
    badge: 'Juara 2 Tingkat Nasional · Binaan Axioo',
    title: 'Emergency Hotline System (EHS)',
    subtitle: 'Sistem kiosk darurat cerdas dengan Face Recognition, AI Voice Assistant P3K, dan notifikasi real-time.',
    overview:
      'Emergency Hotline System (EHS) adalah sistem kiosk interaktif berbasis web untuk mempercepat pemanggilan layanan darurat (Polisi, Ambulans, Damkar, SAR) di lingkungan sekolah dan fasilitas umum. Dilengkapi deteksi wajah otomatis, panduan pertolongan pertama via suara AI bahasa Indonesia, dan pelacakan kasus real-time.',
    highlights: [
      'Face Recognition otomatis menggunakan face-api.js untuk identifikasi dan screening pengguna',
      'One-tap emergency call (Polisi, Ambulans, Damkar, SAR) dengan GPS Location Sharing dan Telegram Bot',
      'AI Voice Assistant berbasis OpenAI Realtime API & Web Speech API untuk panduan P3K real-time',
      'Dashboard multi-kiosk admin serta real-time chat WebSocket (Socket.IO) dengan petugas responder',
    ],
    stack: ['Node.js', 'Express.js', 'Socket.IO', 'Supabase', 'face-api.js', 'OpenAI Realtime API', 'Telegram Bot API'],
    imgSrc: '/projects/exp-ehs.webp',
    githubUrl: 'https://github.com/RyukaAngga/Emergency-Hotline-System',
    reportUrl: 'https://drive.google.com/file/d/1Zfo3HSSQ4H9Zojv1jYcvFLY0LifLAK8N/view?usp=sharing',
    year: '2026',
  },
  {
    id: 'lomba-teralio',
    category: 'Projek Lomba',
    badge: 'Juara 5 Hackathon · UTB',
    title: 'TERALIO',
    subtitle: 'Smart kos finder berbasis AI dengan OpenAI WebRTC Voice, Agentic MCP Tools, dan Google Maps interaktif.',
    overview:
      'TERALIO adalah platform pencarian hunian dan rekomendasi kos mahasiswa berbasis percakapan dua arah (voice & chat) yang menggantikan filter form tradisional. Dirancang dengan arsitektur rekomendasi hybrid 4-tahap, peta interaktif multi-layer, dan jadwal survei kunjungan cerdas.',
    highlights: [
      'OpenAI Full-Duplex WebRTC Voice AI dan Agentic MCP Tools untuk pencarian kos lewat obrolan alami',
      'Google Maps Multi-Layer Canvas interaktif untuk memetakan radius kampus, harga, dan fasilitas',
      'Smart Visit Schedule, autentikasi lengkap, dan dokumentasi REST API Swagger OpenAPI 3.0',
      'Teruji otomatis dengan 104/104 test passing menggunakan Vitest dan basis data Supabase PostGIS',
    ],
    stack: ['React 19', 'Vite 6', 'Tailwind CSS v4', 'Express.js', 'Supabase PostGIS', 'OpenAI Realtime API', 'Google Maps'],
    imgSrc: '/projects/gif/teralio.gif',
    githubUrl: 'https://github.com/RyukaAngga/teralio',
    liveUrl: 'https://teralio-project.vercel.app/',
    reportUrl: 'https://drive.google.com/file/d/1HsOofcxvGN2wXur8arxj2CerIaG06M7d/view?usp=sharing',
    year: '2026',
  },
  {
    id: 'lomba-komunitasai',
    category: 'Projek Lomba',
    badge: 'LKS EKKA National Competition 2026',
    title: 'KOMUNITAS AI',
    subtitle: 'Portal layanan warga terpadu dengan Asisten RAG, Cek Fakta Web Grounding, Mermaid Flowchart, dan peta pengaduan.',
    overview:
      'KOMUNITAS adalah platform pelayanan publik dan validasi informasi berbasis AI dalam arsitektur monorepo untuk kompetisi tingkat nasional LKS EKKA National Competition 2026. Fokus pada percepatan akses informasi publik, penyaringan hoaks, ringkasan regulasi visual, dan pelaporan warga berbasis lokasi.',
    highlights: [
      'Asisten RAG Publik berbasis pencarian vektor terhadap regulasi resmi pemerintahan',
      'Verifikasi berita dan cek fakta instan menggunakan Web Grounding terhadap sumber kredibel',
      'Ringkasan regulasi otomatis yang dirender menjadi bagan alir interaktif menggunakan Mermaid.js',
      'Laporan warga spasial real-time dengan koordinat GPS pada peta interaktif Leaflet.js',
    ],
    stack: ['TypeScript', 'React 18', 'Vite', 'Tailwind CSS', 'Bun', 'Hono', 'Supabase', 'PostgreSQL', 'Mermaid.js'],
    imgSrc: '/projects/gif/komunitasai.gif',
    githubUrl: 'https://github.com/RyukaAngga/komunitasai',
    liveUrl: 'https://komunitasai.web.id',
    year: '2026',
  },

  // ======================== PROJEK PRIBADI ========================
  {
    id: 'pribadi-kaskita',
    category: 'Projek Pribadi',
    badge: 'Android App · Offline AI',
    title: 'KasKita — Menuju 100 Juta Pertama',
    subtitle: 'Aplikasi Android pengelolaan keuangan pribadi untuk mencatat arus kas, menjaga margin tabungan, dan menghitung target Rp 100 juta pertama.',
    overview:
      'KasKita adalah aplikasi mobile Android khusus untuk mengambil kendali penuh atas pemasukan dan pengeluaran harian secara offline langsung di HP, tanpa login, tanpa form data sensitif, dan bebas biaya langganan. Dilengkapi Asisten AI untuk konsultasi keuangan maupun pencatatan kalimat cepat (Catat Kilat AI), serta menghitung estimasi waktu tembus Rp 100.000.000 dari angka nyata.',
    highlights: [
      'Pembagian 4 pos arus kas: Pemasukan, Pengeluaran Wajib, Dividen, dan Laba/Kas Ditahan dengan indikator Margin Keuangan (Sehat, Waspada, Kritis)',
      'Kalkulator 100 Juta (3 skenario kurva), kalkulator Boleh Beli Nggak?, Lunasi Utang, Rapor Keuangan (skor 0-100 & 6 tipe masalah uang), dan Cek Portfolio',
      'Asisten AI KasKita & Catat Kilat AI saat online, plus analisis lokal otomatis saat offline + Tabel Kas Januari-Desember',
      'Ekspor dan cadangan data penuh ke CSV (Excel/Spreadsheet) maupun JSON langsung dari perangkat Android',
    ],
    stack: ['TypeScript', 'React', 'Android APK', 'Offline-First', 'AI Assistant', 'CSV / JSON Export'],
    imgSrc: '/projects/exp-kaskita.webp',
    videoSrc: '/projects/kaskitamotionframe.mp4',
    githubUrl: 'https://github.com/RyukaAngga/KasKita',
    liveUrl: 'https://kaskitadownload.netlify.app/',
    liveLabel: 'Download Aplikasi',
    year: '2026',
  },
  {
    id: 'pribadi-quantforge',
    category: 'Projek Pribadi',
    title: 'QuantForge',
    subtitle: 'Terminal trading multi-aset real-time dan laboratorium riset kuantitatif 100% lokal (vibe trading).',
    overview:
      'QuantForge menyatukan laboratorium riset kuantitatif kelas audit dengan terminal paper-trading real-time dalam satu ekosistem local-first dan offline-ready. Seluruh pemrosesan data, mesin pola, penyaring ML lokal, NLP berita makro dwibahasa, hingga simulasi eksekusi berjalan deterministik tanpa kebocoran data masa depan.',
    highlights: [
      'Streaming candle multi-timeframe (1s hingga 1d), kotak Risk/Reward TP-SL interaktif, dan One-Click Paper Order',
      'Mesin pola deterministik, penyaring ML lokal, dan NLP makro dwibahasa tanpa API LLM berbayar',
      'Terverifikasi 482/482 automated tests (Vitest) termasuk uji mutasi masa depan, air-gap offline, dan plasebo',
      'Efisiensi memori zero-swap dengan puncak RAM 218,4 MB untuk hampir 1 juta bar historis via SharedArrayBuffer',
    ],
    stack: ['TypeScript 5.7', 'Vitest', 'SQLite', 'SharedArrayBuffer', 'Local ML', 'Deterministic Paper Engine'],
    imgSrc: '/projects/exp-quantforge.webp',
    githubUrl: 'https://github.com/RyukaAngga/quantforge',
    year: '2026',
  },
  {
    id: 'pribadi-portofolio',
    category: 'Projek Pribadi',
    title: 'Fachri Portfolio',
    subtitle: 'Website portfolio pribadi dengan animasi hero paralaks, helix 3D, glass folder, dan WebGL2 ink reveal.',
    overview:
      'Website portfolio pribadi yang menggabungkan animasi hero paralaks, 3D helix project ribbon, glass folder interaktif, WebGL2 ink reveal, serta smooth scroll berbasis Lenis.',
    highlights: [
      'Arsitektur Vite + React 19 + TypeScript dengan manual code splitting dan lazy loading section',
      'Hero interaktif dengan splash animasi, potret responsif, dan scroll parallax',
      'Galeri sertifikat WebGL2 shared-context InkReveal serta folder kaca 3D untuk arsip pengalaman',
      'Footer sticky reveal dengan animasi tanda tangan SVG berbasis opentype.js',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Motion', 'Lenis', 'WebGL2'],
    imgSrc: '/projects/gif/portofolio.gif',
    githubUrl: 'https://github.com/RyukaAngga/Portofolio',
    liveUrl: 'https://fachriportfolio.cv',
    year: '2026',
  },
  {
    id: 'pribadi-buatsisayang',
    category: 'Projek Pribadi',
    badge: 'Usahakan Buka Lewat HP',
    title: 'Birthday Scrapbook',
    subtitle: 'Website scrapbook ulang tahun khusus tampilan mobile (usahakan buka lewat HP) dengan tekstur kertas, vinyl interaktif, dan polaroid.',
    overview:
      'Birthday Scrapbook adalah web interaktif bergaya buku tempel kertas asli yang dibangun murni dengan HTML5, CSS3, dan Vanilla JavaScript tanpa framework. Website ini dirancang khusus untuk tampilan mobile (HP) agar tata letak, stiker, dan animasinya tampil maksimal. Tetap dapat dibuka di desktop, namun usahakan membukanya lewat HP.',
    highlights: [
      'Dirancang khusus untuk layar mobile (tetap bisa dibuka di desktop, namun usahakan buka lewat HP)',
      'Hero berlatar kertas merah dengan animasi bunga, kliping koran, dan amplop interaktif',
      'Bagian musik bertekstur gingham dengan filmstrip kenangan, piringan vinyl interaktif, dan kartu lirik',
      'Kalender Desember 2026 bertanda spesial serta pemutar video berbingkai polaroid',
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Vercel'],
    imgSrc: '/projects/exp-buatsisayang.webp',
    githubUrl: 'https://github.com/RyukaAngga/BuatSiSayang',
    liveUrl: 'https://hbdsayanggkuuu-arlo.vercel.app/',
    year: '2026',
  },
  {
    id: 'pribadi-handtracking',
    category: 'Projek Pribadi',
    title: 'Hand Tracking Trend',
    subtitle: 'Aplikasi web & desktop hand tracking berbasis MediaPipe dan OpenCV dengan filter poligon real-time.',
    overview:
      'Hand Tracking Trend melacak struktur tulang kedua tangan secara real-time melalui webcam untuk membentuk 3 poligon dinamis di antara ujung jari yang merender efek visual berbeda secara langsung. Tersedia versi web browser berakselerasi Canvas 2D dan desktop client Python.',
    highlights: [
      'Mode dua tangan yang membentuk 3 zona filter: Dynamic Gaussian Blur, Canny Edge Detection, dan Sepia Tint',
      'Estetika ultra-tipis 0.5px berwarna Electric Blue dengan Clean UI mode bebas distraksi',
      'Shortcut keyboard lengkap: Q (Clean UI), S (Snapshot download), dan F (Fullscreen)',
      'Mendukung dua runtime: MediaPipe Hands JS di web dan Python OpenCV + MediaPipe di desktop',
    ],
    stack: ['JavaScript', 'MediaPipe Hands', 'HTML5 Canvas', 'Python', 'OpenCV', 'Netlify'],
    imgSrc: '/projects/exp-handtracking.webp',
    githubUrl: 'https://github.com/RyukaAngga/handtrackingtrend',
    liveUrl: 'https://handtrackingtrend.netlify.app/',
    year: '2026',
  },
  {
    id: 'pribadi-avenoir',
    category: 'Projek Pribadi',
    title: 'Avenoir Kitchen',
    subtitle: 'Sistem pemesanan restoran berbasis QR Code meja dengan Kitchen Display System dan verifikasi kasir.',
    overview:
      'Avenoir Kitchen (proyek UJIKOM Level 2 PPLG) adalah sistem order dan manajemen restoran modern yang memungkinkan pelanggan memindai QR Code unik di meja untuk memesan mandiri, sementara dapur dan kasir memproses pesanan secara terintegrasi.',
    highlights: [
      'Self-Service Ordering via QR Code meja yang otomatis dibuat dinamis saat meja baru ditambahkan',
      'Kitchen Display System (KDS) real-time bagi koki (Pending, Diproses, Siap Disajikan)',
      'Anti-fraud cashier verification dengan scan QR bukti transaksi khusus untuk pembayaran tunai',
      'Simulasi dual-payment (Tunai & QRIS) serta dashboard manajemen menu dan transaksi berbasis AdminLTE',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Vite', 'AdminLTE', 'Bootstrap', 'Railway'],
    imgSrc: '/projects/exp-avenoir.webp',
    fullImgSrc: '/projects/exp-avenoir-full.webp',
    githubUrl: 'https://github.com/RyukaAngga/Avenoir_Kitchen',
    liveUrl: 'https://web-production-f8d4b.up.railway.app/',
    reportUrl: 'https://drive.google.com/file/d/1WcHKWIuKO8ofg-o_75OL3LYkbiBMYMA6/view?usp=sharing',
    year: '2026',
  },
  {
    id: 'pribadi-bufly',
    category: 'Projek Pribadi',
    title: 'BUFLY Perpustakaan Digital Sekolah',
    subtitle: 'Website perpustakaan digital sekolah multi-role (Siswa & Admin) untuk sirkulasi buku real-time.',
    overview:
      'BUFLY mendigitalisasi operasional perpustakaan sekolah agar proses pencarian katalog, pengajuan peminjaman, verifikasi admin, dan pemantauan stok buku berjalan akurat tanpa pencatatan kertas manual.',
    highlights: [
      'Pemisahan hak akses Siswa dan Admin dengan autentikasi registrasi domain sekolah',
      'Katalog buku interaktif dengan filter kategori, pencarian instan, dan sorotan Most Popular Picks',
      'Pengajuan peminjaman serta konfirmasi pengembalian mandiri langsung dari panel siswa',
      'Dashboard statistik admin untuk mengelola koleksi buku, persetujuan pinjam, dan riwayat kembali',
    ],
    stack: ['Laravel 12', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    imgSrc: '/projects/exp-bufly.webp',
    fullImgSrc: '/projects/exp-bufly-full.webp',
    githubUrl: 'https://github.com/RyukaAngga/BUFLY_PerpustakaanDigitalSekolah',
    year: '2026',
  },
  {
    id: 'pribadi-items-inventory',
    category: 'Projek Pribadi',
    title: 'Inventory System Management',
    subtitle: 'Aplikasi manajemen gudang dan stok barang terintegrasi dengan pengajuan barang dan ekspor DataTables.',
    overview:
      'Aplikasi manajemen inventaris dan gudang (proyek UJIKOM PPLG) yang menangani seluruh siklus operasional barang: mulai dari pendataan master barang beserta upload gambar, klasifikasi kategori, pengajuan barang karyawan, hingga transaksi barang masuk dan keluar dengan penyesuaian stok otomatis.',
    highlights: [
      'Master barang (CRUD) dengan upload gambar otomatis, fallback default, dan pembersihan file lama',
      'Alur pengajuan barang multi-status (Menunggu, Disetujui, Ditolak) terhubung relasi user dan barang',
      'Pencatatan barang masuk (increment stok) dan barang keluar dengan validasi kecukupan stok',
      'Integrasi DataTables dengan pencarian instan serta ekspor Copy, CSV, Excel, PDF, dan Print',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'AdminLTE 3', 'Bootstrap 4', 'DataTables', 'SweetAlert2'],
    imgSrc: '/projects/exp-items-inventory.svg',
    githubUrl: 'https://github.com/RyukaAngga/items_inventory',
    reportUrl: 'https://drive.google.com/file/d/1sH_ir0Vlh3SD19AdBM0Wjv_94LH4aUAL/view?usp=sharing',
    year: '2026',
  },

  // ======================== PROJEK KLIEN ========================
  {
    id: 'klien-zrilperpus',
    category: 'Projek Klien',
    title: 'ZrilPerpus (Perpustakaan · Nazriel)',
    subtitle: 'Projek joki tugas perpustakaan untuk Nazriel berbasis Laravel dan Blade untuk manajemen katalog buku.',
    overview:
      'Projek joki pengembangan sistem perpustakaan digital berbasis Laravel untuk tugas UJIKOM klien (Nazriel). Dirancang dengan struktur MVC yang bersih menggunakan Blade templating untuk pengelolaan buku dan operasional perpustakaan.',
    highlights: [
      'Projek joki UJIKOM dengan struktur backend Laravel dan templating Blade modular',
      'Pengelolaan data koleksi buku serta informasi perpustakaan terstruktur',
      'Integrasi basis data relasional MySQL dengan migrasi skema rapi',
    ],
    stack: ['Laravel', 'PHP', 'Blade', 'MySQL'],
    imgSrc: '/projects/exp-zrilperpus.svg',
    githubUrl: 'https://github.com/RyukaAngga/zrilperpus',
    year: '2026',
  },
  {
    id: 'klien-sarpras-dea',
    category: 'Projek Klien',
    title: 'Sarpras Purple Portal (Pengaduan Sarana · Dea)',
    subtitle: 'Projek joki tugas pengaduan sarana untuk Dea dengan multi-role Admin & Pengguna di Purple Template.',
    overview:
      'Projek joki aplikasi pelaporan dan manajemen sarana prasarana sekolah berbasis Laravel untuk tugas UJIKOM klien (Dea). Memisahkan alur kerja Admin dan Pengguna secara jelas agar setiap pengaduan kerusakan fasilitas dapat dipantau hingga tuntas.',
    highlights: [
      'Projek joki UJIKOM dengan autentikasi dan dashboard terpisah untuk Admin dan Pengguna',
      'Modul CRUD master sarana prasarana dan pengelolaan tiket pengaduan',
      'Antarmuka terintegrasi Purple Admin Template yang bersih dan responsif',
    ],
    stack: ['Laravel', 'PHP', 'Blade', 'CSS', 'MySQL'],
    imgSrc: '/projects/exp-sarpras-dea.svg',
    githubUrl: 'https://github.com/RyukaAngga/sarprasusepurpletemplate',
    year: '2026',
  },
  {
    id: 'klien-perpus-siti',
    category: 'Projek Klien',
    title: 'Perpus Purple Portal (Perpustakaan · Siti)',
    subtitle: 'Projek joki tugas perpustakaan untuk Siti multi-role (Admin & Siswa) dengan peminjaman dan pengembalian.',
    overview:
      'Projek joki sistem informasi perpustakaan digital berbasis Laravel dengan tampilan Purple Admin Template untuk tugas UJIKOM klien (Siti). Mendukung manajemen katalog buku, kategori, data pengguna, serta sirkulasi pinjam dan kembali buku oleh siswa.',
    highlights: [
      'Projek joki UJIKOM dengan panel Admin lengkap: buku, kategori, user, peminjaman, dan pengembalian',
      'Panel Siswa khusus untuk menelusuri daftar buku dan mengajukan peminjaman',
      'Arsitektur controller terpisah antara Admin dan Siswa agar hak akses aman',
    ],
    stack: ['Laravel', 'PHP', 'Blade', 'CSS', 'MySQL'],
    imgSrc: '/projects/exp-perpus-siti.svg',
    githubUrl: 'https://github.com/RyukaAngga/perpususepurpletemplate',
    year: '2026',
  },
  {
    id: 'klien-pengaduan-keysha',
    category: 'Projek Klien',
    title: 'Pengaduan Sarana Sekolah (Keysha)',
    subtitle: 'Projek joki tugas pengaduan sarana untuk Keysha lengkap dengan pelacakan status perbaikan Admin & Siswa.',
    overview:
      'Projek joki sistem web pengaduan sarana dan prasarana sekolah berbasis Laravel untuk tugas UJIKOM klien (Keysha). Menghubungkan laporan kerusakan dari siswa dengan modul penanganan dan pencatatan perbaikan oleh pihak admin sekolah.',
    highlights: [
      'Projek joki UJIKOM dengan pemisahan penuh controller Admin dan Siswa',
      'Pelaporan keluhan sarana oleh siswa yang langsung masuk ke antrean tindak lanjut admin',
      'Pelacakan status perbaikan fasilitas secara transparan di kedua sisi pengguna',
    ],
    stack: ['Laravel', 'PHP', 'JavaScript', 'Blade', 'MySQL'],
    imgSrc: '/projects/exp-pengaduan-keysha.svg',
    githubUrl: 'https://github.com/RyukaAngga/pengaduanSaranaSekolah',
    year: '2026',
  },
  {
    id: 'klien-inventory-ayudia',
    category: 'Projek Klien',
    title: 'Inventory Ayudia (Kelola Inventaris · Ayudia)',
    subtitle: 'Projek joki tugas kelola inventory untuk Ayudia dengan manajemen barang, supplier, dan stok masuk/keluar.',
    overview:
      'Projek joki aplikasi web pengelolaan inventaris berbasis Laravel untuk tugas UJIKOM klien (Ayudia) yang mencakup autentikasi pengguna, pengelolaan master barang, jenis barang, relasi supplier, hingga pencatatan arus stok masuk dan keluar.',
    highlights: [
      'Projek joki UJIKOM dengan manajemen User, Jenis Barang, Master Barang, dan Data Supplier',
      'Pencatatan transaksi Barang Masuk dan Barang Keluar terintegrasi dashboard',
      'Proteksi halaman dengan autentikasi login dan session Laravel',
    ],
    stack: ['Laravel', 'PHP', 'JavaScript', 'Blade', 'MySQL'],
    imgSrc: '/projects/exp-inventory-ayudia.svg',
    githubUrl: 'https://github.com/RyukaAngga/inventory_ayudia',
    year: '2026',
  },
  {
    id: 'klien-inventorilesgo',
    category: 'Projek Klien',
    title: 'InventoriLesgo (Kelola Inventaris · Siti)',
    subtitle: 'Projek joki tugas kelola inventory untuk Siti dengan alur pengajuan barang dan arus stok masuk/keluar.',
    overview:
      'Projek joki sistem inventaris gudang berbasis Laravel untuk tugas klien (Siti) yang memfasilitasi alur pengajuan barang (request workflow), manajemen kategori dan stok barang, serta rekap transaksi masuk dan keluar.',
    highlights: [
      'Projek joki dengan modul Pengajuan Barang yang terhubung ke Barang Masuk dan Barang Keluar',
      'Pengelolaan Master Barang, Jenis Barang, dan Manajemen User terpusat',
      'Dashboard ringkasan operasional inventaris dengan autentikasi login/logout',
    ],
    stack: ['Laravel', 'PHP', 'JavaScript', 'Blade', 'MySQL'],
    imgSrc: '/projects/exp-inventorilesgo.svg',
    githubUrl: 'https://github.com/RyukaAngga/inventorilesgo',
    year: '2026',
  },
]

export const ALL_EXPERIENCES: ExperienceEntry[] = [
  ...PROJECT_EXPERIENCES,
  ...CERTIFICATES.map<ExperienceEntry>((cert) => ({
    id: cert.id,
    category: 'Sertifikat',
    title: cert.title,
    subtitle: cert.issuer,
    overview: `Sertifikat resmi yang diterbitkan oleh ${cert.issuer} untuk Fachri Angga Pratama.`,
    highlights: ['Dokumen asli tersedia untuk dilihat langsung dalam format PDF/Gambar'],
    stack: ['Verified Certificate', cert.year],
    imgSrc: cert.imgSrc,
    documentUrl: cert.href,
    year: cert.year,
  })),
]
