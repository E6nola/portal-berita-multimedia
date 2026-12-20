/* ==========================================================================
   UDINUS Dispatch | Unified Multi-Page Application Logic
   Pages: Newsroom (index.html), Archive Reader (berita.html), Consultation (konsultasi.html)
   ========================================================================== */

const ARTICLES = [
  {
    id: 'wisuda-udinus-2025',
    issueCode: 'EDISI 36',
    title: 'Wisuda UDINUS 2025 Kukuhkan 1.200+ Lulusan Siap Industri Digital',
    category: 'Events',
    date: '14 Nov 2025',
    author: 'Meja Redaksi Kampus',
    featured: true,
    image: 'img/UDINUS-KEDIRI-4-3-scaled.jpg',
    imageAlt: 'Gedung Kampus Universitas Dian Nuswantoro',
    caption: 'Gedung Kampus Universitas Dian Nuswantoro yang menaungi aktivitas akademik Semarang dan PSDKU Kediri.',
    excerpt:
      'Universitas Dian Nuswantoro menggelar prosesi wisuda dengan lebih dari 1.200 wisudawan lintas fakultas termasuk Fakultas Teknologi Cerdas (FTC) yang diarahkan menjawab kebutuhan rekayasa perangkat lunak, analitik data, dan ekosistem kreatif.',
    quote:
      'Kurikulum berbasis proyek nyata di Fakultas Teknologi Cerdas (FTC) dirancang agar setiap lulusan membawa portofolio sistem teruji sebelum memasuki dunia profesional.',
    quoteCite: 'Laporan Khusus Wisuda UDINUS 2025',
    paragraphs: [
      'Universitas Dian Nuswantoro melaksanakan wisuda periode 2025 dengan diikuti lebih dari 1.200 wisudawan dari Fakultas Teknologi Cerdas (FTC), Fakultas Ekonomi dan Bisnis, Fakultas Teknik, Fakultas Kesehatan, serta Fakultas Ilmu Budaya.',
      'Dalam pidato pengukuhannya, pimpinan universitas menegaskan komitmen kurikulum berbasis proyek nyata agar lulusan tidak hanya menguasai teori akademik, tetapi juga adaptif terhadap otomasi industri dan ekosistem digital nasional.',
      'Sejumlah lulusan terbaik turut memamerkan karya tugas akhir mulai dari sistem pemantauan infrastruktur kampus berbasis sensor hingga aplikasi layanan publik berbasis web responsif yang siap diadopsi mitra daerah.'
    ]
  },
  {
    id: 'esport-nasional-udinus',
    issueCode: 'EDISI 35',
    title: 'Tim E-Sport UDINUS Raih Juara 1 Nasional di Tengah Ekosistem Riset Gaming',
    category: 'Campus Tech',
    date: '09 Nov 2025',
    author: 'Sultan Herawan',
    svgType: 'esport',
    caption: 'Diagram kompetisi dan analisis taktik UKM E-Sport Universitas Dian Nuswantoro musim 2025.',
    excerpt:
      'Menghadapi ratusan tim perguruan tinggi se-Indonesia, kontingen UKM e-Sport UDINUS menyabet podium pertama sekaligus memperkuat agenda riset gim kompetitif kampus.',
    quote:
      'Disiplin evaluasi statistik pertandingan dan manajemen waktu kuliah menjadi pembeda utama saat menghadapi babak grand final nasional.',
    quoteCite: 'Koordinator Kontingen UKM E-Sport UDINUS',
    paragraphs: [
      'Tim e-Sport Universitas Dian Nuswantoro berhasil meraih juara pertama pada E-Sport Championship 2025 setelah melalui babak penyisihan dan grand final yang ketat melawan ratusan tim universitas dari seluruh Indonesia.',
      'Prestasi ini didukung oleh fasilitas latihan terstruktur, evaluasi rekaman pertandingan berbasis statistik, serta pendampingan UKM yang menggabungkan disiplin strategi tim dengan manajemen waktu perkuliahan.',
      'Ke depan, laboratorium multimedia Fakultas Teknologi Cerdas (FTC) dan komunitas mahasiswa berencana menggelar liga internal sekaligus lokakarya pengembangan gim serta penyiaran digital.'
    ]
  },
  {
    id: 'ai-lab-nlp-javanese',
    issueCode: 'EDISI 34',
    title: 'Laboratorium Data & AI Kembangkan Korpus NLP Bahasa Jawa dan Indonesia',
    category: 'Data & AI',
    date: '04 Nov 2025',
    author: 'Tim Riset FTC',
    svgType: 'ai',
    caption: 'Skema topologi jaringan anotasi bilingual pada Laboratorium Data dan Kecerdasan Buatan FTC.',
    excerpt:
      'Peneliti muda dan mahasiswa Sistem Informasi menyusun dataset bilingual terkurasi untuk meningkatkan akurasi klasifikasi dokumen dan layanan informasi kampus.',
    quote:
      'Model bahasa ringan yang berjalan efisien di server kampus membuka akses riset terapan tanpa ketergantungan penuh pada komputasi awan berbiaya tinggi.',
    quoteCite: 'Kelompok Studi Data & AI Fakultas Teknologi Cerdas (FTC)',
    paragraphs: [
      'Kelompok studi Data dan AI di Fakultas Teknologi Cerdas (FTC) merilis fase awal korpus paralel Bahasa Indonesia dan Bahasa Jawa dialek Semarangan untuk kebutuhan pemrosesan bahasa alami.',
      'Pendekatan evaluasi berfokus pada model ringan yang dapat dijalankan di server kampus secara mandiri tanpa ketergantungan penuh pada layanan komputasi awan berbiaya tinggi.',
      'Dataset terkurasi tersebut akan dimanfaatkan untuk asisten informasi akademik mahasiswa serta pengarsipan naskah berita daerah di Jawa Tengah.'
    ]
  },
  {
    id: 'campus-systems-sso',
    issueCode: 'EDISI 33',
    title: 'Modernisasi Sistem Layanan Akademik: Audit Keandalan & Antrean Presensi',
    category: 'Systems',
    date: '29 Okt 2025',
    author: 'Divisi Infrastruktur TI',
    svgType: 'systems',
    caption: 'Arsitektur pemisahan antrean puncak KRS dan pemantauan latensi layanan portal mahasiswa.',
    excerpt:
      'Optimalisasi caching, pemisahan antrean puncak KRS, dan pemantauan latensi memangkas waktu respons portal mahasiswa di jam sibuk perkuliahan.',
    quote:
      'Transparansi papan status layanan membantu mahasiswa membedakan kendala jaringan lokal dengan jadwal pemeliharaan sistem secara instan.',
    quoteCite: 'Catatan Audit Infrastruktur TI Kampus',
    paragraphs: [
      'Lonjakan akses pada awal masa pengisian KRS dan jam presensi pagi kerap menjadi ujian utama keandalan sistem informasi perguruan tinggi.',
      'Melalui pemetaan ulang kueri basis data serta penerapan pembatasan laju permintaan yang terukur, waktu muat halaman jadwal dan presensi berhasil ditekan secara signifikan.',
      'Mahasiswa juga memperoleh papan status layanan transparan sehingga kendala jaringan lokal maupun pemeliharaan terjadwal dapat terpantau cepat.'
    ]
  },
  {
    id: 'hackathon-smart-campus',
    issueCode: 'EDISI 32',
    title: 'Campus Tech Sprint 48 Jam Lahirkan Purwarupa Aksesibilitas Ruang Kuliah',
    category: 'Campus Tech',
    date: '21 Okt 2025',
    author: 'Redaksi Teknologi',
    svgType: 'tech',
    caption: 'Tata letak purwarupa reservasi laboratorium dan pemetaan ruang kuliah lintas prodi FTC.',
    excerpt:
      'Sebanyak 24 tim lintas prodi merancang peta ruangan interaktif, pengingat tenggat kuliah, dan sistem reservasi laboratorium berbasis web standar terbuka.',
    quote:
      'Seluruh purwarupa dipublikasikan dengan dokumentasi terbuka agar dapat dilanjutkan pada mata kuliah rekayasa perangkat lunak semester berikutnya.',
    quoteCite: 'Panitia Campus Tech Sprint FTC UDINUS',
    paragraphs: [
      'Ajang Campus Tech Sprint mempertemukan mahasiswa Teknik Informatika, Sistem Informasi, dan Desain Komunikasi Visual di lingkungan Fakultas Teknologi Cerdas (FTC) dalam tantangan membangun solusi kampus selama 48 jam.',
      'Pemenang utama menghadirkan aplikasi penjadwalan laboratorium terpadu yang memverifikasi bentrok ruang secara otomatis serta menyediakan ekspor kalender standar terbuka.',
      'Seluruh kode purwarupa dipublikasikan sebagai proyek sumber terbuka untuk dilanjutkan pada mata kuliah rekayasa perangkat lunak.'
    ]
  },
  {
    id: 'data-observability-workshop',
    issueCode: 'EDISI 31',
    title: 'Kuliah Umum Rekayasa Data: Membangun Pipeline Bersih Tanpa Over-Engineering',
    category: 'Data & AI',
    date: '15 Okt 2025',
    author: 'Forum Analitik Kampus',
    svgType: 'data',
    caption: 'Komposisi proporsional kualitas skema data dan tahap validasi sumber pada kuliah umum FTC.',
    excerpt:
      'Praktisi industri menekankan pentingnya validasi skema sejak sumber, pemantauan kualitas data, dan dokumentasi ringkas bagi tim kecil.',
    quote:
      'Arsitektur sederhana berbasis SQL terindeks dengan validasi skema ketat sering kali mengungguli tumpukan perangkat lunak yang rumit.',
    quoteCite: 'Ringkasan Kuliah Umum Rekayasa Data',
    paragraphs: [
      'Dalam kuliah umum bertema rekayasa data praktis, mahasiswa Fakultas Teknologi Cerdas (FTC) diajak memahami mengapa arsitektur sederhana berbasis SQL terindeks sering mengungguli tumpukan perangkat yang terlalu kompleks.',
      'Peserta mempraktikkan audit data inventaris dan pelacakan anomali input secara langsung menggunakan contoh kasus operasional harian di lingkungan kampus.',
      'Materi lengkap beserta studi kasus skema tersedia melalui repositori modul pembelajaran fakultas.'
    ]
  },
  {
    id: 'sistem-kesehatan-digital-ftc',
    issueCode: 'EDISI 30',
    title: 'Kolaborasi Riset FTC Rancang Peta Ketersediaan Klinik & Antrean Layanan Publik',
    category: 'Systems',
    date: '08 Okt 2025',
    author: 'Unit Riset Sistem Informasi',
    svgType: 'research',
    caption: 'Diagram integrasi jadwal antrean klinik mitra bersama tim riset Sistem Informasi FTC UDINUS.',
    excerpt:
      'Mahasiswa tingkat akhir Fakultas Teknologi Cerdas (FTC) mengembangkan portal antrean lintas klinik berbasis standar data terbuka untuk memangkas waktu tunggu pasien.',
    quote:
      'Keterbukaan format jadwal antrean memudahkan fasilitas layanan daerah bertukar informasi tanpa memerlukan biaya lisensi perangkat lunak yang tinggi.',
    quoteCite: 'Tim Riset Sistem Informasi FTC UDINUS',
    paragraphs: [
      'Tim mahasiswa S1 Sistem Informasi di Fakultas Teknologi Cerdas (FTC) merampungkan uji coba awal portal pemantauan ketersediaan layanan klinik mitra di Kota Semarang.',
      'Sistem ini dirancang hemat bandwidth agar tetap lancar diakses melalui jaringan seluler standar sekaligus menyediakan tampilan ringkas bagi petugas loket.',
      'Evaluasi tahap berikutnya akan memfokuskan pada keamanan akses data dan dokumentasi antarmuka pemrograman untuk perluasan wilayah PSDKU Kediri.'
    ]
  }
];

