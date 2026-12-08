const ARTICLES = [
  {
    id: 'wisuda-udinus-2025',
    title: 'Wisuda UDINUS 2025 Kukuhkan 1.200+ Lulusan Siap Industri Digital',
    category: 'Events',
    date: '14 Nov 2025',
    author: 'Meja Redaksi Kampus',
    featured: true,
    image: 'img/UDINUS-KEDIRI-4-3-scaled.jpg',
    imageAlt: 'Gedung Kampus Universitas Dian Nuswantoro',
    excerpt:
      'Universitas Dian Nuswantoro menggelar prosesi wisuda dengan lebih dari 1.200 wisudawan lintas fakultas yang diarahkan menjawab kebutuhan rekayasa perangkat lunak, analitik data, dan industri kreatif.',
    paragraphs: [
      'Universitas Dian Nuswantoro melaksanakan wisuda periode 2025 dengan diikuti lebih dari 1.200 wisudawan dari Fakultas Ilmu Komputer, Fakultas Ekonomi dan Bisnis, Fakultas Teknik, Fakultas Kesehatan, serta Fakultas Ilmu Budaya.',
      'Dalam pidato pengukuhannya, pimpinan universitas menegaskan komitmen kurikulum berbasis proyek nyata agar lulusan tidak hanya menguasai teori akademik, tetapi juga adaptif terhadap otomasi industri dan ekosistem digital nasional.',
      'Sejumlah lulusan terbaik turut memamerkan karya tugas akhir mulai dari sistem pemantauan infrastruktur kampus berbasis sensor hingga aplikasi layanan publik berbasis web responsif.'
    ]
  },
  {
    id: 'esport-nasional-udinus',
    title: 'Tim E-Sport UDINUS Raih Juara 1 Nasional di Tengah Ekosistem Riset Gaming',
    category: 'Campus Tech',
    date: '09 Nov 2025',
    author: 'Sultan Hafidz',
    svgType: 'esport',
    excerpt:
      'Menghadapi ratusan tim perguruan tinggi se-Indonesia, kontingen UKM e-Sport UDINUS menyabet podium pertama sekaligus memperkuat agenda riset gim kompetitif kampus.',
    paragraphs: [
      'Tim e-Sport Universitas Dian Nuswantoro berhasil meraih juara pertama pada E-Sport Championship 2025 setelah melalui babak penyisihan dan grand final yang ketat melawan ratusan tim universitas.',
      'Prestasi ini didukung oleh fasilitas latihan terstruktur, evaluasi rekaman pertandingan berbasis statistik, serta pendampingan UKM yang menggabungkan disiplin strategi tim dengan manajemen waktu kuliah.',
      'Ke depan, laboratorium multimedia dan komunitas mahasiswa berencana menggelar liga internal sekaligus lokakarya pengembangan gim serta penyiaran digital.'
    ]
  },
  {
    id: 'ai-lab-nlp-javanese',
    title: 'Laboratorium Data & AI Kembangkan Korpus NLP Bahasa Jawa–Indonesia',
    category: 'Data & AI',
    date: '04 Nov 2025',
    author: 'Tim Riset FIK',
    svgType: 'ai',
    excerpt:
      'Peneliti muda dan mahasiswa Sistem Informasi menyusun dataset bilingual terkurasi untuk meningkatkan akurasi klasifikasi dokumen dan layanan informasi kampus.',
    paragraphs: [
      'Kelompok studi Data & AI di Fakultas Ilmu Komputer merilis fase awal korpus paralel Bahasa Indonesia dan Bahasa Jawa dialek Semarangan untuk kebutuhan pemrosesan bahasa alami.',
      'Pendekatan evaluasi berfokus pada model ringan yang dapat dijalankan di server kampus tanpa ketergantungan penuh pada komputasi awan berbiaya tinggi.',
      'Dataset tersebut akan dimanfaatkan untuk asisten informasi akademik mahasiswa serta pengarsipan naskah berita daerah.'
    ]
  },
  {
    id: 'campus-systems-sso',
    title: 'Modernisasi Sistem Layanan Akademik: Audit Keandalan & Antrean Presensi',
    category: 'Systems',
    date: '29 Okt 2025',
    author: 'Divisi Infrastruktur TI',
    svgType: 'systems',
    excerpt:
      'Optimalisasi caching, pemisahan antrean puncak KRS, dan pemantauan latensi memangkas waktu respons portal mahasiswa di jam sibuk perkuliahan.',
    paragraphs: [
      'Lonjakan akses pada awal masa pengisian KRS dan jam presensi pagi kerap menjadi ujian utama keandalan sistem informasi perguruan tinggi.',
      'Melalui pemetaan ulang query basis data serta penerapan rate-limiting yang terukur, waktu muat halaman jadwal dan presensi berhasil ditekan secara signifikan.',
      'Mahasiswa juga memperoleh papan status layanan transparan sehingga kendala jaringan lokal maupun pemeliharaan terjadwal dapat terpantau cepat.'
    ]
  },
  {
    id: 'hackathon-smart-campus',
    title: 'Campus Tech Sprint 48 Jam Lahirkan Purwarupa Aksesibilitas Ruang Kuliah',
    category: 'Campus Tech',
    date: '21 Okt 2025',
    author: 'Redaksi Teknologi',
    svgType: 'tech',
    excerpt:
      'Sebanyak 24 tim lintas prodi merancang peta ruangan interaktif, pengingat tenggat kuliah, dan sistem reservasi laboratorium berbasis web standar terbuka.',
    paragraphs: [
      'Ajang Campus Tech Sprint mempertemukan mahasiswa Teknik Informatika, Sistem Informasi, dan Desain Komunikasi Visual dalam tantangan membangun solusi kampus selama 48 jam.',
      'Pemenang utama menghadirkan aplikasi penjadwalan laboratorium terpadu yang memverifikasi bentrok ruang secara otomatis serta menyediakan ekspor kalender standar.',
      'Seluruh kode purwarupa dipublikasikan sebagai proyek sumber terbuka untuk dilanjutkan pada mata kuliah rekayasa perangkat lunak.'
    ]
  },
  {
    id: 'data-observability-workshop',
    title: 'Kuliah Umum Rekayasa Data: Membangun Pipeline Bersih Tanpa Over-Engineering',
    category: 'Data & AI',
    date: '15 Okt 2025',
    author: 'Forum Analitik Kampus',
    svgType: 'data',
    excerpt:
      'Praktisi industri menekankan pentingnya validasi skema sejak sumber, pemantauan kualitas data, dan dokumentasi ringkas bagi tim kecil.',
    paragraphs: [
      'Dalam kuliah umum bertema rekayasa data praktis, mahasiswa diajak memahami mengapa arsitektur sederhana berbasis SQL terindeks sering mengungguli tumpukan tool yang kompleks.',
      'Peserta mempraktikkan audit data inventaris dan pelacakan anomali input secara langsung menggunakan contoh kasus operasional harian.',
      'Materi lengkap tersedia melalui repositori modul pembelajaran fakultas.'
    ]
  }
];

