export interface NavItem {
  label: string
  href: string
}

export interface ServiceItem {
  title: string
  description: string
  tag: string
}

export interface CaseStudyItem {
  client: string
  sector: string
  result: string
  summary: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const COMPANY_SEO = {
  brandName: 'NusaTech Digital',
  legalName: 'PT NusaTech Digital Indonesia',
  title: 'NusaTech Digital — Solusi Pengembangan Web & Cloud Enterprise',
  description:
    'PT NusaTech Digital membantu perusahaan membangun aplikasi web, arsitektur cloud, dan sistem terintegrasi yang andal, aman, serta siap berskala.',
  ogImagePath: '/images/hero-office.jpg',
  email: 'halo@nusatech.id',
  phone: '+62 21 5550 1890',
  address: 'Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan 12190',
} as const

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontak', href: '#kontak' },
]

export const TRUST_STATS = [
  { value: '120+', label: 'Klien Korporasi' },
  { value: '99.9%', label: 'Uptime SLA Produksi' },
  { value: '8+ Tahun', label: 'Pengalaman Rekayasa' },
] as const

export const ABOUT_HIGHLIGHTS = [
  'Arsitektur modular yang mudah dirawat oleh tim internal Anda.',
  'Standar keamanan OWASP dan audit performa sebelum rilis produksi.',
  'Dukungan teknis dedicated 24/7 dengan perjanjian SLA tertulis.',
] as const

export const SERVICES: readonly ServiceItem[] = [
  {
    tag: 'Web Engineering',
    title: 'Pengembangan Web & Portal Korporasi',
    description:
      'Membangun situs perusahaan, portal pelanggan, dan aplikasi web berkinerja tinggi dengan fondasi SEO teknis yang kuat.',
  },
  {
    tag: 'Cloud & DevOps',
    title: 'Arsitektur Cloud & Otomasi Deploy',
    description:
      'Desain infrastruktur cloud yang hemat biaya, zero-downtime deployment, serta monitoring real-time untuk beban trafik tinggi.',
  },
  {
    tag: 'System Integration',
    title: 'Integrasi API & Modernisasi Sistem',
    description:
      'Menghubungkan ERP, payment gateway, dan sistem legacy perusahaan melalui API yang terstruktur dan terdokumentasi.',
  },
  {
    tag: 'Security & QA',
    title: 'Audit Performa & Keamanan Aplikasi',
    description:
      'Pengujian beban, optimasi Core Web Vitals, dan penutupan celah keamanan sebelum sistem digunakan secara luas.',
  },
]

export const CASE_STUDIES: readonly CaseStudyItem[] = [
  {
    client: 'Bank Nusantara Mandiri',
    sector: 'Perbankan & Fintech',
    result: 'Waktu muat halaman turun 48%',
    summary: 'Modernisasi portal layanan nasabah dengan arsitektur SSR dan integrasi API inti.',
  },
  {
    client: 'Logistik Cepat Persada',
    sector: 'Rantai Pasok Nasional',
    result: '1,2 juta pelacakan resi/hari',
    summary: 'Dashboard operasional dan portal pelacakan real-time untuk 34 kota distribusi.',
  },
  {
    client: 'Surya Ritel Group',
    sector: 'Ritel Omnichannel',
    result: 'Konversi organik naik 35%',
    summary: 'Konsolidasi katalog produk nasional dengan struktur URL dan schema markup terpadu.',
  },
]

export const FAQS: readonly FaqItem[] = [
  {
    question: 'Berapa lama estimasi pengerjaan website atau sistem perusahaan?',
    answer:
      'Untuk company profile dan landing page korporasi umumnya 3–5 minggu. Untuk aplikasi web kustom dan integrasi sistem, estimasi berada di 8–16 minggu bergantung ruang lingkup.',
  },
  {
    question: 'Apakah website yang dibangun sudah memenuhi standar SEO teknis?',
    answer:
      'Ya. Setiap proyek menyertakan struktur heading semantik, meta tags lengkap, canonical URL, Open Graph, schema JSON-LD, sitemap XML, dan konfigurasi robots.txt.',
  },
  {
    question: 'Apakah tersedia layanan pemeliharaan setelah sistem live?',
    answer:
      'Tersedia. Kami menyediakan paket maintenance bulanan mencakup pembaruan keamanan, pemantauan uptime, backup berkala, dan dukungan teknis sesuai SLA.',
  },
  {
    question: 'Bagaimana proses serah terima source code dan dokumentasi?',
    answer:
      'Seluruh source code, konfigurasi deployment, dan dokumentasi teknis diserahkan penuh ke repositori perusahaan Anda pada akhir fase implementasi.',
  },
]