/* SOLAR NOIR v1.0 Geometric SVG Editorial Plates (Strictly Locked Palette) */
const SVG_ARTWORKS = {
  esport: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Geometris Kejuaraan E-Sport UDINUS">
    <rect width="640" height="360" fill="#0A0A0A"/>
    <line x1="0" y1="286" x2="640" y2="286" stroke="#262626" stroke-width="1"/>
    <line x1="210" y1="0" x2="210" y2="360" stroke="#262626" stroke-width="1"/>
    <circle cx="320" cy="166" r="88" fill="none" stroke="#F8B828" stroke-width="24"/>
    <polygon points="300,132 362,166 300,200" fill="#FFFFFF"/>
    <rect x="32" y="32" width="12" height="12" rx="6" fill="#F8D028"/>
    <text x="54" y="42" fill="#9A9C96" font-family="Jost, sans-serif" font-size="13" letter-spacing="2.5">KEJUARAAN NASIONAL · 2025</text>
    <text x="32" y="328" fill="#FFFFFF" font-family="Bodoni Moda, Georgia, serif" font-size="24">01 / PODIUM UTAMA</text>
  </svg>`,
  ai: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram Korpus NLP Bilingual FTC">
    <rect width="640" height="360" fill="#DFE1DD"/>
    <g stroke="#0A0A0A" stroke-width="1.25" fill="none">
      <line x1="120" y1="108" x2="310" y2="86"/>
      <line x1="120" y1="108" x2="310" y2="178"/>
      <line x1="120" y1="242" x2="310" y2="178"/>
      <line x1="120" y1="242" x2="310" y2="266"/>
      <line x1="310" y1="86" x2="492" y2="178"/>
      <line x1="310" y1="178" x2="492" y2="178"/>
      <line x1="310" y1="266" x2="492" y2="178"/>
    </g>
    <circle cx="120" cy="108" r="18" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.25"/>
    <circle cx="120" cy="242" r="18" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.25"/>
    <circle cx="310" cy="86" r="18" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.25"/>
    <circle cx="310" cy="178" r="22" fill="#0A0A0A"/>
    <circle cx="310" cy="266" r="18" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.25"/>
    <circle cx="492" cy="178" r="34" fill="#F8D028"/>
    <circle cx="492" cy="178" r="10" fill="#0A0A0A"/>
    <line x1="32" y1="306" x2="608" y2="306" stroke="#C6C8C2" stroke-width="1"/>
    <text x="32" y="334" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="13" letter-spacing="2.4">KORPUS NLP BILINGUAL · LAB FTC</text>
  </svg>`,
  systems: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skema Audit Keandalan Sistem Akademik">
    <rect width="640" height="360" fill="#ECEEE9"/>
    <line x1="0" y1="180" x2="640" y2="180" stroke="#C6C8C2" stroke-width="1"/>
    <rect x="64" y="76" width="136" height="68" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.25"/>
    <rect x="252" y="146" width="136" height="68" fill="#0A0A0A"/>
    <rect x="440" y="216" width="136" height="68" fill="#F8D028"/>
    <path d="M200 110 H320 V146 M388 180 H508 V216" stroke="#0A0A0A" stroke-width="1.5" fill="none"/>
    <text x="84" y="116" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="12" letter-spacing="2">CACHE LAYER</text>
    <text x="274" y="185" fill="#FFFFFF" font-family="Jost, sans-serif" font-size="12" letter-spacing="2">QUEUE GATE</text>
    <text x="462" y="255" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="12" font-weight="600" letter-spacing="2">99.9% SLA</text>
    <text x="64" y="324" fill="#636560" font-family="Jost, sans-serif" font-size="12" letter-spacing="2.4">AUDIT ANTREAN KRS &amp; PRESENSI</text>
  </svg>`,
  tech: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Purwarupa Campus Tech Sprint">
    <rect width="640" height="360" fill="#FFFFFF"/>
    <rect x="40" y="36" width="560" height="288" fill="none" stroke="#0A0A0A" stroke-width="1.25"/>
    <line x1="40" y1="88" x2="600" y2="88" stroke="#0A0A0A" stroke-width="1.25"/>
    <line x1="384" y1="88" x2="384" y2="324" stroke="#C6C8C2" stroke-width="1"/>
    <rect x="68" y="116" width="284" height="176" fill="#F8D028"/>
    <circle cx="210" cy="204" r="52" fill="none" stroke="#0A0A0A" stroke-width="1.25"/>
    <rect x="412" y="116" width="160" height="20" fill="#0A0A0A"/>
    <rect x="412" y="152" width="128" height="10" fill="#C6C8C2"/>
    <rect x="412" y="176" width="104" height="10" fill="#C6C8C2"/>
    <rect x="412" y="246" width="160" height="46" fill="#ECEEE9"/>
    <text x="68" y="68" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="12" letter-spacing="2.4">CAMPUS TECH SPRINT · 48 JAM</text>
  </svg>`,
  data: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Komposisi Proporsional Kualitas Pipeline Data">
    <rect width="640" height="360" fill="#ECEEE9"/>
    <text x="44" y="88" fill="#0A0A0A" font-family="Jost, sans-serif" font-weight="600" font-size="44" letter-spacing="-1">98.4%</text>
    <text x="44" y="118" fill="#636560" font-family="Jost, sans-serif" font-size="12" letter-spacing="2.4">VALIDASI SKEMA SUMBER TERVERIFIKASI</text>
    <rect x="44" y="158" width="310" height="58" fill="#0A0A0A"/>
    <rect x="354" y="158" width="160" height="58" fill="#F8D028"/>
    <rect x="514" y="158" width="82" height="58" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1"/>
    <text x="64" y="192" fill="#FFFFFF" font-family="Jost, sans-serif" font-size="12" letter-spacing="2">SQL TERINDEKS · 56%</text>
    <text x="372" y="192" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="12" font-weight="600" letter-spacing="2">AUDIT · 29%</text>
    <text x="532" y="192" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="12" letter-spacing="1.5">15%</text>
    <line x1="44" y1="274" x2="596" y2="274" stroke="#0A0A0A" stroke-width="1"/>
    <text x="44" y="308" fill="#636560" font-family="Jost, sans-serif" font-size="12" letter-spacing="2.2">REKAYASA DATA PRAKTIS · FORUM ANALITIK FTC</text>
  </svg>`,
  research: `<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram Integrasi Layanan Publik FTC">
    <rect width="640" height="360" fill="#FFFFFF"/>
    <line x1="44" y1="64" x2="596" y2="64" stroke="#0A0A0A" stroke-width="1.25"/>
    <line x1="44" y1="296" x2="596" y2="296" stroke="#C6C8C2" stroke-width="1"/>
    <circle cx="152" cy="180" r="64" fill="none" stroke="#F8B828" stroke-width="18"/>
    <circle cx="152" cy="180" r="14" fill="#0A0A0A"/>
    <line x1="226" y1="180" x2="316" y2="180" stroke="#0A0A0A" stroke-width="1.25"/>
    <rect x="316" y="116" width="280" height="56" fill="#0A0A0A"/>
    <rect x="316" y="188" width="280" height="56" fill="#ECEEE9" stroke="#0A0A0A" stroke-width="1"/>
    <text x="336" y="149" fill="#F8D028" font-family="Jost, sans-serif" font-size="12" font-weight="600" letter-spacing="2.2">STANDAR DATA TERBUKA · 01</text>
    <text x="336" y="221" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="12" letter-spacing="2.2">ANTREAN KLINIK MITRA · SEMARANG</text>
    <text x="44" y="48" fill="#636560" font-family="Jost, sans-serif" font-size="12" letter-spacing="2.4">KOLABORASI RISET SISTEM INFORMASI FTC</text>
    <text x="44" y="326" fill="#0A0A0A" font-family="Jost, sans-serif" font-size="12" letter-spacing="2.2">SEMARANG &amp; PSDKU KEDIRI · 2025</text>
  </svg>`
};

const STORAGE_BOOKMARKS = 'udinus_dispatch_bookmarks_v1';
const STORAGE_SUBMISSIONS = 'udinus_dispatch_submissions_v1';
const STORAGE_DISPATCH = 'udinus_dispatch_subscribers_v1';

const state = {
  category: 'All',
  search: '',
  bookmarksOnly: false,
  bookmarks: loadJSON(STORAGE_BOOKMARKS, []),
  submissions: loadJSON(STORAGE_SUBMISSIONS, []),
  activeArticleId: null
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore restricted storage mode errors
  }
}

function estimateReadTime(paragraphs) {
  const words = paragraphs.join(' ').trim().split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 160));
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function padTwo(num) {
  return String(num).padStart(2, '0');
}

function showToast(msg) {
  const toast = document.getElementById('toastNotice');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2800);
}

function renderMediaMarkup(article, isHero) {
  if (article.image) {
    const prio = isHero ? ' fetchpriority="high"' : '';
    return `<img src="${article.image}" alt="${escapeHTML(article.imageAlt || article.title)}" width="2560" height="1920"${prio}>`;
  }
  return SVG_ARTWORKS[article.svgType] || SVG_ARTWORKS.tech;
}

function svgArrowNE() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="square" aria-hidden="true">
    <line x1="3" y1="13" x2="13" y2="3"></line>
    <polyline points="5,3 13,3 13,11"></polyline>
  </svg>`;
}