const SVG_ARTWORKS = {
  esport: `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi E-Sport Kampus">
    <rect width="400" height="225" fill="#141413"/>
    <path d="M0 175 L400 175" stroke="#b91c1c" stroke-width="2"/>
    <circle cx="200" cy="105" r="56" fill="none" stroke="#f6f4ef" stroke-width="2"/>
    <polygon points="182,82 228,105 182,128" fill="#b91c1c"/>
    <text x="24" y="34" fill="#d6d3cd" font-family="monospace" font-size="12">CHAMPIONSHIP // 2025</text>
  </svg>`,
  ai: `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Riset AI">
    <rect width="400" height="225" fill="#ede9e0"/>
    <g stroke="#141413" stroke-width="1.5" fill="none">
      <circle cx="95" cy="70" r="14"/><circle cx="95" cy="155" r="14"/>
      <circle cx="200" cy="55" r="14"/><circle cx="200" cy="112" r="14"/><circle cx="200" cy="170" r="14"/>
      <circle cx="305" cy="112" r="18" fill="#0f3d5e"/>
      <line x1="109" y1="70" x2="186" y2="55"/><line x1="109" y1="70" x2="186" y2="112"/>
      <line x1="109" y1="155" x2="186" y2="112"/><line x1="109" y1="155" x2="186" y2="170"/>
      <line x1="214" y1="55" x2="287" y2="112"/><line x1="214" y1="112" x2="287" y2="112"/><line x1="214" y1="170" x2="287" y2="112"/>
    </g>
    <text x="24" y="206" fill="#57534e" font-family="monospace" font-size="11">NLP CORPUS · SEMARANG</text>
  </svg>`,
  systems: `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Sistem Terdistribusi">
    <rect width="400" height="225" fill="#0f3d5e"/>
    <rect x="44" y="48" width="90" height="44" fill="#f6f4ef"/>
    <rect x="155" y="90" width="90" height="44" fill="#f6f4ef"/>
    <rect x="266" y="132" width="90" height="44" fill="#b91c1c"/>
    <path d="M134 70 H198 V90 M245 112 H311 V132" stroke="#f6f4ef" stroke-width="2" fill="none"/>
    <text x="44" y="200" fill="#e0edf6" font-family="monospace" font-size="11">LATENCY AUDIT · 99.9% UPTIME</text>
  </svg>`,
  tech: `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Campus Tech Sprint">
    <rect width="400" height="225" fill="#f6f4ef"/>
    <rect x="30" y="34" width="340" height="156" fill="none" stroke="#141413" stroke-width="2"/>
    <line x1="30" y1="64" x2="370" y2="64" stroke="#141413" stroke-width="2"/>
    <rect x="52" y="84" width="120" height="80" fill="#b91c1c"/>
    <rect x="192" y="84" width="156" height="22" fill="#141413"/>
    <rect x="192" y="118" width="120" height="14" fill="#a8a29e"/>
    <rect x="192" y="144" width="96" height="14" fill="#a8a29e"/>
  </svg>`,
  data: `<svg viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi Pipeline Data">
    <rect width="400" height="225" fill="#1c1b18"/>
    <rect x="56" y="128" width="36" height="52" fill="#d6d3cd"/>
    <rect x="114" y="96" width="36" height="84" fill="#d6d3cd"/>
    <rect x="172" y="64" width="36" height="116" fill="#b91c1c"/>
    <rect x="230" y="82" width="36" height="98" fill="#d6d3cd"/>
    <rect x="288" y="48" width="36" height="132" fill="#0f3d5e"/>
    <line x1="40" y1="180" x2="360" y2="180" stroke="#f6f4ef" stroke-width="1.5"/>
  </svg>`
};

