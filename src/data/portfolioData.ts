import {
  Project,
  Service,
  ExperienceItem,
  AchievementHighlight,
  Language,
  ProjectFilterKey,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Azzahra Atika',
  shortName: 'Azzahra',
  university: 'Universitas Komputama',
  email: 'azzahraatika0608@gmail.com',
  github: 'https://github.com/azr1306',
  githubUsername: 'azr1306',
  canvaUrl: 'https://yugyghuh.my.canva.site/dahcxsafgzc',
  umkmPdfUrl: '/assets/aistudio/UTS_KOMBIS_AzzahraAtikaSari_265720003_43d721e1.pdf',
  pklPhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_12.32.58_deb9fa9c.jpeg',
  pklCertUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.36_e8149e97.jpeg',
  lksPhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.25.10_2bf0abc1.jpeg',
  apbdCertUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.14_9075d08d.jpeg',
  apbnPdfUrl: '/assets/aistudio/3d505145-d342-4402-b4b7-9db7c566abab_07943615.pdf',
  apbnCoverUrl: '/assets/images/apbn_2024_cert_cover.jpg',
  portraitImage: '/assets/aistudio/Foto_KTM_819f96bd.jpeg',
  location: 'Indonesia',
};

interface LocalizedContent {
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    resume: string;
    contact: string;
    resumeCv: string;
    contactMe: string;
  };
  hero: {
    badgeTop: string;
    greeting: string;
    bioBeforeUni: string;
    bioAfterUni: string;
    specialtiesTitle: string;
    specialtiesCount: string;
    specialties: {
      title: string;
      desc: string;
      href: string;
    }[];
    photoCaptionSub: string;
    floatingCards: {
      topTitle: string;
      topSub: string;
      leftTitle: string;
      leftSub: string;
      rightTitle: string;
      rightSub: string;
    };
    kpis: {
      value: string;
      title: string;
      sub: string;
    }[];
  };
  about: {
    badge: string;
    heading: string;
    introBeforeUni: string;
    introAfterUni: string;
    pillars: {
      title: string;
      desc: string;
    }[];
    skillsTitle: string;
    skillsBadge: string;
    skillGroups: {
      business: string;
      uiUx: string;
      tools: string;
    };
  };
  services: {
    badge: string;
    heading: string;
    subtitle: string;
    deliverablesLabel: string;
    cta: string;
    items: Service[];
  };
  portfolio: {
    badge: string;
    heading: string;
    subtitle: string;
    filters: { key: ProjectFilterKey; label: string }[];
    openDetail: string;
    learnMore: string;
    modalCaseStudy: string;
    modalProblemTitle: string;
    modalSolutionTitle: string;
    modalFeaturesTitle: string;
    modalRoleTitle: string;
    modalToolsTitle: string;
    modalDeliverablesTitle: string;
    modalClose: string;
    items: Project[];
  };
  resume: {
    badge: string;
    heading: string;
    subtitle: string;
    previewCvBtn: string;
    downloadPdfBtn: string;
    statusPrefix: string;
    focusLabel: string;
    education: ExperienceItem[];
    experiencesBadge: string;
    experiencesTitle: string;
    experiencesSubtitle: string;
    viewPdfCertLabel: string;
    experiences: AchievementHighlight[];
  };
  contact: {
    badge: string;
    heading: string;
    subtitle: string;
    emailCardTitle: string;
    openEmailBtn: string;
    copyEmailBtn: string;
    copiedLabel: string;
    githubCardTitle: string;
    visitGithubBtn: string;
    statusText: string;
    statusSub: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjects: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successDescBefore: string;
    successAgainBtn: string;
  };
  footer: {
    subtitle: string;
    rights: string;
    vercelNote: string;
    backToTop: string;
  };
  cvModal: {
    titlePrefix: string;
    downloadPdfBtn: string;
    downloadingLabel: string;
    printBtn: string;
    roleSubtitle: string;
    focusLine: string;
    summaryTitle: string;
    educationTitle: string;
    experienceTitle: string;
    competitionsTitle: string;
    projectsTitle: string;
    skillsTitle: string;
    bioLong: string;
    pklSummaryTitle: string;
    pklSummaryPeriod: string;
    pklSummaryPlace: string;
    pklSummaryDesc: string;
    competitions: {
      title: string;
      organizer: string;
      period: string;
      desc: string;
    }[];
  };
  skills: {
    businessSystem: string[];
    uiUx: string[];
    technicalTools: string[];
  };
}