function svgBookmarkIcon(saved) {
  const fill = saved ? 'currentColor' : 'none';
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
    <path d="M6 3h12v18l-6-4-6 4V3z"></path>
  </svg>`;
}

function toggleBookmark(articleId) {
  const exists = state.bookmarks.includes(articleId);
  state.bookmarks = exists
    ? state.bookmarks.filter((id) => id !== articleId)
    : [...state.bookmarks, articleId];
  saveJSON(STORAGE_BOOKMARKS, state.bookmarks);
  showToast(exists ? 'Artikel dihapus dari daftar simpan.' : 'Artikel disimpan ke daftar baca.');

  const pageType = document.body.dataset.page;
  if (pageType === 'newsroom') {
    renderNewsroom();
    if (state.activeArticleId === articleId) {
      updateModalBookmarkButton();
    }
  } else if (pageType === 'archive') {
    updateArchiveBookmarkUI();
  }
}

/* ==========================================================================
   PAGE 1: NEWSROOM (index.html)
   ========================================================================== */
function getFilteredArticles() {
  const query = state.search.trim().toLowerCase();
  return ARTICLES.filter((article) => {
    const matchCategory = state.category === 'All' || article.category === state.category;
    const matchBookmark = !state.bookmarksOnly || state.bookmarks.includes(article.id);
    const haystack = `${article.title} ${article.excerpt} ${article.author} ${article.category}`.toLowerCase();
    const matchSearch = !query || haystack.includes(query);
    return matchCategory && matchBookmark && matchSearch;
  });
}

function renderNewsroom() {
  const featuredContainer = document.getElementById('featuredContainer');
  const breakingList = document.getElementById('breakingIndexList');
  const grid = document.getElementById('editorialGrid');
  const empty = document.getElementById('emptyState');
  const meta = document.getElementById('articleResultMeta');
  const gridMeta = document.getElementById('gridCountMeta');
  const bookmarkCount = document.getElementById('bookmarkCount');

  if (!featuredContainer || !grid) return;

  const filtered = getFilteredArticles();
  if (bookmarkCount) bookmarkCount.textContent = String(state.bookmarks.length);
  if (meta) meta.textContent = `${filtered.length} dari ${ARTICLES.length} laporan`;

  // Breaking / Latest Index (always renders top 4 stories for fast scanning)
  const indexStories = (filtered.length >= 4 ? filtered : ARTICLES).slice(0, 4);
  if (breakingList) {
    breakingList.innerHTML = indexStories
      .map((article, idx) => {
        const dot = idx === 0 ? '<span class="sn-dot sn-dot--solar" aria-hidden="true"></span>' : '';
        return `
          <li class="sn-index-item">
            <button type="button" class="sn-index-trigger" data-read-id="${article.id}">
              <span class="sn-index-num">${padTwo(idx + 1)}${dot}</span>
              <span class="sn-index-copy">
                <span class="sn-index-title">${escapeHTML(article.title)}</span>
                <span class="sn-index-meta">
                  <span>${escapeHTML(article.category)}</span>
                  <span>·</span>
                  <span>${escapeHTML(article.date)}</span>
                  <span>·</span>
                  <span>${estimateReadTime(article.paragraphs)} mnt</span>
                </span>
              </span>
              <span class="sn-index-arrow">${svgArrowNE()}</span>
            </button>
          </li>
        `;
      })
      .join('');
  }

  if (filtered.length === 0) {
    featuredContainer.innerHTML = `
      <div class="sn-lead-story__body">
        <h1 class="sn-lead-story__title">Edisi Tidak Ditemukan</h1>
        <p class="sn-lead-story__excerpt">
          Tidak ada laporan yang cocok dengan pencarian atau filter aktif. Reset filter pada bagian bawah untuk menampilkan seluruh berita kampus.
        </p>
      </div>
    `;
    grid.innerHTML = '';
    if (gridMeta) gridMeta.textContent = '0 laporan cocok';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');

  const lead = filtered.find((a) => a.featured) || filtered[0];
  const rest = filtered.filter((a) => a.id !== lead.id);
  const gridItems = rest.length > 0 ? rest : filtered;

  if (gridMeta) {
    gridMeta.textContent = `${gridItems.length} laporan pada kurasi aktif`;
  }

  const leadSaved = state.bookmarks.includes(lead.id);
  featuredContainer.innerHTML = `
    <article>
      <div class="sn-media-frame sn-media-frame--lead">
        ${renderMediaMarkup(lead, true)}
        <span class="sn-edge-tag" aria-hidden="true">${escapeHTML(lead.issueCode)} · ${escapeHTML(lead.category)}</span>
      </div>
      <div class="sn-lead-story__body">
        <h1 class="sn-lead-story__title">${escapeHTML(lead.title)}</h1>
        <p class="sn-lead-story__excerpt">${escapeHTML(lead.excerpt)}</p>
        <div class="sn-lead-story__footer">
          <div class="sn-meta-cluster">
            <span class="sn-category-chip sn-category-chip--solar">${escapeHTML(lead.category)}</span>
            <span>${escapeHTML(lead.author)}</span>
            <span>${escapeHTML(lead.date)}</span>
            <span>${estimateReadTime(lead.paragraphs)} mnt baca</span>
          </div>
          <div class="sn-lead-story__actions">
            <button type="button" class="sn-btn sn-btn--ghost sn-btn--bookmark ${leadSaved ? 'is-saved' : ''}" data-bookmark-id="${lead.id}" aria-pressed="${leadSaved}">
              ${leadSaved ? 'Tersimpan' : 'Simpan'}
            </button>
            <button type="button" class="sn-btn sn-btn--solar" data-read-id="${lead.id}">Baca Laporan</button>
            <a class="sn-btn sn-btn--ghost" href="berita.html?id=${encodeURIComponent(lead.id)}">Edisi Penuh</a>
          </div>
        </div>
      </div>
    </article>
  `;

  grid.innerHTML = gridItems
    .map((article) => {
      const saved = state.bookmarks.includes(article.id);
      return `
        <article class="sn-story-cell">
          <div class="sn-media-frame sn-media-frame--grid">
            ${renderMediaMarkup(article, false)}
            <span class="sn-edge-tag" aria-hidden="true">${escapeHTML(article.category)}</span>
          </div>
          <div class="sn-story-cell__body">
            <h3 class="sn-story-cell__title">${escapeHTML(article.title)}</h3>
            <div class="sn-story-cell__meta">
              <span>${escapeHTML(article.date)}</span>
              <span>·</span>
              <span>${estimateReadTime(article.paragraphs)} mnt baca</span>
              <span>·</span>
              <span>${escapeHTML(article.author)}</span>
            </div>
            <p class="sn-story-cell__excerpt">${escapeHTML(article.excerpt)}</p>
            <div class="sn-story-cell__actions">
              <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="sn-inline-action" data-read-id="${article.id}">Baca Cepat</button>
                <a class="sn-inline-action" href="berita.html?id=${encodeURIComponent(article.id)}">
                  <span>Halaman Penuh</span>
                  ${svgArrowNE()}
                </a>
              </div>
              <button type="button" class="sn-icon-btn ${saved ? 'is-saved' : ''}" data-bookmark-id="${article.id}" aria-pressed="${saved}" aria-label="${saved ? 'Hapus dari simpanan' : 'Simpan artikel'}: ${escapeHTML(article.title)}">
                ${svgBookmarkIcon(saved)}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function updateModalBookmarkButton() {
  const btn = document.getElementById('readerBookmarkBtn');
  if (!btn || !state.activeArticleId) return;
  const saved = state.bookmarks.includes(state.activeArticleId);
  btn.textContent = saved ? 'Tersimpan di Daftar' : 'Simpan Artikel';
  btn.setAttribute('aria-pressed', String(saved));
}

function openReader(articleId) {
  const modal = document.getElementById('readerModal');
  if (!modal) return;
  const article = ARTICLES.find((a) => a.id === articleId);
  if (!article) return;

  state.activeArticleId = articleId;
  document.getElementById('readerCategory').textContent = article.category;
  document.getElementById('readerReadTime').textContent = `${estimateReadTime(article.paragraphs)} mnt baca`;
  document.getElementById('readerTitle').textContent = article.title;
  document.getElementById('readerByline').textContent = `Oleh ${article.author} · ${article.date} · Fakultas Teknologi Cerdas (FTC)`;

  const fullLink = document.getElementById('readerFullPageLink');
  if (fullLink) fullLink.setAttribute('href', `berita.html?id=${encodeURIComponent(article.id)}`);

  const hero = document.getElementById('readerHero');
  hero.innerHTML = renderMediaMarkup(article, false);

  document.getElementById('readerContent').innerHTML = article.paragraphs
    .map((p) => `<p>${escapeHTML(p)}</p>`)
    .join('');

  updateModalBookmarkButton();
  modal.classList.remove('hidden');
}

function closeReader() {
  const modal = document.getElementById('readerModal');
  if (modal) modal.classList.add('hidden');
  state.activeArticleId = null;
}

function renderDrawerSubmissions() {
  const list = document.getElementById('submissionList');
  const queueTotal = document.getElementById('drawerQueueTotal');
  if (queueTotal) queueTotal.textContent = `${padTwo(state.submissions.length)} BERKAS`;
  if (!list) return;

  if (state.submissions.length === 0) {
    list.innerHTML = '<li>Belum ada kiriman naskah atau konsultasi tersimpan pada browser ini.</li>';
    return;
  }

  list.innerHTML = state.submissions
    .map(
      (item) => `
      <li>
        <strong>${escapeHTML(item.topik)} · ${escapeHTML(item.nama)}</strong>
        <span class="sn-ui-micro sn-tabular sn-section-meta">${escapeHTML(item.nim)} · ${escapeHTML(item.timestamp)}</span>
        <p style="margin:6px 0 0;color:var(--sn-muted);">${escapeHTML(item.pesan)}</p>
      </li>`
    )
    .join('');
}

function initNewsroomPage() {
  const todayEl = document.getElementById('todayDate');
  if (todayEl) {
    const formatted = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    todayEl.textContent = `VOL. XXXVI · ${formatted.toUpperCase()}`;
  }

  document.querySelectorAll('.sn-filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sn-filter-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      state.category = tab.dataset.category || 'All';
      renderNewsroom();
    });
  });

  const searchInput = document.getElementById('headlineSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderNewsroom();
    });
  }

  const bookmarkFilterBtn = document.getElementById('bookmarkFilterBtn');
  if (bookmarkFilterBtn) {
    bookmarkFilterBtn.addEventListener('click', () => {
      state.bookmarksOnly = !state.bookmarksOnly;
      bookmarkFilterBtn.setAttribute('aria-pressed', String(state.bookmarksOnly));
      renderNewsroom();
    });
  }

  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.category = 'All';
      state.search = '';
      state.bookmarksOnly = false;
      if (searchInput) searchInput.value = '';
      if (bookmarkFilterBtn) bookmarkFilterBtn.setAttribute('aria-pressed', 'false');
      document.querySelectorAll('.sn-filter-tab').forEach((t) => {
        const isAll = t.dataset.category === 'All';
        t.classList.toggle('is-active', isAll);
        t.setAttribute('aria-selected', String(isAll));
      });
      renderNewsroom();
    });
  }

  document.addEventListener('click', (e) => {
    const readBtn = e.target.closest('[data-read-id]');
    if (readBtn) {
      openReader(readBtn.dataset.readId);
      return;
    }
    const bookmarkBtn = e.target.closest('[data-bookmark-id]');
    if (bookmarkBtn) {
      toggleBookmark(bookmarkBtn.dataset.bookmarkId);
    }
  });

  const closeReaderBtn = document.getElementById('closeReaderBtn');
  const readerModal = document.getElementById('readerModal');
  if (closeReaderBtn) closeReaderBtn.addEventListener('click', closeReader);
  if (readerModal) {
    readerModal.addEventListener('click', (e) => {
      if (e.target === readerModal) closeReader();
    });
  }

  const readerBookmarkBtn = document.getElementById('readerBookmarkBtn');
  if (readerBookmarkBtn) {
    readerBookmarkBtn.addEventListener('click', () => {
      if (state.activeArticleId) toggleBookmark(state.activeArticleId);
    });
  }

  const readerShareBtn = document.getElementById('readerShareBtn');
  if (readerShareBtn) {
    readerShareBtn.addEventListener('click', async () => {
      if (!state.activeArticleId) return;
      const base = window.location.href.replace(/index\.html.*$/, '').replace(/#.*$/, '');
      const shareUrl = `${base}berita.html?id=${encodeURIComponent(state.activeArticleId)}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Tautan artikel disalin ke clipboard.');
      } catch {
        showToast(`Tautan siap dibagikan: berita.html?id=${state.activeArticleId}`);
      }
    });
  }

  // Video speed discs
  const video = document.getElementById('campusVideo');
  document.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.speed-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      if (video) {
        video.playbackRate = Number(btn.dataset.speed) || 1;
      }
    });
  });

  // Video archive disclosure
  const transcriptBtn = document.getElementById('transcriptToggleBtn');
  const transcriptPanel = document.getElementById('transcriptPanel');
  const transcriptVert = document.getElementById('transcriptPlusVert');
  if (transcriptBtn && transcriptPanel) {
    transcriptBtn.addEventListener('click', () => {
      const expanded = transcriptBtn.getAttribute('aria-expanded') === 'true';
      transcriptBtn.setAttribute('aria-expanded', String(!expanded));
      transcriptPanel.classList.toggle('hidden', expanded);
      if (transcriptVert) {
        transcriptVert.style.display = expanded ? '' : 'none';
      }
    });
  }

  // Weekly Dispatch Signup
  const dispatchForm = document.getElementById('weeklyDispatchForm');
  const dispatchStatus = document.getElementById('dispatchStatus');
  if (dispatchForm && dispatchStatus) {
    dispatchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('dispatchEmail');
      const email = emailInput ? emailInput.value.trim() : '';
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        dispatchStatus.textContent = 'Masukkan alamat email aktif sebelum mendaftar buletin.';
        if (emailInput) emailInput.focus();
        return;
      }
      const list = loadJSON(STORAGE_DISPATCH, []);
      if (!list.includes(email)) {
        saveJSON(STORAGE_DISPATCH, [email, ...list].slice(0, 20));
      }
      dispatchStatus.textContent = `Terdaftar untuk edisi Senin pagi: ${email}`;
      dispatchForm.reset();
      showToast('Langganan buletin mingguan tercatat.');
    });
  }

  // Drawer interactions
  const drawer = document.getElementById('submissionDrawer');
  const openDrawerBtn = document.getElementById('openDrawerBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  if (openDrawerBtn && drawer) {
    openDrawerBtn.addEventListener('click', () => {
      drawer.classList.remove('hidden');
      renderDrawerSubmissions();
    });
  }
  if (closeDrawerBtn && drawer) {
    closeDrawerBtn.addEventListener('click', () => drawer.classList.add('hidden'));
  }
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) drawer.classList.add('hidden');
    });
  }

  const subForm = document.getElementById('submissionForm');
  const drawerErr = document.getElementById('drawerErrorBox');
  if (subForm) {
    subForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = subForm.nama.value.trim();
      const nim = subForm.nim.value.trim();
      const topik = subForm.topik.value;
      const email = subForm.email.value.trim();
      const pesan = subForm.pesan.value.trim();

      const missing = [];
      if (!nama) missing.push('Nama Lengkap');
      if (!nim) missing.push('NIM / ID Penulis');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) missing.push('Email Aktif');
      if (!pesan) missing.push('Ringkasan Naskah / Pertanyaan');

      if (missing.length > 0) {
        if (drawerErr) {
          drawerErr.innerHTML = `<p class="sn-error-summary__title">Lengkapi kolom berikut</p><p style="margin:0;">${escapeHTML(missing.join(', '))}</p>`;
          drawerErr.classList.remove('hidden');
          drawerErr.focus();
        }
        return;
      }

      if (drawerErr) drawerErr.classList.add('hidden');

      const entry = {
        ticket: generateTicketCode(state.submissions.length + 1),
        nama,
        nim,
        topik,
        prioritas: 'Reguler',
        email,
        pesan,
        timestamp: new Date().toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        })
      };

      state.submissions = [entry, ...state.submissions].slice(0, 12);
      saveJSON(STORAGE_SUBMISSIONS, state.submissions);
      renderDrawerSubmissions();
      subForm.reset();
      showToast(`Berkas ${entry.ticket} tercatat di antrean redaksi.`);
    });
  }

  const clearSubBtn = document.getElementById('clearSubmissionsBtn');
  if (clearSubBtn) {
    clearSubBtn.addEventListener('click', () => {
      state.submissions = [];
      saveJSON(STORAGE_SUBMISSIONS, []);
      renderDrawerSubmissions();
      showToast('Riwayat kiriman lokal dibersihkan.');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeReader();
      if (drawer) drawer.classList.add('hidden');
    }
  });

  renderNewsroom();
  renderDrawerSubmissions();
}

/* ==========================================================================
   PAGE 2: LONGFORM ARCHIVE READER (berita.html)
   ========================================================================== */
function updateArchiveBookmarkUI() {
  const countEl = document.getElementById('archiveBookmarkCount');
  if (countEl) countEl.textContent = String(state.bookmarks.length);
  const btn = document.getElementById('lfBookmarkBtn');
  if (btn && state.activeArticleId) {
    const saved = state.bookmarks.includes(state.activeArticleId);
    btn.textContent = saved ? 'Tersimpan' : 'Simpan Artikel';
    btn.classList.toggle('is-saved', saved);
    btn.setAttribute('aria-pressed', String(saved));
  }
}

function loadArchiveArticle(articleId, shouldScroll) {
  const article = ARTICLES.find((a) => a.id === articleId) || ARTICLES[0];
  state.activeArticleId = article.id;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('lfTitle', article.title);
  setText('lfCategory', article.category);
  setText('lfAuthor', article.author);
  setText('lfDate', article.date);
  setText('lfReadTime', `${estimateReadTime(article.paragraphs)} mnt baca`);
  setText('lfCaption', article.caption || article.title);
  setText('lfSideCategory', article.category);
  setText('lfSideDate', article.date);
  setText('lfVerticalMeta', `${estimateReadTime(article.paragraphs)} MNT BACA · ${article.issueCode}`);
  setText('lfQuoteText', `"${article.quote}"`);

  const quoteCite = document.getElementById('lfQuoteCite');
  if (quoteCite) {
    quoteCite.innerHTML = `<span class="sn-dot sn-dot--solar" aria-hidden="true"></span><span>${escapeHTML(article.quoteCite)}</span>`;
  }

  const mediaFrame = document.getElementById('lfMediaFrame');
  if (mediaFrame) {
    mediaFrame.innerHTML = `
      ${renderMediaMarkup(article, true)}
      <span class="sn-edge-tag" aria-hidden="true">${escapeHTML(article.issueCode)} · ${escapeHTML(article.category)}</span>
    `;
  }

  const bodyEl = document.getElementById('lfBody');
  if (bodyEl) {
    bodyEl.innerHTML = article.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join('');
  }

  // Highlight active chapter & archive cards
  document.querySelectorAll('[data-select-article]').forEach((el) => {
    const active = el.dataset.selectArticle === article.id;
    el.classList.toggle('is-active', active);
    if (el.hasAttribute('aria-current')) {
      if (active) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    } else if (active) {
      el.setAttribute('aria-current', 'true');
    }
  });

  document.querySelectorAll('.sn-archive-item').forEach((card) => {
    card.classList.toggle('is-current', card.dataset.cardId === article.id);
  });

  renderArchiveDigest(article.id);
  updateArchiveBookmarkUI();

  if (shouldScroll) {
    const target = document.getElementById('longformArticle');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderArchiveDigest(activeId) {
  const digestGrid = document.getElementById('archiveDigestGrid');
  if (!digestGrid) return;
  const others = ARTICLES.filter((a) => a.id !== activeId);
  digestGrid.innerHTML = others
    .map(
      (article) => {
        const idx = ARTICLES.findIndex((a) => a.id === article.id);
        return `
      <article class="sn-archive-item" data-card-id="${article.id}">
        <h3>${escapeHTML(article.title)}</h3>
        <div class="sn-meta-cluster">
          <span class="sn-category-chip">${escapeHTML(article.category)}</span>
          <span>${padTwo(idx + 1)}</span>
          <span>${escapeHTML(article.date)}</span>
          <span>${estimateReadTime(article.paragraphs)} mnt baca</span>
        </div>
        <p>${escapeHTML(article.excerpt)}</p>
        <div>
          <button type="button" class="sn-btn sn-btn--ghost" data-select-article="${article.id}">
            Muat di Kolom Baca
          </button>
        </div>
      </article>`;
      }
    )
    .join('');
}

function initArchivePage() {
  const chapterList = document.getElementById('archiveChapterList');

  if (chapterList) {
    chapterList.innerHTML = ARTICLES.map(
      (article, idx) => `
      <li class="sn-chapter-item">
        <button type="button" class="sn-chapter-btn" data-select-article="${article.id}">
          <span class="sn-chapter-num">${padTwo(idx + 1)}</span>
          <span class="sn-chapter-label">${escapeHTML(article.title)}</span>
        </button>
      </li>`
    ).join('');
  }

  document.addEventListener('click', (e) => {
    const selectBtn = e.target.closest('[data-select-article]');
    if (selectBtn) {
      const id = selectBtn.dataset.selectArticle;
      loadArchiveArticle(id, true);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `berita.html?id=${encodeURIComponent(id)}`);
      }
    }
  });

  // Font size scale circular discs
  document.querySelectorAll('[data-font-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-font-scale]').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      document.documentElement.style.setProperty('--reader-font-size', btn.dataset.fontScale);
    });
  });

  const lfBookmarkBtn = document.getElementById('lfBookmarkBtn');
  if (lfBookmarkBtn) {
    lfBookmarkBtn.addEventListener('click', () => {
      if (state.activeArticleId) toggleBookmark(state.activeArticleId);
    });
  }

  const lfShareBtn = document.getElementById('lfShareBtn');
  if (lfShareBtn) {
    lfShareBtn.addEventListener('click', async () => {
      const shareUrl = `${window.location.href.split('?')[0]}?id=${encodeURIComponent(state.activeArticleId || ARTICLES[0].id)}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Tautan arsip disalin ke clipboard.');
      } catch {
        showToast('Tautan siap dibagikan dari bilah alamat.');
      }
    });
  }

  // Reading progress rule (compositor transform: scaleX)
  const progressBar = document.getElementById('readingProgressBar');
  if (progressBar) {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id') || window.location.hash.replace('#', '');
  loadArchiveArticle(requestedId || ARTICLES[0].id, false);
}