const STORAGE_BOOKMARKS = 'udinus_dispatch_bookmarks_v1';
const STORAGE_SUBMISSIONS = 'udinus_dispatch_submissions_v1';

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
    // Ignore storage quota errors in restricted browsing modes
  }
}

function estimateReadTime(paragraphs) {
  const words = paragraphs.join(' ').trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 180));
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const toast = document.getElementById('toastNotice');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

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
  const filtered = getFilteredArticles();
  const featuredContainer = document.getElementById('featuredContainer');
  const leadSection = document.getElementById('leadSection');
  const grid = document.getElementById('editorialGrid');
  const empty = document.getElementById('emptyState');
  const meta = document.getElementById('articleResultMeta');
  const bookmarkCount = document.getElementById('bookmarkCount');

  bookmarkCount.textContent = String(state.bookmarks.length);
  meta.textContent = `Menampilkan ${filtered.length} dari ${ARTICLES.length} laporan`;

  if (filtered.length === 0) {
    leadSection.classList.add('hidden');
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');

  const lead = filtered.find((a) => a.featured) || filtered[0];
  const rest = filtered.filter((a) => a.id !== lead.id);

  leadSection.classList.remove('hidden');
  const leadSaved = state.bookmarks.includes(lead.id);
  const leadMedia = lead.image
    ? `<img src="${lead.image}" alt="${escapeHTML(lead.imageAlt || lead.title)}">`
    : SVG_ARTWORKS[lead.svgType] || SVG_ARTWORKS.tech;

  featuredContainer.innerHTML = `
    <article class="lead-card">
      <div class="lead-card__media">${leadMedia}</div>
      <div class="lead-card__content">
        <div>
          <div class="lead-card__meta">
            <span class="tag">${escapeHTML(lead.category)}</span>
            <span class="mono-meta">${escapeHTML(lead.date)} · ${estimateReadTime(lead.paragraphs)} min read</span>
          </div>
          <h2 class="lead-card__title">${escapeHTML(lead.title)}</h2>
          <p class="lead-card__excerpt">${escapeHTML(lead.excerpt)}</p>
        </div>
        <div class="lead-card__footer">
          <span class="mono-meta">Oleh ${escapeHTML(lead.author)}</span>
          <div style="display:flex;gap:0.5rem;align-items:center;">
            <button type="button" class="bookmark-icon-btn ${leadSaved ? 'is-saved' : ''}" data-bookmark-id="${lead.id}">
              ${leadSaved ? 'Tersimpan' : 'Simpan'}
            </button>
            <button type="button" class="btn btn--primary" data-read-id="${lead.id}">Baca Laporan</button>
          </div>
        </div>
      </div>
    </article>
  `;

  grid.innerHTML = rest
    .map((article) => {
      const saved = state.bookmarks.includes(article.id);
      const visual = article.image
        ? `<img src="${article.image}" alt="${escapeHTML(article.imageAlt || article.title)}">`
        : SVG_ARTWORKS[article.svgType] || SVG_ARTWORKS.tech;

      return `
        <article class="story-card">
          <div class="story-card__visual">${visual}</div>
          <div class="story-card__body">
            <div class="story-card__top">
              <span class="tag tag--navy">${escapeHTML(article.category)}</span>
              <span class="mono-meta">${estimateReadTime(article.paragraphs)} min</span>
            </div>
            <h3 class="story-card__title">${escapeHTML(article.title)}</h3>
            <p class="story-card__excerpt">${escapeHTML(article.excerpt)}</p>
            <div class="story-card__actions">
              <button type="button" class="link-btn" data-read-id="${article.id}">Baca Selengkapnya →</button>
              <button type="button" class="bookmark-icon-btn ${saved ? 'is-saved' : ''}" data-bookmark-id="${article.id}">
                ${saved ? 'Tersimpan' : 'Simpan'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function toggleBookmark(articleId) {
  const exists = state.bookmarks.includes(articleId);
  state.bookmarks = exists
    ? state.bookmarks.filter((id) => id !== articleId)
    : [...state.bookmarks, articleId];
  saveJSON(STORAGE_BOOKMARKS, state.bookmarks);
  renderNewsroom();
  if (state.activeArticleId === articleId) {
    updateModalBookmarkButton();
  }
  showToast(exists ? 'Artikel dihapus dari daftar simpan.' : 'Artikel disimpan ke daftar baca.');
}

function updateModalBookmarkButton() {
  const btn = document.getElementById('readerBookmarkBtn');
  if (!btn || !state.activeArticleId) return;
  const saved = state.bookmarks.includes(state.activeArticleId);
  btn.textContent = saved ? 'Tersimpan di Daftar' : 'Simpan Artikel';
}

function openReader(articleId) {
  const article = ARTICLES.find((a) => a.id === articleId);
  if (!article) return;
  state.activeArticleId = articleId;

  document.getElementById('readerCategory').textContent = article.category;
  document.getElementById('readerReadTime').textContent = `${estimateReadTime(article.paragraphs)} min read`;
  document.getElementById('readerTitle').textContent = article.title;
  document.getElementById('readerByline').textContent = `Oleh ${article.author} · ${article.date}`;

  const hero = document.getElementById('readerHero');
  if (article.image) {
    hero.innerHTML = `<img src="${article.image}" alt="${escapeHTML(article.imageAlt || article.title)}">`;
    hero.classList.remove('hidden');
  } else {
    hero.innerHTML = '';
    hero.classList.add('hidden');
  }

  document.getElementById('readerContent').innerHTML = article.paragraphs
    .map((p) => `<p>${escapeHTML(p)}</p>`)
    .join('');

  updateModalBookmarkButton();
  document.getElementById('readerModal').classList.remove('hidden');
}

function closeReader() {
  document.getElementById('readerModal').classList.add('hidden');
  state.activeArticleId = null;
}

function renderSubmissions() {
  const list = document.getElementById('submissionList');
  if (!list) return;
  if (state.submissions.length === 0) {
    list.innerHTML = '<li class="submission-item">Belum ada kiriman naskah atau konsultasi tersimpan.</li>';
    return;
  }
  list.innerHTML = state.submissions
    .map(
      (item) => `
      <li class="submission-item">
        <strong>${escapeHTML(item.topik)} — ${escapeHTML(item.nama)}</strong>
        <span class="mono-meta">${escapeHTML(item.nim)} · ${escapeHTML(item.timestamp)}</span>
        <p style="margin:0.35rem 0 0;">${escapeHTML(item.pesan)}</p>
      </li>`
    )
    .join('');
}

function initEvents() {
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.remove('is-active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('is-active');
      pill.setAttribute('aria-selected', 'true');
      state.category = pill.dataset.category;
      renderNewsroom();
    });
  });

  const searchInput = document.getElementById('headlineSearch');
  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderNewsroom();
  });

  const bookmarkFilterBtn = document.getElementById('bookmarkFilterBtn');
  bookmarkFilterBtn.addEventListener('click', () => {
    state.bookmarksOnly = !state.bookmarksOnly;
    bookmarkFilterBtn.setAttribute('aria-pressed', String(state.bookmarksOnly));
    renderNewsroom();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.category = 'All';
    state.search = '';
    state.bookmarksOnly = false;
    searchInput.value = '';
    bookmarkFilterBtn.setAttribute('aria-pressed', 'false');
    document.querySelectorAll('.filter-pill').forEach((p) => {
      const isAll = p.dataset.category === 'All';
      p.classList.toggle('is-active', isAll);
      p.setAttribute('aria-selected', String(isAll));
    });
    renderNewsroom();
  });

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

  document.getElementById('closeReaderBtn').addEventListener('click', closeReader);
  document.getElementById('readerModal').addEventListener('click', (e) => {
    if (e.target.id === 'readerModal') closeReader();
  });

  document.getElementById('readerBookmarkBtn').addEventListener('click', () => {
    if (state.activeArticleId) toggleBookmark(state.activeArticleId);
  });

  document.getElementById('readerShareBtn').addEventListener('click', async () => {
    if (!state.activeArticleId) return;
    const shareUrl = `${window.location.href.split('#')[0]}#${state.activeArticleId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Tautan artikel disalin ke clipboard.');
    } catch {
      showToast(`Tautan siap dibagikan: #${state.activeArticleId}`);
    }
  });

  const video = document.getElementById('campusVideo');
  document.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.speed-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (video) {
        video.playbackRate = Number(btn.dataset.speed) || 1;
      }
    });
  });

  const drawer = document.getElementById('submissionDrawer');
  document.getElementById('openDrawerBtn').addEventListener('click', () => {
    drawer.classList.remove('hidden');
  });
  document.getElementById('closeDrawerBtn').addEventListener('click', () => {
    drawer.classList.add('hidden');
  });
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) drawer.classList.add('hidden');
  });

  document.getElementById('submissionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    const nama = form.nama.value.trim();
    const nim = form.nim.value.trim();
    const topik = form.topik.value;
    const email = form.email.value.trim();
    const pesan = form.pesan.value.trim();

    if (!nama || !nim || !email || !pesan) {
      showToast('Lengkapi seluruh kolom sebelum mengirim.');
      return;
    }

    const entry = {
      nama,
      nim,
      topik,
      email,
      pesan,
      timestamp: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    };

    state.submissions = [entry, ...state.submissions].slice(0, 8);
    saveJSON(STORAGE_SUBMISSIONS, state.submissions);
    renderSubmissions();
    form.reset();
    showToast('Naskah / konsultasi tercatat di antrean redaksi.');
  });

  document.getElementById('clearSubmissionsBtn').addEventListener('click', () => {
    state.submissions = [];
    saveJSON(STORAGE_SUBMISSIONS, []);
    renderSubmissions();
    showToast('Riwayat kiriman lokal dibersihkan.');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeReader();
      drawer.classList.add('hidden');
    }
  });
}

renderNewsroom();
renderSubmissions();
initEvents();