export const PORTFOLIO_CONTENT: Record<Language, LocalizedContent> = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      services: 'Layanan',
      portfolio: 'Pengalaman & Proyek',
      resume: 'Pendidikan & Pengalaman',
      contact: 'Kontak',
      resumeCv: 'Unduh CV PDF',
      contactMe: 'Hubungi Saya',
    },
    hero: {
      badgeTop: 'SISTEM INFORMASI · BISNIS & UI/UX',
      greeting: 'Hey! Saya',
      bioBeforeUni: 'Mahasiswa Sistem Informasi di',
      bioAfterUni:
        'dengan ketertarikan seimbang pada analisis proses bisnis, perancangan antarmuka digital (UI/UX Design), pengalaman lapangan operasional perbankan syariah, prestasi lomba akuntansi & keuangan negara, serta eksplorasi desain grafis.',
      specialtiesTitle: 'Fokus & Keahlian Utama',
      specialtiesCount: '3 Spesialisasi',
      specialties: [
        {
          title: 'Analisis Proses Bisnis & Digitalisasi UMKM',
          desc: 'Pemetaan Masalah Usaha, QRIS, Pembukuan & Strategi Bisnis',
          href: '#portfolio',
        },
        {
          title: 'Perancangan UI/UX, Desain & Editing Visual',
          desc: 'Figma, Canva Portfolio, Layout & Interaksi Human-Centered',
          href: '#portfolio',
        },
        {
          title: 'Pengalaman PKL & Kompetisi Akuntansi/Keuangan',
          desc: 'BSI KCP Cilacap Kroya, LKS Akuntansi Cilacap 2025, APBD & APBN 2024',
          href: '#portfolio',
        },
      ],
      photoCaptionSub: 'Universitas Komputama · Sistem Informasi',
      floatingCards: {
        topTitle: 'Analisis Bisnis',
        topSub: 'UMKM & APBN/APBD',
        leftTitle: 'Desain & UI/UX',
        leftSub: 'Canva & Figma',
        rightTitle: 'PKL & Lomba',
        rightSub: 'BSI · LKS · Kemenkeu',
      },
      kpis: [
        {
          value: '6 Bln',
          title: 'Pengalaman PKL Perbankan',
          sub: 'BSI KCP Cilacap Kroya',
        },
        {
          value: '4+',
          title: 'Pengalaman & Proyek Utama',
          sub: 'PKL, Lomba Nasional/Kab, UMKM & Desain',
        },
        {
          value: '50:50',
          title: 'Sinergi Bisnis & UI/UX',
          sub: 'Analisis Sistem & Desain Produk',
        },
      ],
    },
    about: {
      badge: 'TENTANG SAYA',
      heading: 'Menyelaraskan Kebutuhan Bisnis dengan Desain Produk yang Human-Centered',
      introBeforeUni: 'Sebagai mahasiswa Sistem Informasi di',
      introAfterUni:
        'fokus saya terbagi seimbang antara memahami cara kerja proses bisnis di lapangan, melakukan analisis solusi teknologi untuk UMKM, dan menyalurkan ketertarikan di bidang perancangan UI/UX serta desain visual.',
      pillars: [
        {
          title: 'Analisis Proses Bisnis & UMKM',
          desc: 'Mengidentifikasi masalah operasional usaha secara nyata dan merumuskan solusi teknologi yang realistis, hemat biaya, dan mudah diadopsi pelaku usaha.',
        },
        {
          title: 'Perancangan UI/UX & Dunia Desain',
          desc: 'Memiliki ketertarikan kuat pada estetika visual, editing kreatif, tipografi, dan perancangan antarmuka yang komunikatif serta nyaman digunakan pengguna.',
        },
        {
          title: 'Pengalaman Praktik Lapangan',
          desc: 'Membawa kedisiplinan kerja, etika pelayanan nasabah, dan pemahaman alur administrasi sistem perbankan dari pengalaman PKL selama 6 bulan di BSI KCP Cilacap Kroya.',
        },
      ],
      skillsTitle: 'Keahlian & Toolkit Utama',
      skillsBadge: 'Sistem Informasi, Bisnis & UI/UX',
      skillGroups: {
        business: 'Analisis & Proses Bisnis',
        uiUx: 'UI/UX, Desain & Editing',
        tools: 'Tools & Fondasi Teknis',
      },
    },
    services: {
      badge: 'LAYANAN & KOMPETENSI',
      heading: 'Layanan & Solusi yang Saya Tawarkan',
      subtitle:
        'Menggabungkan ketajaman analisis bisnis dengan kepekaan visual desain untuk menghasilkan solusi digital yang fungsional dan menarik.',
      deliverablesLabel: 'Ruang Lingkup & Hasil Kerja:',
      cta: 'Diskusikan Proyek',
      items: [
        {
          id: 'business-process-analysis',
          number: '01',
          title: 'Analisis Proses Bisnis & Digitalisasi UMKM',
          description:
            'Menganalisis kendala operasional usaha kecil maupun organisasi, memetakan alur kerja, serta merekomendasikan penerapan teknologi digital yang tepat guna.',
          details: [
            'Identifikasi Masalah Bisnis & Riset Lapangan',
            'Rekomendasi Pembayaran Digital (QRIS) & Pembukuan',
            'Simulasi Perhitungan Modal, Omzet & Keuntungan',
            'Business Process Modeling (BPMN 2.0) & SOP',
          ],
          icon: 'Briefcase',
        },
        {
          id: 'ui-ux-design',
          number: '02',
          title: 'Perancangan UI/UX & Desain Visual',
          description:
            'Merancang tampilan antarmuka web dan mobile serta materi desain grafis dan editing visual yang rapi, modern, dan memikat perhatian audiens.',
          details: [
            'Wireframing & Arsitektur Informasi (IA)',
            'High-Fidelity Interface Design di Figma',
            'Desain Grafis, Presentasi & Editing Visual (Canva)',
            'Desain Responsif & Konsistensi Tipografi',
          ],
          icon: 'Layout',
        },
        {
          id: 'requirement-engineering',
          number: '03',
          title: 'Analisis Kebutuhan & Pemodelan Sistem',
          description:
            'Menyusun spesifikasi kebutuhan sistem informasi yang jelas agar tujuan bisnis dapat diterjemahkan secara akurat ke dalam aplikasi.',
          details: [
            'Business Requirement Document (BRD) & PRD',
            'Use Case Diagram & Skenario Aktor',
            'Rancangan Ide Aplikasi Sederhana Berbasis Kebutuhan',
            'Tahapan Implementasi & Evaluasi Bertahap',
          ],
          icon: 'Layers',
        },
        {
          id: 'usability-research',
          number: '04',
          title: 'Riset Pengguna & Administrasi Layanan',
          description:
            'Memahami perilaku pengguna dan nasabah secara langsung untuk memastikan alur layanan berjalan cepat, terstruktur, dan memuaskan.',
          details: [
            'Observasi & Wawancara Kebutuhan Pengguna',
            'Pemetaan Customer Journey & Titik Kendala',
            'Pengelolaan Administrasi & Ketelitian Data',
            'Evaluasi Kemudahan Pemakaian Sistem',
          ],
          icon: 'Users',
        },
      ],
    },
    portfolio: {
      badge: 'PENGALAMAN & PROYEK',
      heading: 'Pengalaman & Proyek',
      subtitle:
        'Rangkuman pengalaman Praktik Kerja Lapangan 6 bulan di BSI KCP Cilacap Kroya, prestasi Lomba LKS Akuntansi Kabupaten Cilacap 2025, Finalis Bedah Data APBD & Cerdas Cermat APBN 2024, studi digitalisasi UMKM, serta karya desain & editing.',
      filters: [
        { key: 'all', label: 'Semua' },
        { key: 'pkl', label: 'Pengalaman PKL' },
        { key: 'competition', label: 'Pengalaman Lomba' },
        { key: 'business', label: 'Analisis UMKM' },
        { key: 'design', label: 'Desain & Editing' },
      ],
      openDetail: 'Lihat Detail Lengkap',
      learnMore: 'Buka Detail',
      modalCaseStudy: 'Pengalaman & Proyek',
      modalProblemTitle: 'Konteks & Tantangan Utama',
      modalSolutionTitle: 'Kontribusi, Solusi & Pendekatan',
      modalFeaturesTitle: 'Poin Utama & Pencapaian',
      modalRoleTitle: 'Peran & Fokus',
      modalToolsTitle: 'Perangkat & Metode',
      modalDeliverablesTitle: 'Hasil & Lampiran',
      modalClose: 'Tutup Pratinjau',
      items: [
        {
          id: 'pkl-bsi-kroya',
          title: 'Pengalaman PKL 6 Bulan — Bank Syariah Indonesia (BSI) KCP Cilacap Kroya',
          categoryKey: 'pkl',
          categoryLabel: 'Pengalaman PKL · 6 Bulan',
          subtitle: 'Praktik Kerja Lapangan di Sektor Operasional & Layanan Perbankan Syariah',
          visualType: 'photo',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_12.32.58_deb9fa9c.jpeg',
          extraImage: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.36_e8149e97.jpeg',
          gallery: [
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_12.32.58_deb9fa9c.jpeg',
              title: 'Dokumentasi Tim BSI KCP Cilacap Kroya',
              subtitle: 'Kegiatan kebersamaan & praktik kerja lapangan selama 6 bulan di lingkungan BSI',
            },
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.36_e8149e97.jpeg',
              title: 'Sertifikat Resmi PKL — BSI Kroya Cilacap',
              subtitle: 'No. 337/29.15/PKL/XII/2025 · Pelaksanaan 14 Juli – 31 Desember 2025',
            },
          ],
          period: '14 Jul – 31 Des 2025 (6 Bulan)',
          location: 'BSI KCP Cilacap Kroya',
          overview:
            'Menjalani Praktik Kerja Lapangan (PKL) secara langsung selama 6 bulan penuh (14 Juli – 31 Desember 2025) di PT Bank Syariah Indonesia Tbk (BSI) KCP Cilacap Kroya, belajar budaya kerja profesional, ketelitian administrasi perbankan, dan pelayanan nasabah.',
          problem:
            'Lingkungan perbankan syariah menuntut ketelitian tinggi, kepatuhan terhadap SOP operasional, kecepatan komunikasi dengan nasabah, serta kerapian dokumentasi data agar seluruh alur layanan berjalan tanpa kesalahan.',
          solution:
            'Beradaptasi aktif selama 6 bulan dalam mendukung operasional harian kantor cabang pembantu, membantu pengelolaan administrasi dokumen, mendampingi koordinasi tim, serta mengasah etika komunikasi dan kedisiplinan kerja.',
          role: ['Peserta PKL (6 Bulan)', 'Dukungan Administrasi', 'Pelayanan & Koordinasi Tim'],
          tools: ['Administrasi Perbankan', 'Microsoft Office', 'SOP Layanan Syariah', 'Kerja Tim'],
          deliverables: [
            'Sertifikat Resmi PKL No. 337/29.15/PKL/XII/2025 (BSI Kroya Cilacap)',
            'Dokumentasi Pengalaman PKL 6 Bulan di BSI KCP Cilacap Kroya',
            'Dukungan Kelancaran Arsip & Administrasi Operasional Cabang',
          ],
          metrics: [
            { label: 'Durasi PKL', value: '6 Bulan' },
            { label: 'Lokasi Kantor', value: 'KCP Kroya' },
            { label: 'Sertifikat', value: 'Terverifikasi' },
          ],
          keyFeatures: [
            'Menjalani praktik kerja intensif 14 Juli – 31 Desember 2025 di lingkungan perbankan syariah profesional',
            'Memahami alur proses bisnis perbankan, ketelitian verifikasi berkas, dan etika pelayanan nasabah',
            'Mendapatkan sertifikat kelulusan PKL resmi yang ditandatangani Pimpinan BSI KCP Cilacap Kroya',
            'Mengembangkan kedisiplinan waktu, tanggung jawab kerja, dan kemampuan komunikasi interpersonal',
          ],
        },
        {
          id: 'pengalaman-lomba-akuntansi-keuangan',
          title:
            'Pengalaman Lomba — LKS Akuntansi Kab. Cilacap 2025, Finalis Bedah Data APBD & Cerdas Cermat APBN 2024',
          categoryKey: 'competition',
          categoryLabel: 'Pengalaman Lomba · Nasional & Kab.',
          subtitle:
            'Rekam Jejak Kompetisi Akuntansi 2025, Analisis Data APBD 2024 & Olimpiade APBN Kementerian Keuangan RI',
          visualType: 'competition-cert',
          image: '/assets/images/apbn_2024_cert_cover.jpg',
          gallery: [
            {
              src: '/assets/images/apbn_2024_cert_cover.jpg',
              title: 'Finalis Lomba Cerdas Cermat APBN Tahun 2024',
              subtitle:
                'Sertifikat Kementerian Keuangan RI (SERT-5963/CCA.01/2024 · Jakarta, 16 September 2024)',
            },
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.25.10_2bf0abc1.jpeg',
              title: 'Peserta Lomba Kompetensi Siswa (LKS) Akuntansi Tingkat Kabupaten Cilacap 2025',
              subtitle: 'Mata Lomba Akuntansi Tingkat Kabupaten Cilacap Tahun 2025 (22 Januari 2025)',
            },
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.14_9075d08d.jpeg',
              title: 'Finalis Lomba Bedah Data APBD Tahun 2024',
              subtitle:
                'Kementerian Keuangan RI — DJPK (Sert-917/PAR/BDAPBD/DJPK/2024 · Jakarta, 31 Mei 2024)',
            },
          ],
          period: '2024 – 2025',
          location: 'Kab. Cilacap & Nasional (Kemenkeu RI)',
          overview:
            'Mengikuti berbagai kompetisi bergengsi di bidang akuntansi, analisis data anggaran daerah, dan literasi keuangan negara: Lomba LKS Akuntansi Tingkat Kabupaten Cilacap Tahun 2025, Finalis Lomba Bedah Data APBD 2024 (DJPK Kemenkeu RI), serta Finalis Lomba Cerdas Cermat APBN 2024 (Kemenkeu RI).',
          problem:
            'Kompetisi akuntansi dan analisis anggaran publik menuntut ketepatan penyusunan laporan keuangan, kecepatan membaca data APBD/APBN nyata, serta kerja analitis di bawah batas waktu ketat.',
          solution:
            'Mempersiapkan pemahaman siklus akuntansi secara menyeluruh, membedah struktur pendapatan & belanja daerah (APBD) berbasis data terbuka, serta melatih ketangkasan analisis kebijakan fiskal APBN.',
          role: [
            'Peserta LKS Akuntansi Kab. Cilacap 2025',
            'Finalis Lomba Bedah Data APBD 2024',
            'Finalis Cerdas Cermat APBN 2024',
          ],
          tools: [
            'Siklus Akuntansi & Laporan Keuangan',
            'Analisis Data APBD (DJPK)',
            'Literasi Anggaran APBN',
            'Problem Solving & Ketelitian Data',
          ],
          deliverables: [
            'Sertifikat Cerdas Cermat APBN 2024 — Kementerian Keuangan RI (PDF & Sampul)',
            'Sertifikat Lomba Bedah Data APBD 2024 — Direktorat Jenderal Perimbangan Keuangan',
            'Dokumentasi Lomba LKS Mata Lomba Akuntansi Tingkat Kabupaten Cilacap Tahun 2025',
          ],
          metrics: [
            { label: 'Total Kompetisi', value: '3 Ajang' },
            { label: 'Skala Lomba', value: 'Nasional & Kab.' },
            { label: 'Bidang Utama', value: 'Akuntansi & Fiskal' },
          ],
          keyFeatures: [
            'Mengikuti Lomba Kompetensi Siswa (LKS) Mata Lomba Akuntansi Tingkat Kabupaten Cilacap Tahun 2025',
            'Finalis Lomba Bedah Data APBD Tahun 2024 diselenggarakan oleh Kementerian Keuangan RI (DJPK)',
            'Finalis Lomba Cerdas Cermat APBN Tahun 2024 diselenggarakan oleh Kementerian Keuangan RI',
            'Memperkuat fondasi analisis data keuangan, akuntansi bisnis, dan berpikir kritis berbasis bukti',
          ],
          pdfUrl: '/assets/aistudio/3d505145-d342-4402-b4b7-9db7c566abab_07943615.pdf',
          pdfLabel: 'Buka File Sertifikat Cerdas Cermat APBN 2024 (PDF)',
          pdfShortLabel: 'PDF Sertifikat APBN',
          pdfFileTitle: 'Sertifikat Cerdas Cermat APBN 2024 (Kemenkeu RI).pdf',
          pdfFileDesc:
            'Dokumen sertifikat resmi Olimpiade Cerdas Cermat APBN 2024 (SERT-5963/CCA.01/2024).',
          pdfDownloadName: 'Sertifikat_APBN_2024_AzzahraAtika.pdf',
        },
        {
          id: 'analisis-umkm-kios-sayur',
          title: 'Analisis Bisnis & Digitalisasi UMKM — Kios Sayur & Bumbu Dapur',
          categoryKey: 'business',
          categoryLabel: 'Analisis Bisnis & Teknologi',
          subtitle: 'Riset Masalah UMKM Pasar Induk Majenang & Solusi Teknologi Tepat Guna',
          visualType: 'umkm-pdf',
          image: '/assets/images/umkm_pdf_page1.jpg',
          period: 'Studi Proyek KOMBIS',
          location: 'Pasar Induk Majenang',
          overview:
            'Proyek analisis masalah nyata pada UMKM "Kios Sayur & Bumbu Dapur" di Pasar Induk Majenang untuk mencari hambatan operasional yang dapat dibantu dengan teknologi digital yang realistis dan mudah dipahami pedagang.',
          problem:
            'Ditemukan 4 kendala utama: pembayaran masih tunai (sering kesulitan kembalian), pencatatan keuangan manual tidak balance, manajemen stok sayur mudah busuk tanpa kontrol masuk-keluar, serta promosi hanya mengandalkan pembeli lewat.',
          solution:
            'Merancang paket solusi teknologi ringan modal minim: papan QRIS Statis untuk transaksi non-tunai, aplikasi BukuWarung untuk pencatatan pemasukan/pengeluaran, WhatsApp Business dengan sistem "Pre-Order Subuh" & paket masak siap olah, serta rencana implementasi 4 minggu.',
          role: ['Business Analyst', 'System Idea Designer', 'Financial Modeler'],
          tools: ['QRIS Statis', 'BukuWarung App', 'WhatsApp Business', 'Simulasi Keuangan'],
          deliverables: [
            'Dokumen Lengkap Studi Kasus Digitalisasi Kios Sayur (PDF)',
            'Simulasi Modal Rp 62,5 Juta, Omzet Rp 70,2 Juta & Laba Rp 7,7 Juta/Bulan',
            'Roadmap Implementasi Bertahap Minggu 1 s.d. Minggu 4',
          ],
          metrics: [
            { label: 'Estimasi Laba', value: 'Rp 7,7 Jt/Bln' },
            { label: 'Masalah Teratasi', value: '4 Poin Inti' },
            { label: 'Implementasi', value: '4 Minggu' },
          ],
          keyFeatures: [
            'Solusi QRIS Statis cetak akrilik agar penjual tidak perlu mengetik nominal di HP',
            'Integrasi pembukuan digital sederhana via BukuWarung (Pemasukan, Pengeluaran, Utang-Piutang)',
            'Strategi "Pre-Order Subuh" jam 05.00 via Status WhatsApp & paket sayur siap masak Rp 5rb–Rp 10rb',
            'Simulasi keuangan terukur: Modal belanja + operasional Rp 62.500.000 menghasilkan proyeksi laba bersih Rp 7.700.000/bulan',
          ],
          pdfUrl: '/assets/aistudio/UTS_KOMBIS_AzzahraAtikaSari_265720003_43d721e1.pdf',
          pdfLabel: 'Unduh / Lihat File PDF Analisis UMKM',
          pdfShortLabel: 'PDF UTS KOMBIS',
          pdfFileTitle: 'UTS_KOMBIS_AzzahraAtikaSari_265720003.pdf',
          pdfFileDesc:
            'Lampiran asli analisis digitalisasi UMKM Kios Sayur & Bumbu Dapur (3 Halaman).',
          pdfDownloadName: 'Analisis_UMKM_AzzahraAtika.pdf',
        },
        {
          id: 'projek-editing-desain',
          title: 'Eksplorasi Dunia Desain & Editing Visual — Portofolio Kreatif',
          categoryKey: 'design',
          categoryLabel: 'Desain & Editing Visual',
          subtitle: 'Ketertarikan pada Dunia Desain Grafis, Layout Visual & Editing Kreatif',
          visualType: 'design-canva',
          image: '/assets/images/canva_editing_2.jpg',
          extraImage: '/assets/images/canva_editing_1.jpg',
          period: 'Karya Pilihan',
          location: 'Canva Showcase',
          overview:
            'Saya memiliki ketertarikan yang kuat pada dunia desain dan editing visual. Bagi saya, desain bukan sekadar memperindah tampilan, melainkan cara menyampaikan informasi, membangun identitas merek, dan menciptakan pengalaman visual yang berkesan.',
          problem:
            'Informasi atau pesan bisnis yang bagus sering kali kurang dilirik audiens apabila disajikan dengan tata letak yang kaku, hierarki visual yang kurang jelas, atau komposisi warna yang tidak selaras.',
          solution:
            'Mengeksplorasi berbagai proyek editing dan perancangan visual menggunakan Canva dan Figma—memadukan tipografi modern, keseimbangan whitespace, pemilihan warna harmonis, serta alur visual yang komunikatif untuk materi digital maupun presentasi.',
          role: ['Visual Designer', 'Content Editor', 'UI/UX Enthusiast'],
          tools: ['Canva Design', 'Figma', 'Visual Editing', 'Color & Typography'],
          deliverables: [
            'Kumpulan Karya Desain & Editing di Situs Portofolio Canva',
            'Komposisi Layout Poster, Konten Digital & Identitas Visual',
            'Pendekatan Estetika Desain yang Mendukung Perancangan UI/UX',
          ],
          metrics: [
            { label: 'Fokus Kreatif', value: 'Visual & UI' },
            { label: 'Platform Karya', value: 'Canva Site' },
            { label: 'Minat Utama', value: '100% Desain' },
          ],
          keyFeatures: [
            'Mengapa saya tertarik pada dunia desain: desain menggabungkan kreativitas bebas dengan pemecahan masalah komunikasi visual',
            'Menyusun tata letak (layout), komposisi warna, dan tipografi agar pesan langsung dipahami dalam hitungan detik',
            'Melatih kepekaan estetika melalui proyek editing dan publikasi karya langsung di platform Canva',
            'Menjadi fondasi kuat yang melengkapi keahlian perancangan UI/UX dan presentasi solusi bisnis',
          ],
          externalUrl: 'https://yugyghuh.my.canva.site/dahcxsafgzc',
          externalLabel: 'Buka Portofolio Desain & Editing (Canva)',
        },
      ],
    },
    resume: {
      badge: 'PENDIDIKAN & PENGALAMAN',
      heading: 'Pendidikan & Pengalaman',
      subtitle:
        'Menempuh studi Sistem Informasi di Universitas Komputama dengan pengalaman PKL perbankan serta rekam jejak kompetisi akuntansi dan analisis data keuangan negara.',
      previewCvBtn: 'Pratinjau CV',
      downloadPdfBtn: 'Download CV (PDF)',
      statusPrefix: 'Periode:',
      focusLabel: 'Fokus & Kompetensi Utama:',
      education: [
        {
          period: 'Sekarang (Aktif)',
          role: 'Mahasiswa S1 Sistem Informasi',
          institution: 'Universitas Komputama',
          location: 'Indonesia',
          description:
            'Menempuh pendidikan sarjana Sistem Informasi dengan fokus seimbang antara pemahaman strategi proses bisnis serta perancangan antarmuka pengguna (UI/UX) dan desain visual.',
          highlights: [
            'Mahasiswa aktif Program Studi Sistem Informasi di Universitas Komputama',
            'Mendalami Analisis & Perancangan Sistem Informasi, Manajemen Proses Bisnis, serta Digitalisasi Bisnis UMKM',
            'Mempelajari Interaksi Manusia dan Komputer (IMK / HCI), Perancangan UI/UX, serta Desain Komunikasi Visual',
            'Membawa fondasi akuntansi & keuangan dari jenjang SMK ke pengembangan sistem informasi bisnis',
          ],
        },
        {
          period: '2023 – 2026 (Lulus 2026)',
          role: 'Jurusan Akuntansi Keuangan Lembaga',
          institution: 'SMK Komputama',
          location: 'Majenang, Kab. Cilacap',
          description:
            'Menyelesaikan pendidikan kejuruan jurusan Akuntansi Keuangan Lembaga pada tahun 2023–2026 (lulus tahun 2026) di SMK Komputama Majenang dengan aktif mengikuti berbagai perlombaan akuntansi dan keuangan negara.',
          highlights: [
            'Lulusan Tahun 2026 Jurusan Akuntansi Keuangan Lembaga di SMK Komputama Majenang',
            'Mengikuti Lomba Kompetensi Siswa (LKS) Mata Lomba Akuntansi Tingkat Kabupaten Cilacap Tahun 2025',
            'Finalis Lomba Bedah Data APBD Tahun 2024 dan Finalis Lomba Cerdas Cermat APBN Tahun 2024 (Kementerian Keuangan RI)',
            'Menyelesaikan Praktik Kerja Lapangan (PKL) selama 6 bulan di BSI KCP Cilacap Kroya (Juli – Desember 2025)',
          ],
        },
      ],
      experiencesBadge: 'PENGALAMAN PRAKTIK & KOMPETISI',
      experiencesTitle: 'Pengalaman PKL & Prestasi Lomba',
      experiencesSubtitle:
        'Dokumentasi pengalaman kerja lapangan dan partisipasi aktif dalam kompetisi akuntansi, bedah data anggaran daerah, dan olimpiade APBN.',
      viewPdfCertLabel: 'Buka Sertifikat PDF',
      experiences: [
        {
          title: 'Finalis Lomba Cerdas Cermat APBN Tahun 2024',
          organizer: 'Kementerian Keuangan Republik Indonesia (Olimpiade APBN)',
          period: 'September 2024',
          badge: 'Finalis Nasional',
          description:
            'Lolos dan berpartisipasi aktif sebagai finalis dalam ajang Olimpiade Cerdas Cermat APBN 2024 yang diselenggarakan oleh Direktorat Penyusunan APBN, Kementerian Keuangan RI.',
          image: '/assets/images/apbn_2024_cert_cover.jpg',
          isCertificate: true,
          pdfUrl: '/assets/aistudio/3d505145-d342-4402-b4b7-9db7c566abab_07943615.pdf',
        },
        {
          title: 'Peserta Lomba LKS Akuntansi Tingkat Kabupaten Cilacap 2025',
          organizer: 'Lomba Kompetensi Siswa (LKS) SMK — Kabupaten Cilacap Tahun 2025',
          period: '22 Januari 2025',
          badge: 'Kab. Cilacap 2025',
          description:
            'Mewakili kompetensi akuntansi dalam Lomba Kompetensi Siswa (LKS) Mata Lomba Akuntansi Tingkat Kabupaten Cilacap Tahun 2025, menguji ketelitian pencatatan transaksi dan penyusunan laporan keuangan.',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.25.10_2bf0abc1.jpeg',
          isCertificate: false,
        },
        {
          title: 'Finalis Lomba Bedah Data APBD Tahun 2024',
          organizer: 'Kementerian Keuangan RI — Direktorat Jenderal Perimbangan Keuangan',
          period: 'Mei 2024',
          badge: 'Finalis Nasional',
          description:
            'Finalis Lomba Bedah Data APBD 2024 dengan fokus pada pembacaan, evaluasi, serta penyajian analisis berbasis data Anggaran Pendapatan dan Belanja Daerah (#UangKita).',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.14_9075d08d.jpeg',
          isCertificate: true,
        },
        {
          title: 'Sertifikat PKL 6 Bulan — BSI KCP Cilacap Kroya',
          organizer: 'PT Bank Syariah Indonesia Tbk (KCP Cilacap Kroya)',
          period: '14 Juli – 31 Desember 2025',
          badge: 'Praktik Kerja Lapangan',
          description:
            'Menyelesaikan program Praktik Kerja Lapangan (PKL) selama 6 bulan penuh di Bank Syariah Indonesia KCP Cilacap Kroya dengan sertifikat resmi nomor 337/29.15/PKL/XII/2025.',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.36_e8149e97.jpeg',
          isCertificate: true,
        },
      ],
    },
    contact: {
      badge: 'HUBUNGI SAYA',
      heading: 'Mari Berkolaborasi & Terhubung',
      subtitle:
        'Terbuka untuk kolaborasi proyek analisis proses bisnis, perancangan antarmuka UI/UX, desain & editing kreatif, atau peluang kerja dan magang.',
      emailCardTitle: 'Kirim Email Langsung',
      openEmailBtn: 'Buka Email Client',
      copyEmailBtn: 'Salin Email',
      copiedLabel: 'Tersalin!',
      githubCardTitle: 'Repositori & Portofolio Kode',
      visitGithubBtn: 'Kunjungi GitHub @azr1306',
      statusText: 'Status: Terbuka untuk Diskusi & Peluang Baru',
      statusSub: 'Lokasi: Indonesia · Respons dalam 1x24 jam untuk email dan komunikasi profesional.',
      formTitle: 'Tinggalkan Pesan',
      formSubtitle: 'Isi formulir di bawah ini untuk mengirimkan pesan langsung ke email saya.',
      nameLabel: 'Nama Anda *',
      namePlaceholder: 'Contoh: Rian Pratama',
      emailLabel: 'Alamat Email Anda *',
      emailPlaceholder: 'nama@perusahaan.com',
      subjectLabel: 'Subjek Diskusi',
      subjects: [
        'Diskusi Proyek UI/UX, Desain atau Analisis Bisnis',
        'Peluang Kerja / Magang (Internship)',
        'Kolaborasi Digitalisasi UMKM & Sistem',
        'Lainnya',
      ],
      messageLabel: 'Pesan / Ringkasan Kebutuhan *',
      messagePlaceholder: 'Ceritakan gambaran proyek atau hal yang ingin Anda diskusikan...',
      submitBtn: 'Kirim Pesan Sekarang',
      successTitle: 'Terima Kasih, Pesan Terkirim!',
      successDescBefore:
        'Pesan Anda telah berhasil diproses untuk dikirim ke',
      successAgainBtn: 'Kirim Pesan Lain',
    },
    footer: {
      subtitle: 'Mahasiswa Sistem Informasi Universitas Komputama · Bisnis & UI/UX',
      rights: 'Azzahra Atika. Universitas Komputama.',
      vercelNote: 'Siap Publikasi di Vercel · Konten Terproteksi',
      backToTop: 'Kembali ke atas',
    },
    cvModal: {
      titlePrefix: 'Curriculum Vitae',
      downloadPdfBtn: 'Download File PDF',
      downloadingLabel: 'Menyiapkan PDF...',
      printBtn: 'Cetak',
      roleSubtitle: 'Mahasiswa Sistem Informasi · Universitas Komputama',
      focusLine: 'Fokus Bidang: Analisis Proses Bisnis, Perancangan UI/UX & Desain Visual',
      summaryTitle: 'Ringkasan Profil',
      educationTitle: 'Pendidikan',
      experienceTitle: 'Pengalaman Lapangan (PKL)',
      competitionsTitle: 'Pengalaman & Prestasi Lomba',
      projectsTitle: 'Proyek Analisis Bisnis & Desain',
      skillsTitle: 'Keahlian & Kemampuan Teknis',
      bioLong:
        'Mahasiswa Sistem Informasi di Universitas Komputama dengan pengalaman Praktik Kerja Lapangan (PKL) selama 6 bulan di Bank Syariah Indonesia (BSI) KCP Cilacap Kroya serta rekam jejak kompetisi di bidang akuntansi dan keuangan negara (LKS Akuntansi Kab. Cilacap 2025, Finalis Lomba Bedah Data APBD 2024, dan Finalis Lomba Cerdas Cermat APBN 2024). Mengkombinasikan ketajaman analisis bisnis dengan ketertarikan tinggi pada desain visual dan perancangan UI/UX.',
      pklSummaryTitle: 'Praktik Kerja Lapangan (PKL) — 6 Bulan',
      pklSummaryPeriod: '14 Juli – 31 Desember 2025',
      pklSummaryPlace: 'PT Bank Syariah Indonesia Tbk (BSI) KCP Cilacap Kroya',
      pklSummaryDesc:
        'Menjalani PKL selama 6 bulan (Sertifikat No. 337/29.15/PKL/XII/2025) dengan kontribusi pada dukungan administrasi cabang, ketelitian pengelolaan data dan dokumen operasional, serta mempelajari budaya pelayanan nasabah perbankan syariah.',
      competitions: [
        {
          title: 'Peserta Lomba LKS Akuntansi Tingkat Kabupaten Cilacap 2025',
          organizer: 'LKS SMK Mata Lomba Akuntansi Kab. Cilacap Tahun 2025',
          period: '22 Januari 2025',
          desc: 'Berpartisipasi dalam kompetisi akuntansi tingkat Kabupaten Cilacap tahun 2025 untuk menguji ketelitian siklus akuntansi dan pelaporan keuangan.',
        },
        {
          title: 'Finalis Lomba Cerdas Cermat APBN Tahun 2024',
          organizer: 'Kementerian Keuangan RI (Olimpiade APBN)',
          period: 'September 2024',
          desc: 'Finalis olimpiade literasi anggaran negara (SERT-5963/CCA.01/2024) yang diselenggarakan Kementerian Keuangan RI.',
        },
        {
          title: 'Finalis Lomba Bedah Data APBD Tahun 2024',
          organizer: 'Kementerian Keuangan RI — DJPK',
          period: 'Mei 2024',
          desc: 'Finalis kompetisi analisis dan bedah data anggaran pendapatan dan belanja daerah (Sert-917/PAR/BDAPBD/DJPK/2024).',
        },
      ],
    },
    skills: {
      businessSystem: [
        'Identifikasi Masalah & Digitalisasi UMKM',
        'Pemodelan Proses Bisnis (BPMN 2.0)',
        'Analisis Kebutuhan Sistem (BRD & PRD)',
        'Simulasi Modal, Omzet & Kelayakan Bisnis',
        'Diagram Use Case & Alur Data (DFD)',
        'Administrasi & Operasional Perbankan (PKL BSI)',
      ],
      uiUx: [
        'Perancangan Antarmuka Pengguna (UI)',
        'Riset Pengalaman Pengguna (UX)',
        'Desain Grafis & Editing Visual (Canva)',
        'Wireframing & Information Architecture',
        'High-Fidelity Prototype (Figma)',
        'Tipografi, Warna & Tata Letak Kreatif',
      ],
      technicalTools: [
        'Figma & Canva Creative Suite',
        'BPMN Modeler & Draw.io',
        'Aplikasi Pembukuan Digital & QRIS Flow',
        'Microsoft Office & Pengolahan Data',
        'Git & GitHub (azr1306)',
        'HTML5, CSS3 & Konsep Sistem Informasi',
      ],
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Experience & Projects',
      resume: 'Education & Experience',
      contact: 'Contact',
      resumeCv: 'Download PDF CV',
      contactMe: 'Contact Me',
    },
    hero: {
      badgeTop: 'INFORMATION SYSTEMS · BUSINESS & UI/UX',
      greeting: "Hey! I'm",
      bioBeforeUni: 'Information Systems student at',
      bioAfterUni:
        'with a balanced passion for business process analysis, UI/UX design, hands-on Islamic banking internship experience, accounting & public finance competitions, as well as visual design and creative editing.',
      specialtiesTitle: 'Core Focus & Specialties',
      specialtiesCount: '3 Specialties',
      specialties: [
        {
          title: 'Business Process & MSME Digitalization',
          desc: 'Problem Discovery, QRIS Payment, Bookkeeping & Business Strategy',
          href: '#portfolio',
        },
        {
          title: 'UI/UX Design & Creative Visual Editing',
          desc: 'Figma, Canva Design Showcase, Layout & Human-Centered Flows',
          href: '#portfolio',
        },
        {
          title: 'Banking PKL & Accounting/Finance Competitions',
          desc: 'BSI KCP Cilacap Kroya, Cilacap LKS Accounting 2025, APBD & APBN 2024',
          href: '#portfolio',
        },
      ],
      photoCaptionSub: 'Universitas Komputama · Information Systems',
      floatingCards: {
        topTitle: 'Business Analysis',
        topSub: 'MSME & APBN/APBD',
        leftTitle: 'Design & UI/UX',
        leftSub: 'Canva & Figma',
        rightTitle: 'PKL & Awards',
        rightSub: 'BSI · LKS · MoF RI',
      },
      kpis: [
        {
          value: '6 Mos',
          title: 'Banking Internship Experience',
          sub: 'BSI KCP Cilacap Kroya',
        },
        {
          value: '4+',
          title: 'Featured Experience & Projects',
          sub: 'PKL, Competitions, MSME & Design',
        },
        {
          value: '50:50',
          title: 'Business & UI/UX Balance',
          sub: 'System Analysis & Product Design',
        },
      ],
    },
    about: {
      badge: 'ABOUT ME',
      heading: 'Aligning Business Strategy with Human-Centered Product Design',
      introBeforeUni: 'As an Information Systems student at',
      introAfterUni:
        'my focus is balanced between understanding real-world business operations, analyzing practical technology solutions for MSMEs, and expressing creativity through UI/UX design and visual editing.',
      pillars: [
        {
          title: 'Business & MSME Analysis',
          desc: 'Identifying concrete operational bottlenecks in small businesses and formulating realistic, cost-effective, and user-friendly technology solutions.',
        },
        {
          title: 'UI/UX & Visual Design Passion',
          desc: 'Driven by a deep interest in visual aesthetics, creative editing, typography, and crafting interfaces that communicate clearly and delight users.',
        },
        {
          title: 'Field Internship Discipline',
          desc: 'Bringing strong work ethic, customer-oriented communication, and structured administrative accuracy from a 6-month internship at BSI KCP Cilacap Kroya.',
        },
      ],
      skillsTitle: 'Core Skills & Toolkit',
      skillsBadge: 'Information Systems, Business & UI/UX',
      skillGroups: {
        business: 'Business & Process Analysis',
        uiUx: 'UI/UX, Design & Editing',
        tools: 'Tools & Technical Basis',
      },
    },
    services: {
      badge: 'SERVICES & COMPETENCIES',
      heading: 'Services & Solutions I Offer',
      subtitle:
        'Combining analytical business thinking with creative design sensibility to deliver functional and visually compelling digital solutions.',
      deliverablesLabel: 'Scope & Deliverables:',
      cta: 'Discuss a Project',
      items: [
        {
          id: 'business-process-analysis',
          number: '01',
          title: 'Business Process Analysis & MSME Digitalization',
          description:
            'Analyzing operational challenges in small enterprises or organizations, mapping workflows, and recommending practical digital technology adoption.',
          details: [
            'Field Problem Discovery & Business Assessment',
            'Digital Payment (QRIS) & Bookkeeping Recommendations',
            'Capital, Revenue & Net Profit Financial Simulation',
            'Business Process Modeling (BPMN 2.0) & SOPs',
          ],
          icon: 'Briefcase',
        },
        {
          id: 'ui-ux-design',
          number: '02',
          title: 'UI/UX & Visual Graphic Design',
          description:
            'Designing web and mobile user interfaces alongside visual editing and graphic assets that are clean, modern, and engaging.',
          details: [
            'Wireframing & Information Architecture (IA)',
            'High-Fidelity UI Design in Figma',
            'Graphic Design, Presentations & Visual Editing (Canva)',
            'Responsive Layouts & Typographic Consistency',
          ],
          icon: 'Layout',
        },
        {
          id: 'requirement-engineering',
          number: '03',
          title: 'System Requirements & Modeling',
          description:
            'Structuring clear system specifications so business goals translate accurately into software workflows.',
          details: [
            'Business Requirement Documents (BRD & PRD)',
            'Use Case Diagrams & Actor Scenarios',
            'Need-Based Simple Application Concepts',
            'Phased Implementation & Evaluation Roadmaps',
          ],
          icon: 'Layers',
        },
        {
          id: 'usability-research',
          number: '04',
          title: 'User Research & Service Operations',
          description:
            'Understanding user and customer behaviors directly to ensure service flows run smoothly, accurately, and satisfactorily.',
          details: [
            'User Observation & Need Interviews',
            'Customer Journey Mapping & Pain-Point Discovery',
            'Structured Data & Administrative Accuracy',
            'System Usability Evaluation',
          ],
          icon: 'Users',
        },
      ],
    },
    portfolio: {
      badge: 'EXPERIENCE & PROJECTS',
      heading: 'Experience & Projects',
      subtitle:
        'Featuring my 6-month Field Work Practice (PKL) at BSI KCP Cilacap Kroya, accounting & public finance competition achievements (LKS Accounting, APBD & APBN 2024), MSME tech study, and visual design showcase.',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'pkl', label: 'PKL Experience' },
        { key: 'competition', label: 'Competitions' },
        { key: 'business', label: 'MSME Analysis' },
        { key: 'design', label: 'Design & Editing' },
      ],
      openDetail: 'View Full Details',
      learnMore: 'Open Details',
      modalCaseStudy: 'Experience & Project',
      modalProblemTitle: 'Context & Key Challenges',
      modalSolutionTitle: 'Contribution, Solution & Approach',
      modalFeaturesTitle: 'Key Highlights & Outcomes',
      modalRoleTitle: 'Role & Focus',
      modalToolsTitle: 'Tools & Methods',
      modalDeliverablesTitle: 'Deliverables & Attachments',
      modalClose: 'Close Preview',
      items: [
        {
          id: 'pkl-bsi-kroya',
          title: '6-Month Internship (PKL) — Bank Syariah Indonesia (BSI) KCP Cilacap Kroya',
          categoryKey: 'pkl',
          categoryLabel: 'PKL Experience · 6 Months',
          subtitle: 'Field Work Practice in Islamic Banking Operations & Customer Support',
          visualType: 'photo',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_12.32.58_deb9fa9c.jpeg',
          extraImage: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.36_e8149e97.jpeg',
          gallery: [
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_12.32.58_deb9fa9c.jpeg',
              title: 'Team Photo at BSI KCP Cilacap Kroya',
              subtitle: '6-month internship collaboration and branch engagement at BSI',
            },
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.36_e8149e97.jpeg',
              title: 'Official Internship Certificate — BSI Kroya Cilacap',
              subtitle: 'Cert No. 337/29.15/PKL/XII/2025 · Period: July 14 – December 31, 2025',
            },
          ],
          period: 'Jul 14 – Dec 31, 2025 (6 Months)',
          location: 'BSI KCP Cilacap Kroya',
          overview:
            'Completed a full 6-month Field Work Practice (PKL) from July 14 to December 31, 2025 at PT Bank Syariah Indonesia Tbk (BSI) KCP Cilacap Kroya, gaining hands-on experience in professional workplace culture, banking administrative precision, and customer service operations.',
          problem:
            'Islamic banking operations demand high accuracy, strict adherence to standard operating procedures (SOP), responsive customer communication, and neat document archiving so every service workflow runs error-free.',
          solution:
            'Actively contributed over 6 months to daily sub-branch operations, assisting administrative filing and documentation, collaborating with branch staff, and sharpening communication ethics and time discipline.',
          role: ['6-Month Intern (PKL)', 'Administrative Support', 'Team Coordination'],
          tools: ['Banking Administration', 'Microsoft Office', 'Islamic Banking SOP', 'Teamwork'],
          deliverables: [
            'Official PKL Certificate No. 337/29.15/PKL/XII/2025 (BSI Kroya Cilacap)',
            '6-Month PKL Documentation at BSI KCP Cilacap Kroya',
            'Support for Sub-Branch Archiving & Daily Operational Administration',
          ],
          metrics: [
            { label: 'Duration', value: '6 Months' },
            { label: 'Branch Office', value: 'KCP Kroya' },
            { label: 'Certificate', value: 'Verified' },
          ],
          keyFeatures: [
            'Completed an intensive 6-month internship (Jul 14 – Dec 31, 2025) within a professional Islamic banking environment',
            'Learned banking business workflows, document verification accuracy, and customer service etiquette',
            'Awarded official PKL completion certificate signed by BSI KCP Cilacap Kroya leadership',
            'Developed strong work discipline, accountability, and interpersonal communication skills',
          ],
        },
        {
          id: 'pengalaman-lomba-akuntansi-keuangan',
          title:
            'Competitions — Cilacap District Accounting LKS 2025, APBD Data Analysis & APBN Quiz Finalist 2024',
          categoryKey: 'competition',
          categoryLabel: 'Competitions · National & District',
          subtitle:
            'Track Record in 2025 Accounting Competitions, 2024 Regional Budget Analysis & Ministry of Finance APBN Olympiad',
          visualType: 'competition-cert',
          image: '/assets/images/apbn_2024_cert_cover.jpg',
          gallery: [
            {
              src: '/assets/images/apbn_2024_cert_cover.jpg',
              title: 'Finalist — Cerdas Cermat APBN Olympiad 2024',
              subtitle:
                'Ministry of Finance RI Certificate (SERT-5963/CCA.01/2024 · Jakarta, Sept 16, 2024)',
            },
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.25.10_2bf0abc1.jpeg',
              title: 'Participant — Cilacap District Accounting LKS Competition 2025',
              subtitle: 'Cilacap Regency Accounting Student Competency Competition 2025 (Jan 22, 2025)',
            },
            {
              src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.14_9075d08d.jpeg',
              title: 'Finalist — APBD Data Analysis Competition 2024',
              subtitle:
                'Ministry of Finance RI — DJPK (Sert-917/PAR/BDAPBD/DJPK/2024 · Jakarta, May 31, 2024)',
            },
          ],
          period: '2024 – 2025',
          location: 'Cilacap & National (Ministry of Finance RI)',
          overview:
            'Competed in regional and national financial & accounting events: 2025 Cilacap Regency District-Level Student Competency Competition (LKS) in Accounting, Finalist of the 2024 APBD Data Analysis Competition (MoF DJPK), and Finalist of the 2024 Cerdas Cermat APBN Olympiad (Ministry of Finance RI).',
          problem:
            'Accounting and public fiscal competitions demand precision in preparing financial statements, speed in interpreting real APBD/APBN datasets, and analytical accuracy under strict time limits.',
          solution:
            'Built mastery across the full accounting cycle, analyzed open regional budget (APBD) revenue and expenditure structures, and honed rapid fiscal policy problem-solving for national APBN rounds.',
          role: [
            'Cilacap District LKS Accounting 2025 Participant',
            'APBD Data Analysis Finalist 2024',
            'APBN Quiz Olympiad Finalist 2024',
          ],
          tools: [
            'Accounting Cycle & Reporting',
            'APBD Fiscal Data Analysis (DJPK)',
            'State Budget Literacy (APBN)',
            'Analytical Accuracy',
          ],
          deliverables: [
            'APBN Olympiad 2024 Certificate — Ministry of Finance RI (PDF & Cover)',
            'APBD Data Analysis 2024 Certificate — Directorate General of Fiscal Balance',
            'Cilacap District LKS Accounting 2025 Competition Documentation',
          ],
          metrics: [
            { label: 'Competitions', value: '3 Events' },
            { label: 'Scope', value: 'National & Reg.' },
            { label: 'Domain', value: 'Accounting & Fiscal' },
          ],
          keyFeatures: [
            'Participated in the 2025 District-Level LKS Accounting Competition in Cilacap Regency',
            'Finalist in 2024 APBD Data Analysis Competition hosted by Ministry of Finance RI (DJPK)',
            'Finalist in 2024 Cerdas Cermat APBN Competition hosted by Ministry of Finance RI',
            'Strengthened analytical foundation in financial accounting, fiscal data literacy, and structured reasoning',
          ],
          pdfUrl: '/assets/aistudio/3d505145-d342-4402-b4b7-9db7c566abab_07943615.pdf',
          pdfLabel: 'Open APBN 2024 Certificate File (PDF)',
          pdfShortLabel: 'PDF APBN Cert',
          pdfFileTitle: 'APBN 2024 Olympiad Certificate (Ministry of Finance RI).pdf',
          pdfFileDesc:
            'Official certificate attachment for Cerdas Cermat APBN 2024 (SERT-5963/CCA.01/2024).',
          pdfDownloadName: 'Certificate_APBN_2024_AzzahraAtika.pdf',
        },
        {
          id: 'analisis-umkm-kios-sayur',
          title: 'MSME Business & Tech Analysis — Vegetable & Spice Stall Digitalization',
          categoryKey: 'business',
          categoryLabel: 'Business & Tech Analysis',
          subtitle: 'Problem Discovery at Majenang Central Market & Practical Tech Solutions',
          visualType: 'umkm-pdf',
          image: '/assets/images/umkm_pdf_page1.jpg',
          period: 'KOMBIS Project Study',
          location: 'Majenang Central Market',
          overview:
            'A real-world business analysis project on "Kios Sayur & Bumbu Dapur" (a local vegetable & spice MSME) at Majenang Central Market, identifying operational bottlenecks solvable through realistic, merchant-friendly digital technology.',
          problem:
            'Identified 4 critical issues: cash-only payments causing change shortages, manual bookkeeping leading to unbalanced cash records, uncontrolled perishable inventory spoilage, and lack of promotion beyond walk-in market traffic.',
          solution:
            'Proposed a low-cost, practical technology stack: Static QRIS boards for effortless cashless payment, BukuWarung app for simple income/expense tracking, WhatsApp Business "Dawn Pre-Order" & ready-to-cook vegetable bundles, plus a 4-week implementation plan.',
          role: ['Business Analyst', 'System Idea Designer', 'Financial Modeler'],
          tools: ['Static QRIS', 'BukuWarung App', 'WhatsApp Business', 'Financial Simulation'],
          deliverables: [
            'Complete MSME Digitalization Case Study Document (PDF)',
            'Financial Simulation: IDR 62.5M Cost, IDR 70.2M Revenue & IDR 7.7M Net Profit/Mo',
            '4-Week Phased Adoption Roadmap (Week 1 to Week 4)',
          ],
          metrics: [
            { label: 'Est. Net Profit', value: 'Rp 7.7M/Mo' },
            { label: 'Problems Solved', value: '4 Core Issues' },
            { label: 'Rollout Plan', value: '4 Weeks' },
          ],
          keyFeatures: [
            'Acrylic Static QRIS display so merchants do not need to manually type amounts on a phone',
            'Simple digital bookkeeping via BukuWarung (Income, Expenses, Receivables/Payables)',
            '"Dawn Pre-Order" strategy at 05:00 AM via WhatsApp Status & IDR 5k–10k ready-to-cook bundles',
            'Measurable financial projection: IDR 62,500,000 total outlay generating IDR 7,700,000 estimated monthly net profit',
          ],
          pdfUrl: '/assets/aistudio/UTS_KOMBIS_AzzahraAtikaSari_265720003_43d721e1.pdf',
          pdfLabel: 'Open / Download MSME Analysis PDF',
          pdfShortLabel: 'PDF UTS KOMBIS',
          pdfFileTitle: 'UTS_KOMBIS_AzzahraAtikaSari_265720003.pdf',
          pdfFileDesc:
            'Original attached MSME Digitalization Study for Vegetable & Spice Stall (3 Pages).',
          pdfDownloadName: 'MSME_Analysis_AzzahraAtika.pdf',
        },
        {
          id: 'projek-editing-desain',
          title: 'Design & Visual Editing Exploration — Creative Canva Portfolio',
          categoryKey: 'design',
          categoryLabel: 'Design & Visual Editing',
          subtitle: 'Passion for Graphic Design, Visual Composition & Creative Editing',
          visualType: 'design-canva',
          image: '/assets/images/canva_editing_2.jpg',
          extraImage: '/assets/images/canva_editing_1.jpg',
          period: 'Creative Showcase',
          location: 'Canva Site',
          overview:
            'I have a strong passion for the world of design and visual editing. For me, design is not just about making things look pretty—it is a strategic way to communicate messages clearly, shape brand identity, and create memorable visual experiences.',
          problem:
            'Valuable business ideas or information are often overlooked when presented with rigid layouts, unclear visual hierarchy, or mismatched color palettes.',
          solution:
            'Exploring visual editing and graphic design projects via Canva and Figma—combining modern typography, balanced whitespace, harmonious color choices, and communicative layouts for digital media and presentations.',
          role: ['Visual Designer', 'Content Editor', 'UI/UX Enthusiast'],
          tools: ['Canva Design', 'Figma', 'Visual Editing', 'Color & Typography'],
          deliverables: [
            'Curated Design & Editing Works Published on Canva Portfolio Site',
            'Poster Layouts, Digital Content & Visual Identity Compositions',
            'Aesthetic Design Sensibility Supporting UI/UX Product Design',
          ],
          metrics: [
            { label: 'Creative Focus', value: 'Visual & UI' },
            { label: 'Showcase Link', value: 'Canva Site' },
            { label: 'Design Passion', value: '100% Driven' },
          ],
          keyFeatures: [
            'Why I am drawn to design: it unites creative freedom with practical visual communication problem-solving',
            'Structuring layout, color harmony, and typography so key messages are understood within seconds',
            'Sharpening visual taste through continuous editing projects published directly on Canva',
            'Provides a solid creative foundation that strengthens UI/UX design and business presentations',
          ],
          externalUrl: 'https://yugyghuh.my.canva.site/dahcxsafgzc',
          externalLabel: 'Open Design & Editing Portfolio (Canva)',
        },
      ],
    },
    resume: {
      badge: 'EDUCATION & EXPERIENCE',
      heading: 'Education & Experience',
      subtitle:
        'Pursuing Information Systems at Universitas Komputama alongside hands-on Islamic banking internship experience and national & district accounting/finance competitions.',
      previewCvBtn: 'Preview CV',
      downloadPdfBtn: 'Download CV (PDF)',
      statusPrefix: 'Period:',
      focusLabel: 'Core Focus & Competencies:',
      education: [
        {
          period: 'Present (Active)',
          role: 'Undergraduate Student in Information Systems',
          institution: 'Universitas Komputama',
          location: 'Indonesia',
          description:
            'Pursuing a Bachelor degree in Information Systems with a balanced focus on business process strategy, UI/UX design, and creative visual communication.',
          highlights: [
            'Active Information Systems student at Universitas Komputama',
            'Studying Information Systems Analysis & Design, Business Process Management, and MSME Digitalization',
            'Exploring Human-Computer Interaction (HCI), UI/UX Design, and Visual Communication Design',
            'Applying strong accounting and finance foundations to business information systems',
          ],
        },
        {
          period: '2023 – 2026 (Graduated 2026)',
          role: 'Major in Accounting & Institutional Finance',
          institution: 'SMK Komputama',
          location: 'Majenang, Cilacap Regency',
          description:
            'Completed vocational high school majoring in Accounting & Institutional Finance from 2023 to 2026 (graduated in 2026) at SMK Komputama Majenang, actively competing in accounting and national fiscal competitions.',
          highlights: [
            'Class of 2026 graduate majoring in Accounting & Institutional Finance at SMK Komputama Majenang',
            'Competed in the 2025 Cilacap Regency District-Level LKS Accounting Competition',
            'Finalist in the 2024 APBD Data Analysis Competition and 2024 Cerdas Cermat APBN Olympiad (Ministry of Finance RI)',
            'Completed 6-month Field Work Practice (PKL) at Bank Syariah Indonesia (BSI) KCP Cilacap Kroya (Jul – Dec 2025)',
          ],
        },
      ],
      experiencesBadge: 'PRACTICAL & COMPETITION EXPERIENCE',
      experiencesTitle: 'Internship & Competition Achievements',
      experiencesSubtitle:
        'Documented field experience and active participation in district accounting LKS and national Ministry of Finance budget & data competitions.',
      viewPdfCertLabel: 'Open PDF Certificate',
      experiences: [
        {
          title: 'Finalist — Cerdas Cermat APBN Olympiad 2024',
          organizer: 'Ministry of Finance Republic of Indonesia (APBN Olympiad)',
          period: 'September 2024',
          badge: 'National Finalist',
          description:
            'Selected as a finalist in the national 2024 Cerdas Cermat APBN Olympiad organized by the Directorate of State Budget Preparation, Ministry of Finance RI.',
          image: '/assets/images/apbn_2024_cert_cover.jpg',
          isCertificate: true,
          pdfUrl: '/assets/aistudio/3d505145-d342-4402-b4b7-9db7c566abab_07943615.pdf',
        },
        {
          title: 'Participant — Cilacap District Accounting LKS Competition 2025',
          organizer: 'Student Competency Competition (LKS) — Cilacap Regency 2025',
          period: 'January 22, 2025',
          badge: 'District Level 2025',
          description:
            'Competed in the 2025 Cilacap Regency LKS Accounting Competition, demonstrating precision in accounting cycles and financial reporting.',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.25.10_2bf0abc1.jpeg',
          isCertificate: false,
        },
        {
          title: 'Finalist — APBD Data Analysis Competition 2024',
          organizer: 'Ministry of Finance RI — Directorate General of Fiscal Balance',
          period: 'May 2024',
          badge: 'National Finalist',
          description:
            'Finalist in the 2024 APBD Data Analysis Competition analyzing regional government budget allocations and fiscal data accuracy (#UangKita).',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.14_9075d08d.jpeg',
          isCertificate: true,
        },
        {
          title: '6-Month Internship Certificate — BSI KCP Cilacap Kroya',
          organizer: 'PT Bank Syariah Indonesia Tbk (KCP Cilacap Kroya)',
          period: 'July 14 – December 31, 2025',
          badge: 'Field Internship',
          description:
            'Completed a full 6-month Field Work Practice (PKL) at Bank Syariah Indonesia KCP Cilacap Kroya with official certificate No. 337/29.15/PKL/XII/2025.',
          image: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_17.29.36_e8149e97.jpeg',
          isCertificate: true,
        },
      ],
    },
    contact: {
      badge: 'GET IN TOUCH',
      heading: "Let's Collaborate & Connect",
      subtitle:
        'Open for collaborations in business process analysis, UI/UX design, visual editing projects, or internship and career opportunities.',
      emailCardTitle: 'Send Direct Email',
      openEmailBtn: 'Open Email Client',
      copyEmailBtn: 'Copy Email',
      copiedLabel: 'Copied!',
      githubCardTitle: 'Code & Repository Portfolio',
      visitGithubBtn: 'Visit GitHub @azr1306',
      statusText: 'Status: Open for Discussions & New Opportunities',
      statusSub: 'Location: Indonesia · Response within 24 hours for emails and professional inquiries.',
      formTitle: 'Leave a Message',
      formSubtitle: 'Fill out the form below to send a message directly to my inbox.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Example: Rian Pratama',
      emailLabel: 'Your Email Address *',
      emailPlaceholder: 'name@company.com',
      subjectLabel: 'Discussion Subject',
      subjects: [
        'UI/UX, Visual Design or Business Analysis Project',
        'Job / Internship Opportunity',
        'MSME Digitalization & Systems Collaboration',
        'Other',
      ],
      messageLabel: 'Message / Project Brief *',
      messagePlaceholder: 'Share an overview of your project or what you would like to discuss...',
      submitBtn: 'Send Message Now',
      successTitle: 'Thank You, Message Sent!',
      successDescBefore:
        'Your message has been submitted to be delivered to',
      successAgainBtn: 'Send Another Message',
    },
    footer: {
      subtitle: 'Information Systems Student at Universitas Komputama · Business & UI/UX',
      rights: 'Azzahra Atika. Universitas Komputama.',
      vercelNote: 'Ready for Vercel · Protected Content',
      backToTop: 'Back to top',
    },
    cvModal: {
      titlePrefix: 'Curriculum Vitae',
      downloadPdfBtn: 'Download PDF File',
      downloadingLabel: 'Generating PDF...',
      printBtn: 'Print',
      roleSubtitle: 'Information Systems Student · Universitas Komputama',
      focusLine: 'Focus Areas: Business Process Analysis, UI/UX Design & Visual Editing',
      summaryTitle: 'Profile Summary',
      educationTitle: 'Education',
      experienceTitle: 'Field Experience (PKL)',
      competitionsTitle: 'Competition & Achievement Experience',
      projectsTitle: 'Business Analysis & Design Projects',
      skillsTitle: 'Skills & Technical Competencies',
      bioLong:
        'Information Systems student at Universitas Komputama with 6 months of Field Work Practice (PKL) experience at Bank Syariah Indonesia (BSI) KCP Cilacap Kroya alongside competition achievements in accounting and public finance (2025 Cilacap District LKS Accounting, Finalist of 2024 APBD Data Analysis, and Finalist of 2024 Cerdas Cermat APBN). Combines practical business analysis with a passion for graphic design and UI/UX.',
      pklSummaryTitle: 'Field Work Practice (PKL) — 6 Months',
      pklSummaryPeriod: 'July 14 – December 31, 2025',
      pklSummaryPlace: 'PT Bank Syariah Indonesia Tbk (BSI) KCP Cilacap Kroya',
      pklSummaryDesc:
        'Completed a 6-month internship (Certificate No. 337/29.15/PKL/XII/2025) supporting sub-branch administrative operations, data & document accuracy, and Islamic banking customer service workflows.',
      competitions: [
        {
          title: 'Participant — Cilacap District Accounting LKS Competition 2025',
          organizer: 'Cilacap Regency Student Competency Competition (LKS) 2025',
          period: 'January 22, 2025',
          desc: 'Competed in the 2025 Cilacap Regency LKS Accounting Competition, testing accounting cycle precision and financial reporting.',
        },
        {
          title: 'Finalist — Cerdas Cermat APBN Olympiad 2024',
          organizer: 'Ministry of Finance RI (APBN Olympiad)',
          period: 'September 2024',
          desc: 'National finalist in the Ministry of Finance state budget literacy olympiad (SERT-5963/CCA.01/2024).',
        },
        {
          title: 'Finalist — APBD Data Analysis Competition 2024',
          organizer: 'Ministry of Finance RI — DJPK',
          period: 'May 2024',
          desc: 'Finalist in regional budget (APBD) fiscal data analysis competition (Sert-917/PAR/BDAPBD/DJPK/2024).',
        },
      ],
    },
    skills: {
      businessSystem: [
        'MSME Problem Discovery & Digitalization',
        'Business Process Modeling (BPMN 2.0)',
        'System Requirements (BRD & PRD)',
        'Capital, Revenue & Feasibility Simulation',
        'Use Case & Data Flow Diagrams (DFD)',
        'Banking Operations & Admin (BSI PKL)',
      ],
      uiUx: [
        'User Interface (UI) Design',
        'User Experience (UX) Research',
        'Graphic Design & Visual Editing (Canva)',
        'Wireframing & Information Architecture',
        'High-Fidelity Prototyping (Figma)',
        'Typography, Color & Creative Layout',
      ],
      technicalTools: [
        'Figma & Canva Creative Suite',
        'BPMN Modeler & Draw.io',
        'Digital Bookkeeping & QRIS Workflows',
        'Microsoft Office & Data Processing',
        'Git & GitHub (azr1306)',
        'HTML5, CSS3 & Information Systems Concepts',
      ],
    },
  },
};