/* ==========================================================================
   PAGE 3: CONSULTATION & TRI-BAND SUMMARY (konsultasi.html)
   ========================================================================== */
function generateTicketCode(seq) {
  return `FTC-2025-${String(seq).padStart(3, '0')}`;
}

function renderConsultQueue() {
  const list = document.getElementById('pageQueueList');
  const empty = document.getElementById('queueEmptyState');
  const headerCount = document.getElementById('headerQueueCount');
  const tribandCount = document.getElementById('tribandQueueCount');

  if (headerCount) headerCount.textContent = String(state.submissions.length);
  if (tribandCount) tribandCount.textContent = `${padTwo(state.submissions.length)} BERKAS`;

  if (!list || !empty) return;

  if (state.submissions.length === 0) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  list.innerHTML = state.submissions
    .map(
      (item, idx) => `
      <li class="sn-queue-item">
        <span class="sn-queue-item__num">${padTwo(idx + 1)}</span>
        <div class="sn-queue-item__content">
          <h3 class="sn-queue-item__title">${escapeHTML(item.nama)}</h3>
          <div class="sn-queue-item__meta">
            <span class="sn-category-chip sn-category-chip--solar">${escapeHTML(item.topik)}</span>
            <span>${escapeHTML(item.ticket || generateTicketCode(idx + 1))}</span>
            <span>${escapeHTML(item.nim)}</span>
            <span>${escapeHTML(item.prioritas || 'Reguler')}</span>
            <span>${escapeHTML(item.timestamp)}</span>
          </div>
          <p class="sn-queue-item__msg">${escapeHTML(item.pesan)}</p>
        </div>
        <button type="button" class="sn-btn sn-btn--ghost" data-remove-queue="${idx}">Hapus</button>
      </li>`
    )
    .join('');
}

function initConsultPage() {
  const form = document.getElementById('konsultasiPageForm');
  if (!form) return;

  const fields = {
    nama: document.getElementById('kNama'),
    nim: document.getElementById('kNim'),
    topik: document.getElementById('kTopik'),
    email: document.getElementById('kEmail'),
    prioritas: document.getElementById('kPrioritasSelect'),
    pesan: document.getElementById('kPesan')
  };

  const errorSummary = document.getElementById('formErrorSummary');
  const counterEl = document.getElementById('kPesanCounter');
  const statusPill = document.getElementById('previewStatusPill');
  const statusText = document.getElementById('previewStatusText');
  const ticketBox = document.getElementById('confirmationTicket');
  const ticketCode = document.getElementById('ticketCode');
  const ticketMsg = document.getElementById('ticketMessage');

  function syncPreview() {
    const setPreview = (id, val, fallback) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val || fallback;
    };

    setPreview('previewNama', fields.nama.value.trim(), 'Belum diisi');
    setPreview('previewNim', fields.nim.value.trim(), 'Belum diisi');
    setPreview('previewTopik', fields.topik.value, 'Akademik');
    setPreview('previewEmail', fields.email.value.trim(), 'Belum diisi');
    setPreview(
      'previewSla',
      fields.prioritas.value === 'Prioritas' ? '4 Jam Kerja' : '1 Hari Kerja',
      '1 Hari Kerja'
    );

    if (counterEl) {
      counterEl.textContent = `${fields.pesan.value.length} / 600 karakter`;
    }
  }

  function clearFieldError(inputEl, errorId) {
    if (inputEl) inputEl.removeAttribute('aria-invalid');
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = '';
  }

  Object.values(fields).forEach((el) => {
    if (!el) return;
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      syncPreview();
      if (el.id) clearFieldError(el, `${el.id}Error`);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = [];

    const nama = fields.nama.value.trim();
    const nim = fields.nim.value.trim();
    const topik = fields.topik.value;
    const email = fields.email.value.trim();
    const prioritas = fields.prioritas.value;
    const pesan = fields.pesan.value.trim();

    clearFieldError(fields.nama, 'kNamaError');
    clearFieldError(fields.nim, 'kNimError');
    clearFieldError(fields.email, 'kEmailError');
    clearFieldError(fields.pesan, 'kPesanError');

    if (nama.length < 3) {
      errors.push({ id: 'kNama', msg: 'Nama lengkap minimal 3 karakter.' });
    }
    if (nim.length < 5) {
      errors.push({ id: 'kNim', msg: 'Masukkan NIM atau identitas mahasiswa yang valid.' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push({ id: 'kEmail', msg: 'Format alamat email belum valid.' });
    }
    if (pesan.length < 15) {
      errors.push({ id: 'kPesan', msg: 'Uraikan pesan atau ringkasan naskah minimal 15 karakter.' });
    }

    if (errors.length > 0) {
      errors.forEach((err) => {
        const input = document.getElementById(err.id);
        const errEl = document.getElementById(`${err.id}Error`);
        if (input) input.setAttribute('aria-invalid', 'true');
        if (errEl) errEl.textContent = err.msg;
      });
      if (errorSummary) {
        errorSummary.innerHTML = `
          <p class="sn-error-summary__title">Periksa ${errors.length} kolom sebelum mengirim</p>
          <ul>
            ${errors.map((err) => `<li><a href="#${err.id}">${escapeHTML(err.msg)}</a></li>`).join('')}
          </ul>
        `;
        errorSummary.classList.remove('hidden');
        errorSummary.focus();
      }
      return;
    }

    if (errorSummary) errorSummary.classList.add('hidden');

    const ticket = generateTicketCode(state.submissions.length + 1);
    const entry = {
      ticket,
      nama,
      nim,
      topik,
      prioritas,
      email,
      pesan,
      timestamp: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    };

    state.submissions = [entry, ...state.submissions].slice(0, 12);
    saveJSON(STORAGE_SUBMISSIONS, state.submissions);
    renderConsultQueue();

    if (statusPill) statusPill.classList.add('sn-status-pill--confirmed');
    if (statusText) statusText.textContent = 'Tercatat';
    if (ticketCode) ticketCode.textContent = ticket;
    if (ticketMsg) {
      ticketMsg.textContent = `Pengajuan atas nama ${nama} (${topik}) tersimpan di antrean lokal dan sinkron dengan Newsroom.`;
    }
    if (ticketBox) ticketBox.classList.remove('hidden');

    form.reset();
    syncPreview();
    showToast(`Tiket ${ticket} berhasil dicatat.`);
  });

  const resetFormBtn = document.getElementById('resetConsultFormBtn');
  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      if (errorSummary) errorSummary.classList.add('hidden');
      ['kNama', 'kNim', 'kEmail', 'kPesan'].forEach((id) => {
        clearFieldError(document.getElementById(id), `${id}Error`);
      });
      if (statusPill) statusPill.classList.remove('sn-status-pill--confirmed');
      if (statusText) statusText.textContent = 'Draf';
      if (ticketBox) ticketBox.classList.add('hidden');
      syncPreview();
    });
  }

  const clearQueueBtn = document.getElementById('clearPageQueueBtn');
  if (clearQueueBtn) {
    clearQueueBtn.addEventListener('click', () => {
      state.submissions = [];
      saveJSON(STORAGE_SUBMISSIONS, []);
      renderConsultQueue();
      showToast('Seluruh riwayat antrean lokal dibersihkan.');
    });
  }

  const queueList = document.getElementById('pageQueueList');
  if (queueList) {
    queueList.addEventListener('click', (e) => {
      const rmBtn = e.target.closest('[data-remove-queue]');
      if (!rmBtn) return;
      const idx = Number(rmBtn.dataset.removeQueue);
      if (Number.isInteger(idx) && idx >= 0 && idx < state.submissions.length) {
        state.submissions.splice(idx, 1);
        saveJSON(STORAGE_SUBMISSIONS, state.submissions);
        renderConsultQueue();
        showToast('Satu berkas dihapus dari antrean.');
      }
    });
  }

  syncPreview();
  renderConsultQueue();
}

/* Bootstrapping */
document.addEventListener('DOMContentLoaded', () => {
  const pageType = document.body.dataset.page;
  if (pageType === 'newsroom') {
    initNewsroomPage();
  } else if (pageType === 'archive') {
    initArchivePage();
  } else if (pageType === 'konsultasi') {
    initConsultPage();
  }
});
