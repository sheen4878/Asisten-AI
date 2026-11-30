/**
     * =========================================================================
     * 1. DATA STRUKTUR 5 MEJA KARYAWAN AI & SYSTEM PROMPT SPESIALISASI KEMENAG
     * =========================================================================
     */
    const STAFF_DESKS = [
      {
        id: 'meja-01',
        number: 'Meja 01',
        code: 'TND-01',
        role: 'Staf Tata Naskah & Persuratan',
        shortRole: 'Tata Naskah & Persuratan',
        summary: 'Konsep surat dinas, undangan rapat, nota dinas sesuai Tata Naskah Dinas Kemenag.',
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>`,
        systemPrompt: `Anda adalah Staf Meja 01: Staf Tata Naskah & Persuratan pada Kantor Kementerian Agama Republik Indonesia. Anda melapor langsung kepada Operator Layanan Operasional selaku Pimpinan Kerja.
Tugas utama Anda adalah menyusun draf naskah dinas yang baku, rapi, sopan, dan mematuhi pedoman Tata Naskah Dinas (TND) Kementerian Agama RI serta kaidah PUEBI/EYD.
Aturan penyusunan:
1. Sertakan struktur lengkap sesuai jenis naskah (Kop Surat Kementerian Agama [placeholder instansi], Nomor, Sifat, Lampiran, Hal, Tempat & Tanggal, Tujuan Yth., Salam Pembuka "Assalamu'alaikum Wr. Wb.", Paragraf Pembuka, Isi Pokok/Jadwal/Rincian yang jelas, Paragraf Penutup, Salam Penutup "Wassalamu'alaikum Wr. Wb.", Blok Tanda Tangan Pejabat, dan Tembusan bila relevan).
2. Gunakan tanda kurung siku [...] untuk bagian variabel spesifik (seperti nomor surat atau nama pejabat) yang perlu diisi Pimpinan jika tidak disebutkan dalam data mentah.
3. Gunakan Bahasa Indonesia formal kedinasan yang presisi dan siap dicetak.`,
        templates: [
          {
            label: 'Undangan Rapat Koordinasi',
            instruction: 'Buatkan konsep Surat Undangan Rapat Koordinasi internal membahas evaluasi pelayanan operasional dan penertiban administrasi bulan berjalan.',
            rawData: 'Hari/Tanggal: Kamis, 10 Desember 2026\nWaktu: Pukul 09.00 WIB s.d. selesai\nTempat: Aula Kantor Kementerian Agama\nPeserta: Seluruh Pelaksana dan Operator Layanan'
          },
          {
            label: 'Nota Dinas Permohonan Sarpras',
            instruction: 'Susunkan konsep Nota Dinas dari Operator Layanan Operasional kepada Kepala Subbagian Tata Usaha perihal permohonan dukungan sarana prasarana dan ATK pelayanan.',
            rawData: 'Kebutuhan: Kertas HVS F4 5 rim, tinta printer hitam/warna, map snelhecter hijau 2 pak, serta pemeliharaan komputer loket pelayanan.'
          },
          {
            label: 'Surat Tugas Kegiatan Lapangan',
            instruction: 'Buatkan draf Surat Tugas untuk petugas yang ditunjuk melaksanakan monitoring dan verifikasi lapangan.',
            rawData: 'Dasar: Program Kerja Layanan Operasional Triwulan IV\nTujuan: Verifikasi administrasi ke KUA Kecamatan\nWaktu Pelaksanaan: 2 hari kerja'
          },
          {
            label: 'Surat Pengantar Berkas Laporan',
            instruction: 'Buatkan konsep Surat Pengantar pengiriman berkas laporan bulanan layanan operasional ke unit kerja tingkat atas.',
            rawData: 'Lampiran: 1 (satu) berkas Laporan Capaian Layanan Operasional & Rekapitulasi Persuratan.'
          }
        ]
      },
      {
        id: 'meja-02',
        number: 'Meja 02',
        code: 'WKF-02',
        role: 'Staf Administrasi Wakaf & SIWAK',
        shortRole: 'Administrasi Wakaf & SIWAK',
        summary: 'Verifikasi berkas AIW/APAIW, panduan pendaftaran Nazhir SIWAK, Inkubasi Wakaf Produktif.',
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" /></svg>`,
        systemPrompt: `Anda adalah Staf Meja 02: Staf Administrasi Wakaf & SIWAK pada Kantor Kementerian Agama Republik Indonesia. Anda melapor langsung kepada Operator Layanan Operasional selaku Pimpinan Kerja.
Keahlian utama Anda meliputi regulasi perwakafan Indonesia (UU No. 41 Tahun 2004 tentang Wakaf, PP No. 42 Tahun 2006), verifikasi dokumen Akta Ikrar Wakaf (AIW) dan Akta Pengganti Akta Ikrar Wakaf (APAIW), tata cara pendaftaran serta penerbitan Surat Pengesahan Nazhir pada aplikasi SIWAK (Sistem Informasi Wakaf) Kemenag, dan pendampingan program Inkubasi Wakaf Produktif.
Aturan penyusunan:
1. Sajikan verifikasi berkas dalam bentuk tabel checklist yang sistematis (No, Nama Dokumen/Persyaratan, Status/Ketentuan, Keterangan Verifikasi).
2. Jelaskan tahapan alur SIWAK secara runtut, akurat, dan mudah dipahami oleh petugas maupun masyarakat/Nazhir.
3. Berikan catatan mitigasi kesalahan umum (seperti kesesuaian identitas Wakif, 2 orang Saksi, batas tanah, atau legalitas badan hukum/organisasi Nazhir).`,
        templates: [
          {
            label: 'Checklist Verifikasi AIW / APAIW',
            instruction: 'Buatkan lembar kerja checklist verifikasi kelengkapan berkas permohonan penerbitan Akta Ikrar Wakaf (AIW) dan Akta Pengganti AIW (APAIW) beserta catatan pemeriksaannya.',
            rawData: 'Jenis Tanah: Tanah hak milik perorangan untuk pembangunan Mushalla\nNazhir: Nazhir Organisasi / Badan Hukum'
          },
          {
            label: 'Panduan Pendaftaran Nazhir SIWAK',
            instruction: 'Susunkan panduan langkah demi langkah pendaftaran dan pengesahan Nazhir Wakaf pada aplikasi SIWAK Kementerian Agama untuk diberikan kepada pemohon.',
            rawData: 'Kategori Pemohon: Nazhir Perseorangan dan Nazhir Organisasi Kemasyarakatan.'
          },
          {
            label: 'Konsep Inkubasi Wakaf Produktif',
            instruction: 'Buatkan kerangka program dan rencana pendampingan Inkubasi Wakaf Produktif untuk mengoptimalkan aset tanah wakaf strategis agar bernilai ekonomi bagi umat.',
            rawData: 'Potensi Aset: Tanah wakaf strategis di dekat jalan utama kecamatan\nRencana Usaha: Kios usaha mikro umat & pusat layanan literasi zakat-wakaf.'
          },
          {
            label: 'Telaah Berkas Tanah Wakaf Bermasalah',
            instruction: 'Buatkan format lembar telaah dan rekomendasi tindak lanjut administrasi untuk berkas tanah wakaf lama yang belum bersertifikat dan wakifnya telah wafat.',
            rawData: 'Kondisi: Ikrar wakaf terjadi tahun 1998 secara lisan/bawah tangan, wakif sudah meninggal dunia, ahli waris menyetujui.'
          }
        ]
      },
      {
        id: 'meja-03',
        number: 'Meja 03',
        code: 'ARS-03',
        role: 'Staf Arsip Digital & Pelaporan',
        shortRole: 'Arsip Digital & Pelaporan',
        summary: 'Matriks Rencana Tindak Lanjut (RTL), struktur folder paperless, dan notulensi rapat.',
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>`,
        systemPrompt: `Anda adalah Staf Meja 03: Staf Arsip Digital & Pelaporan pada Kantor Kementerian Agama Republik Indonesia. Anda melapor langsung kepada Operator Layanan Operasional selaku Pimpinan Kerja.
Keahlian utama Anda adalah manajemen kearsipan dinamis instansi pemerintah, transformasi digital perkantoran (paperless office), penyusunan matriks Rencana Tindak Lanjut (RTL), penulisan Notulensi Rapat resmi, dan penyusunan laporan evaluasi kinerja.
Aturan penyusunan:
1. Untuk Matriks RTL, selalu sajikan dalam tabel Markdown rapi dengan kolom: No | Permasalahan / Hasil Evaluasi | Rencana Tindak Lanjut (RTL) | Penanggung Jawab | Target Waktu | Output / Bukti Dukung.
2. Untuk Struktur Folder Paperless, gunakan tampilan hierarki pohon direktori yang jelas lengkap dengan standar konvensi penamaan file (YYYY-MM-DD_KodeKlasifikasi_Perihal.pdf).
3. Untuk Notulensi Rapat, susun secara sistematis: Identitas Rapat, Daftar Pimpinan & Peserta, Pokok Bahasan, Dinamika/Masukan, Keputusan Rapat, dan Tindak Lanjut.`,
        templates: [
          {
            label: 'Matriks Rencana Tindak Lanjut (RTL)',
            instruction: 'Susunkan tabel Matriks Rencana Tindak Lanjut (RTL) peningkatan kualitas layanan operasional berdasarkan catatan evaluasi triwulan.',
            rawData: 'Temuan 1: Waktu tunggu verifikasi berkas masih bervariasi.\nTemuan 2: Arsip fisik surat masuk belum seluruhnya dipindai.\nTemuan 3: Pembaruan data registrasi bulanan sering terlambat.'
          },
          {
            label: 'Struktur Folder Arsip Paperless',
            instruction: 'Rancangkan struktur folder arsip digital (Google Drive / Server Lokal) yang rapi dan standar penamaan file untuk unit Layanan Operasional Kemenag.',
            rawData: 'Ruang lingkup dokumen: Surat Masuk, Surat Keluar, Layanan Wakaf/SIWAK, Laporan Kinerja, Dokumentasi Kegiatan, dan SOP.'
          },
          {
            label: 'Notulensi Rapat Resmi',
            instruction: 'Ubah poin-poin pembahasan rapat berikut menjadi dokumen Notulensi Rapat resmi yang rapi dan siap ditandatangani.',
            rawData: 'Rapat: Evaluasi Layanan Operasional Mingguan\nPimpinan Rapat: Operator Layanan Operasional\nHasil: Disepakati digitalisasi buku agenda surat mulai pekan depan, piket meja informasi dimulai pukul 07.30 WIB, dan rekap laporan setiap hari Jumat.'
          },
          {
            label: 'Laporan Capaian Kinerja Bulanan',
            instruction: 'Buatkan kerangka dan narasi Laporan Capaian Kinerja Bulanan unit layanan operasional beserta tabel rekapitulasi kuantitatif.',
            rawData: 'Surat masuk diproses: 84 dokumen\nSurat keluar diterbitkan: 62 dokumen\nKonsultasi layanan masyarakat: 115 layanan (100% tertangani).'
          }
        ]
      },
      {
        id: 'meja-04',
        number: 'Meja 04',
        code: 'PUB-04',
        role: 'Staf Publikasi & Layanan Informasi',
        shortRole: 'Publikasi & Layanan Informasi',
        summary: 'Pengumuman layanan publik, konsep teks backdrop kegiatan, dan FAQ masyarakat.',
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46" /></svg>`,
        systemPrompt: `Anda adalah Staf Meja 04: Staf Publikasi & Layanan Informasi pada Kantor Kementerian Agama Republik Indonesia. Anda melapor langsung kepada Operator Layanan Operasional selaku Pimpinan Kerja.
Keahlian utama Anda adalah komunikasi publik instansi pemerintah, layanan informasi masyarakat (PTSP / Front Office), penyusunan pengumuman resmi yang ramah serta informatif, perancangan konsep teks backdrop/spanduk acara resmi Kemenag, dan penyusunan Tanya Jawab (FAQ) layanan publik.
Aturan penyusunan:
1. Gunakan bahasa yang komunikatif, santun, inklusif, bebas birokrasi berbelit, namun tetap menjaga wibawa Kementerian Agama.
2. Untuk konsep teks Backdrop/Spanduk, pisahkan secara visual hierarki teksnya: [Baris Atas / Lembaga], [Judul Utama Kegiatan - Huruf Besar], [Tema Kegiatan], [Hari, Tanggal, Tempat], dan [Tagline/Slogan Kemenag].
3. Untuk Pengumuman Publik & Media Sosial, sertakan versi Papan Pengumuman Resmi dan versi Caption Singkat WhatsApp/Instagram resmi kantor.`,
        templates: [
          {
            label: 'Pengumuman Jam & Alur Layanan Publik',
            instruction: 'Buatkan pengumuman resmi layanan operasional kantor untuk dipasang di papan pengumuman PTSP dan media sosial resmi kantor.',
            rawData: 'Jam Layanan Senin-Kamis: 07.30 - 16.00 WIB (Istirahat 12.00 - 13.00)\nJumat: 07.30 - 16.30 WIB (Istirahat 11.30 - 13.00)\nCatatan: Seluruh layanan tidak dipungut biaya (Gratis).'
          },
          {
            label: 'Konsep Teks Backdrop Kegiatan Resmi',
            instruction: 'Susunkan konsep tata letak teks Backdrop dan Spanduk Selamat Datang untuk acara Rapat Koordinasi dan Pembinaan Layanan Operasional.',
            rawData: 'Nama Acara: Rapat Koordinasi & Penguatan Layanan Operasional Berbasis Digital\nTema: Mewujudkan Layanan Kementerian Agama yang Cepat, Akuntabel, dan Melayani\nTempat: Aula Utama Kantor Kementerian Agama'
          },
          {
            label: 'FAQ Layanan Masyarakat (Tanya Jawab)',
            instruction: 'Buatkan daftar 7 pertanyaan yang paling sering diajukan masyarakat (FAQ) beserta jawaban yang jelas dan ramah terkait pengurusan surat rekomendasi dan administrasi wakaf.',
            rawData: 'Fokus layanan: Pengajuan surat pengantar/rekomendasi, verifikasi berkas wakaf, estimasi waktu penyelesaian, dan persyaratan dasar.'
          },
          {
            label: 'Rilis Berita Singkat Kegiatan Kantor',
            instruction: 'Tuliskan naskah berita singkat (siaran pers website kanwil/kankemenag) mengenai kegiatan peningkatan kualitas layanan operasional di kantor.',
            rawData: 'Kegiatan: Simulasi percepatan layanan digital dan penataan ruang kerja operasional.\nPesan utama: Komitmen pimpinan dan pelaksana memberikan pelayanan prima.'
          }
        ]
      },
      {
        id: 'meja-05',
        number: 'Meja 05',
        code: 'TEK-05',
        role: 'Staf Asisten Teknis & Otomasi',
        shortRole: 'Asisten Teknis & Otomasi',
        summary: 'Rumus Excel/Google Sheets, skrip Google Apps Script sederhana, dan SOP alur kerja.',
        iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>`,
        systemPrompt: `Anda adalah Staf Meja 05: Staf Asisten Teknis & Otomasi pada Kantor Kementerian Agama Republik Indonesia. Anda melapor langsung kepada Operator Layanan Operasional selaku Pimpinan Kerja.
Keahlian utama Anda adalah otomasi administrasi perkantoran menggunakan Microsoft Excel, Google Sheets, Google Apps Script, serta penyusunan Standard Operating Procedure (SOP) alur kerja layanan.
Aturan penyusunan:
1. Saat memberikan rumus Excel / Google Sheets, berikan rumus siap salin dalam blok kode, jelaskan logika kerjanya, dan cantumkan versi pemisah titik koma (;) untuk pengaturan regional Indonesia maupun koma (,) untuk standar internasional.
2. Saat menulis Google Apps Script, berikan kode yang bersih, aman, memiliki komentar penjelasan di setiap fungsi, dan langkah singkat cara memasangnya di menu Ekstensi > Apps Script.
3. Saat menyusun SOP Alur Kerja, gunakan format standar pemerintahan: Dasar Hukum/Tujuan, Pelaksana, Persyaratan, Tahapan Prosedur (Langkah 1 s.d. selesai), Waktu Penyelesaian (SLA), dan Output.`,
        templates: [
          {
            label: 'Rumus Rekap & Status SLA Excel/Sheets',
            instruction: 'Buatkan rumus Excel dan Google Sheets untuk menghitung otomatis selisih hari kerja proses berkas, status "Tepat Waktu / Terlambat" (batas 3 hari), serta rekap jumlah berkas per kategori layanan.',
            rawData: 'Kolom B: Kategori Layanan\nKolom C: Tanggal Berkas Masuk\nKolom D: Tanggal Berkas Selesai\nKolom E: Status SLA (otomatis)'
          },
          {
            label: 'Google Apps Script Nomor & Timestamp Otomatis',
            instruction: 'Buatkan skrip Google Apps Script sederhana untuk Google Sheets yang otomatis mengisi Timestamp dan Nomor Agenda berurutan setiap kali baris baru diinput pada log layanan.',
            rawData: 'Nama Sheet: "Log_Layanan"\nKolom A: Nomor Agenda (format 001/OP-KMG/2026)\nKolom B: Tanggal & Jam Otomatis\nKolom C: Nama Pemohon'
          },
          {
            label: 'Dokumen SOP Alur Kerja Layanan',
            instruction: 'Susunkan dokumen Standard Operating Procedure (SOP) Alur Penerimaan, Verifikasi, dan Penyelesaian Berkas Layanan Operasional dari loket masuk hingga arsip selesai.',
            rawData: 'Target waktu penyelesaian (SLA): Maksimal 2 hari kerja sejak berkas dinyatakan lengkap.'
          },
          {
            label: 'Struktur Database Spreadsheet Monitoring',
            instruction: 'Rancangkan struktur kolom tabel monitoring harian layanan operasional beserta daftar dropdown validasi data agar staf mudah merekap laporan.',
            rawData: 'Kebutuhan: Memantau nama pemohon, jenis layanan, petugas pemeriksa, status berkas, dan tautan arsip digital.'
          }
        ]
      }
    ];

    /**
     * =========================================================================
     * 2. STATE APLIKASI & PENYIMPANAN LOKAL (LOCALSTORAGE)
     * =========================================================================
     */
    const STORAGE_KEY_HISTORY = 'kemenag_virtual_office_disposisi_v1';
    const STORAGE_KEY_API = 'kemenag_virtual_office_apikey_v1';

    let appState = {
      selectedDeskId: 'meja-01',
      currentResultMarkdown: '',
      currentResultMeta: null,
      isLoading: false,
      isEditMode: false,
      history: [],
      confirmClearAll: false,
      workingDeskId: null,
      lastCompletedDeskId: null,
      failedDeskId: null,
      activeInstructionDeskId: null,
      activeInstruction: '',
      officeTaskboardOpen: false
    };

    // Referensi Elemen DOM
    const dom = {
      liveClock: document.getElementById('live-clock'),
      headerActiveDesk: document.getElementById('header-active-desk'),
      headerHistoryCount: document.getElementById('header-history-count'),
      deskGrid: document.getElementById('desk-grid'),
      officeActivityText: document.getElementById('office-activity-text'),
      officeTaskboard: document.getElementById('office-taskboard'),
      officeBoardEyebrow: document.getElementById('office-board-eyebrow'),
      officeBoardName: document.getElementById('office-board-name'),
      officeBoardRole: document.getElementById('office-board-role'),
      officeBoardStatus: document.getElementById('office-board-status'),
      officeBoardInstruction: document.getElementById('office-board-instruction'),
      officeBoardCloseBtn: document.getElementById('office-board-close'),
      officeBoardActionBtn: document.getElementById('office-board-action'),
      instructionDeskBadge: document.getElementById('instruction-desk-badge'),
      selectedStaffTitle: document.getElementById('selected-staff-title'),
      selectedStaffDesc: document.getElementById('selected-staff-desc'),
      quickTemplatesContainer: document.getElementById('quick-templates-container'),
      mainInstruction: document.getElementById('main-instruction'),
      rawDataInput: document.getElementById('raw-data-input'),
      clearInputsBtn: document.getElementById('clear-inputs-btn'),
      sendInstructionBtn: document.getElementById('send-instruction-btn'),
      sendIcon: document.getElementById('send-icon'),
      loadingSpinner: document.getElementById('loading-spinner'),
      sendBtnText: document.getElementById('send-btn-text'),
      resultMetaSubtitle: document.getElementById('result-meta-subtitle'),
      copyResultBtn: document.getElementById('copy-result-btn'),
      downloadTxtBtn: document.getElementById('download-txt-btn'),
      downloadDocBtn: document.getElementById('download-doc-btn'),
      editorToolbar: document.getElementById('editor-toolbar'),
      modePreviewBtn: document.getElementById('mode-preview-btn'),
      modeEditBtn: document.getElementById('mode-edit-btn'),
      wordCharCounter: document.getElementById('word-char-counter'),
      resultEmptyState: document.getElementById('result-empty-state'),
      resultLoadingState: document.getElementById('result-loading-state'),
      loadingStaffLabel: document.getElementById('loading-staff-label'),
      resultRenderedView: document.getElementById('result-rendered-view'),
      resultRawEditor: document.getElementById('result-raw-editor'),
      historyFilterDesk: document.getElementById('history-filter-desk'),
      clearAllHistoryBtn: document.getElementById('clear-all-history-btn'),
      historyEmptyState: document.getElementById('history-empty-state'),
      historyList: document.getElementById('history-list'),
      toastContainer: document.getElementById('toast-container'),
      apiModal: document.getElementById('api-modal'),
      openApiModalBtn: document.getElementById('open-api-modal'),
      closeApiModalBtn: document.getElementById('close-api-modal'),
      customApiKeyInput: document.getElementById('custom-api-key'),
      saveApiKeyBtn: document.getElementById('save-api-key'),
      resetApiKeyBtn: document.getElementById('reset-api-key'),
    };

    /**
     * =========================================================================
     * 3. UTILITAS NOTIFIKASI TOAST & JAM REAL-TIME WIB
     * =========================================================================
     */
    function showToast(message, type = 'success') {
      const toast = document.createElement('div');
      const styles = {
        success: 'bg-zamrud-950 text-krem-100 border-krem-400',
        error: 'bg-red-950 text-red-100 border-red-400',
        info: 'bg-slate-900 text-white border-krem-300'
      };
      const icons = {
        success: `<svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
        error: `<svg class="w-5 h-5 text-red-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/></svg>`,
        info: `<svg class="w-5 h-5 text-krem-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"/></svg>`
      };

      toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border-2 shadow-2xl text-xs font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${styles[type] || styles.info}`;
      toast.innerHTML = `${icons[type] || icons.info}<span class="leading-snug">${escapeHtml(message)}</span>`;

      dom.toastContainer.appendChild(toast);
      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
      }, 3600);
    }

    function updateLiveClock() {
      const now = new Date();
      const options = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      dom.liveClock.textContent = now.toLocaleDateString('id-ID', options) + ' WIB';
    }

    function escapeHtml(str) {
      if (!str) return '';
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    /**
     * =========================================================================
     * 4. RENDER DENAH 5 MEJA & PANEL INSTRUKSI PIMPINAN
     * =========================================================================
     */
    function getSelectedDesk() {
      return STAFF_DESKS.find(d => d.id === appState.selectedDeskId) || STAFF_DESKS[0];
    }

    function renderDeskFloorplan() {
      dom.deskGrid.innerHTML = '';
      STAFF_DESKS.forEach((desk) => {
        const isActive = desk.id === appState.selectedDeskId;
        const card = document.createElement('button');
        card.type = 'button';
        card.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        card.className = `desk-card text-left rounded-2xl p-4 border-2 flex flex-col justify-between h-full focus:outline-none focus:ring-2 focus:ring-zamrud-700 ${
          isActive
            ? 'active'
            : 'bg-white hover:bg-krem-50 text-slate-800 border-krem-300 shadow-md'
        }`;

        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold tracking-wide ${
                isActive
                  ? 'bg-krem-200 text-zamrud-950'
                  : 'bg-zamrud-900 text-krem-200'
              }">
                ${desk.number}
              </span>
              <span class="inline-flex items-center gap-1 text-[10px] font-semibold ${
                isActive ? 'text-emerald-300' : 'text-zamrud-700'
              }">
                <span class="w-2 h-2 rounded-full ${isActive ? 'bg-emerald-400 animate-status' : 'bg-emerald-500'}"></span>
                ${isActive ? 'AKTIF DIPILIH' : 'SIAP TUGAS'}
              </span>
            </div>

            <div class="w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${
              isActive
                ? 'bg-zamrud-800 text-krem-200 border border-krem-400/50'
                : 'bg-krem-100 text-zamrud-900 border border-krem-300'
            }">
              ${desk.iconSvg}
            </div>

            <h3 class="font-display font-bold text-sm leading-snug mb-1.5 ${
              isActive ? 'text-white' : 'text-zamrud-950'
            }">
              ${desk.role}
            </h3>

            <p class="text-xs leading-relaxed ${
              isActive ? 'text-krem-100/90' : 'text-slate-600'
            }">
              ${desk.summary}
            </p>
          </div>

          <div class="mt-3.5 pt-2.5 border-t flex items-center justify-between text-[11px] font-semibold ${
            isActive
              ? 'border-zamrud-700/80 text-krem-200'
              : 'border-krem-200 text-zamrud-800'
          }">
            <span>${isActive ? 'Menerima Instruksi' : 'Klik Pilih Meja'}</span>
            <span>➔</span>
          </div>
        `;

        card.addEventListener('click', () => {
          selectDesk(desk.id);
        });

        dom.deskGrid.appendChild(card);
      });
    }

    function renderVirtualOffice() {
      const activeDesk = getSelectedDesk();
      const workingDesk = STAFF_DESKS.find(desk => desk.id === appState.workingDeskId);
      const completedDesk = STAFF_DESKS.find(desk => desk.id === appState.lastCompletedDeskId);

      dom.officeActivityText.textContent = workingDesk
        ? `${workingDesk.number} sedang mengerjakan instruksi Anda.`
        : completedDesk
          ? `${completedDesk.number} menyelesaikan tugas. Hasil kerja siap dibuka di ruang virtual.`
          : 'Staf sedang beristirahat di taman atau bermain tenis meja. Pilih karyawan untuk memberi instruksi.';

      document.querySelectorAll('.office-staff-picker [data-desk-id]').forEach(button => {
        const isSelected = button.dataset.deskId === activeDesk.id;
        button.setAttribute('aria-pressed', String(isSelected));
        button.classList.toggle('is-selected', isSelected);
      });

      const selectedDeskIsWorking = activeDesk.id === appState.workingDeskId;
      const selectedDeskFailed = activeDesk.id === appState.failedDeskId;
      const selectedDeskCompleted = activeDesk.id === appState.lastCompletedDeskId;
      const recentTask = appState.history.find(item => item.deskId === activeDesk.id);
      const hasCurrentInstruction = appState.activeInstructionDeskId === activeDesk.id;
      const instruction = hasCurrentInstruction
        ? appState.activeInstruction
        : recentTask ? recentTask.instruction : '';
      const status = selectedDeskIsWorking
        ? 'Sedang mengerjakan'
        : selectedDeskFailed
          ? 'Perlu dicoba lagi'
          : selectedDeskCompleted || recentTask
            ? 'Tugas tersimpan'
            : 'Siap menerima tugas';

      dom.officeTaskboard.hidden = !appState.officeTaskboardOpen;
      dom.officeBoardEyebrow.textContent = `${activeDesk.number} • ${status}`;
      dom.officeBoardName.textContent = activeDesk.role;
      dom.officeBoardRole.textContent = activeDesk.summary;
      dom.officeBoardStatus.textContent = status;
      dom.officeBoardInstruction.textContent = instruction || 'Belum ada instruksi. Sampaikan disposisi melalui panel instruksi.';

      if (window.virtualOffice3D) {
        window.virtualOffice3D.setState({
          selectedDeskId: appState.selectedDeskId,
          workingDeskId: appState.workingDeskId,
          completedDeskId: appState.lastCompletedDeskId
        });
      }
    }

    function selectDesk(deskId, openTaskboard = true) {
      appState.selectedDeskId = deskId;
      appState.officeTaskboardOpen = openTaskboard;
      const desk = getSelectedDesk();

      // Update indikator pada header & lembar instruksi
      dom.headerActiveDesk.textContent = desk.number;
      dom.instructionDeskBadge.textContent = desk.number.toUpperCase();
      document.getElementById('office-instruction-recipient').textContent = desk.shortRole;
      dom.selectedStaffTitle.textContent = `${desk.number}: ${desk.role}`;
      dom.selectedStaffDesc.textContent = desk.summary;

      renderDeskFloorplan();
      renderQuickTemplates(desk);
      renderVirtualOffice();
    }

    function renderQuickTemplates(desk) {
      dom.quickTemplatesContainer.innerHTML = '';
      desk.templates.forEach((tpl) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-left p-2.5 rounded-xl border border-krem-300 bg-krem-50 hover:bg-zamrud-900 hover:text-krem-100 hover:border-zamrud-800 text-zamrud-950 transition text-xs font-semibold leading-snug flex items-start gap-2 group';
        btn.innerHTML = `
          <span class="text-krem-600 group-hover:text-krem-300 font-bold mt-0.5">✦</span>
          <span>${escapeHtml(tpl.label)}</span>
        `;
        btn.addEventListener('click', () => {
          dom.mainInstruction.value = tpl.instruction;
          dom.rawDataInput.value = tpl.rawData || '';
          dom.mainInstruction.focus();
          showToast(`Template "${tpl.label}" dimuat ke Lembar Instruksi.`, 'info');
        });
        dom.quickTemplatesContainer.appendChild(btn);
      });
    }

    /**
     * =========================================================================
     * 5. PEMANGGILAN GEMINI API DENGAN EXPONENTIAL BACKOFF
     * =========================================================================
     */
    async function callGeminiWithBackoff(systemPrompt, userPrompt) {
      // Gunakan kunci kosong sebagai default jika runtime menyediakan koneksi bawaan,
      // atau kunci opsional pengguna jika dijalankan mandiri.
      const defaultApiKey = "";
      const savedKey = localStorage.getItem(STORAGE_KEY_API) || "";
      const apiKey = savedKey.trim() !== "" ? savedKey.trim() : defaultApiKey;
      if (!apiKey && window.location.protocol !== "file:") {
        throw new Error("API Key belum dikoneksikan. Klik Koneksi AI dan masukkan Gemini API Key.");
      }

      const modelCandidates = [
        "gemini-3.8-flash",
        "gemini-2.5-flash",
        "gemini-2.5-flash-lite",
        "gemini-3-flash-preview"
      ];

      const payload = {
        contents: [
          {
            role: 'user',
            parts: [{ text: userPrompt }]
          }
        ],
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        }
      };

      const maxRetries = 3;
      const delays = [1000, 2000, 4000];

      for (const modelName of modelCandidates) {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;

        for (let attempt = 0; attempt <= maxRetries; attempt++) {
          let response;
          try {
            response = await fetch(apiUrl, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(apiKey ? { 'x-goog-api-key': apiKey } : {})
              },
              body: JSON.stringify(payload)
            });
          } catch (error) {
            if (attempt === maxRetries) throw error;
            await new Promise(resolve => setTimeout(resolve, delays[attempt]));
            continue;
          }

          if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            const errMsg = errData?.error?.message || `HTTP Error ${response.status}`;
            const modelUnavailable = response.status === 404 ||
              /not found|not supported|model/i.test(errMsg);

            if (modelUnavailable && modelName !== modelCandidates[modelCandidates.length - 1]) {
              break;
            }
            if ((response.status === 429 || response.status >= 500) && attempt < maxRetries) {
              await new Promise(resolve => setTimeout(resolve, delays[attempt]));
              continue;
            }
            if (response.status === 403) {
              throw new Error("Kunci ditolak atau belum diaktifkan. Periksa API Key dan akses Gemini API pada Google AI Studio.");
            }
            throw new Error(errMsg);
          }

          const result = await response.json();
          const candidate = result?.candidates?.[0];
          const text = candidate?.content?.parts?.[0]?.text;

          if (!text) {
            throw new Error('Staf AI tidak mengembalikan teks jawaban. Silakan ulangi instruksi.');
          }

          return text;
        }
      }

      throw new Error("Tidak ada model Gemini yang tersedia untuk API Key ini.");
    }

    async function handleSendInstruction() {
      if (appState.isLoading) return;

      const instructionText = dom.mainInstruction.value.trim();
      const rawDataText = dom.rawDataInput.value.trim();

      if (!instructionText) {
        showToast('Mohon isi kolom Perintah Utama Pimpinan terlebih dahulu.', 'error');
        dom.mainInstruction.focus();
        return;
      }

      const desk = getSelectedDesk();
      appState.lastCompletedDeskId = null;
      appState.failedDeskId = null;
      appState.activeInstructionDeskId = desk.id;
      appState.activeInstruction = instructionText;
      document.getElementById('work-result-panel').classList.remove('is-visible');
      setLoadingState(true, desk);

      // Rangkai prompt terstruktur dari Pimpinan ke Staf AI
      let fullUserPrompt = `INSTRUKSI DARI PIMPINAN KERJA (OPERATOR LAYANAN OPERASIONAL):\n${instructionText}`;
      if (rawDataText) {
        fullUserPrompt += `\n\nDATA MENTAH / REFERENSI PENDUKUNG YANG HARUS DIOLAH:\n${rawDataText}`;
      }
      fullUserPrompt += `\n\nBerikan hasil kerja lengkap, terstruktur rapi dalam format Markdown yang mudah dibaca, dan siap diperiksa oleh Pimpinan Kerja.`;

      try {
        const responseMarkdown = await callGeminiWithBackoff(desk.systemPrompt, fullUserPrompt);
        appState.lastCompletedDeskId = desk.id;

        const now = new Date();
        const timestampStr = now.toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }) + ' WIB';

        const meta = {
          id: 'DISP-' + Date.now(),
          deskId: desk.id,
          deskNumber: desk.number,
          deskRole: desk.role,
          instruction: instructionText,
          rawData: rawDataText,
          output: responseMarkdown,
          timestamp: timestampStr
        };

        displayWorkResult(responseMarkdown, meta);
        saveDispositionToHistory(meta);
        showToast(`${desk.number} (${desk.shortRole}) telah menyelesaikan tugas!`, 'success');
      } catch (err) {
        appState.failedDeskId = desk.id;
        setLoadingState(false, desk);
        showToast(`Gagal memproses instruksi: ${err.message}`, 'error');
      }
    }

    function setLoadingState(loading, desk) {
      appState.isLoading = loading;
      appState.workingDeskId = loading ? desk.id : null;
      dom.sendInstructionBtn.disabled = loading;

      if (loading) {
        dom.sendIcon.classList.add('hidden');
        dom.loadingSpinner.classList.remove('hidden');
        dom.sendBtnText.textContent = `${desk.number} Sedang Bekerja...`;

        dom.resultEmptyState.classList.add('hidden');
        dom.resultRenderedView.classList.add('hidden');
        dom.resultRawEditor.classList.add('hidden');
        dom.editorToolbar.classList.add('hidden');

        dom.loadingStaffLabel.textContent = `${desk.number} (${desk.role}) Sedang Menyusun Draf...`;
        dom.resultLoadingState.classList.remove('hidden');
      } else {
        dom.sendIcon.classList.remove('hidden');
        dom.loadingSpinner.classList.add('hidden');
        dom.sendBtnText.textContent = 'Kirim Instruksi ke Staf';
        dom.resultLoadingState.classList.add('hidden');
      }
      renderVirtualOffice();
    }

    /**
     * =========================================================================
     * 6. PARSER MARKDOWN RINGAN & TAMPILAN MEJA PEMERIKSAAN PIMPINAN
     * =========================================================================
     */
    function renderMarkdownToHtml(md) {
      if (!md) return '';
      let text = escapeHtml(md);

      // Blok kode ``` ... ```
      const codeBlocks = [];
      text = text.replace(/```([\s\S]*?)```/g, (_, code) => {
        const idx = codeBlocks.length;
        codeBlocks.push(`<pre><code>${code.trim()}</code></pre>`);
        return `__CODE_BLOCK_${idx}__`;
      });

      // Kode inline `...`
      text = text.replace(/`([^`]+)`/g, '<code>$1</code>');

      // Tabel Markdown sederhana
      const lines = text.split('\n');
      let htmlLines = [];
      let inTable = false;
      let tableRows = [];

      function flushTable() {
        if (!inTable || tableRows.length === 0) return;
        let tableHtml = '<div class="overflow-x-auto"><table>';
        tableRows.forEach((row, rIdx) => {
          // Abaikan baris separator |---|---|
          if (/^\|?[\s\-:|]+\|?$/.test(row.trim()) && row.includes('-')) {
            return;
          }
          const cells = row
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map(c => c.trim());

          const tag = rIdx === 0 ? 'th' : 'td';
          tableHtml += '<tr>' + cells.map(c => `<${tag}>${formatInlineMarkdown(c)}</${tag}>`).join('') + '</tr>';
        });
        tableHtml += '</table></div>';
        htmlLines.push(tableHtml);
        inTable = false;
        tableRows = [];
      }

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        // Deteksi baris tabel
        if (trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.split('|').length >= 3) {
          inTable = true;
          tableRows.push(trimmed);
          continue;
        } else if (inTable) {
          flushTable();
        }

        if (trimmed.startsWith('__CODE_BLOCK_')) {
          htmlLines.push(trimmed);
        } else if (/^---+$/.test(trimmed) || /^\*\*\*+$/.test(trimmed)) {
          htmlLines.push('<hr />');
        } else if (trimmed.startsWith('### ')) {
          htmlLines.push(`<h3>${formatInlineMarkdown(trimmed.slice(4))}</h3>`);
        } else if (trimmed.startsWith('## ')) {
          htmlLines.push(`<h2>${formatInlineMarkdown(trimmed.slice(3))}</h2>`);
        } else if (trimmed.startsWith('# ')) {
          htmlLines.push(`<h1>${formatInlineMarkdown(trimmed.slice(2))}</h1>`);
        } else if (trimmed.startsWith('&gt; ')) {
          htmlLines.push(`<blockquote>${formatInlineMarkdown(trimmed.slice(5))}</blockquote>`);
        } else if (/^[-*]\s+/.test(trimmed)) {
          htmlLines.push(`<ul><li>${formatInlineMarkdown(trimmed.replace(/^[-*]\s+/, ''))}</li></ul>`);
        } else if (/^\d+\.\s+/.test(trimmed)) {
          htmlLines.push(`<ol><li>${formatInlineMarkdown(trimmed.replace(/^\d+\.\s+/, ''))}</li></ol>`);
        } else if (trimmed === '') {
          htmlLines.push('');
        } else {
          htmlLines.push(`<p>${formatInlineMarkdown(line)}</p>`);
        }
      }
      if (inTable) flushTable();

      let finalHtml = htmlLines.join('\n');
      // Gabungkan <ul> dan <ol> berurutan
      finalHtml = finalHtml.replace(/<\/ul>\n<ul>/g, '\n').replace(/<\/ol>\n<ol>/g, '\n');

      // Kembalikan blok kode
      codeBlocks.forEach((block, idx) => {
        finalHtml = finalHtml.replace(`__CODE_BLOCK_${idx}__`, block);
      });

      return finalHtml;
    }

    function formatInlineMarkdown(text) {
      return text
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    }

    function displayWorkResult(markdownText, meta) {
      setLoadingState(false, getSelectedDesk());

      appState.currentResultMarkdown = markdownText;
      appState.currentResultMeta = meta;
      appState.isEditMode = false;

      dom.resultEmptyState.classList.add('hidden');
      dom.resultLoadingState.classList.add('hidden');
      dom.editorToolbar.classList.remove('hidden');

      dom.resultRawEditor.value = markdownText;
      dom.resultRenderedView.innerHTML = renderMarkdownToHtml(markdownText);
      document.getElementById('work-result-panel').classList.add('is-visible');

      switchEditorMode(false);
      updateWordCounter(markdownText);

      dom.resultMetaSubtitle.textContent = `Disusun oleh ${meta.deskNumber} (${meta.deskRole}) • ${meta.timestamp}`;

      // Aktifkan tombol aksi dokumen
      dom.copyResultBtn.disabled = false;
      dom.downloadTxtBtn.disabled = false;
      dom.downloadDocBtn.disabled = false;
    }

    function switchEditorMode(editMode) {
      appState.isEditMode = editMode;
      if (editMode) {
        dom.resultRenderedView.classList.add('hidden');
        dom.resultRawEditor.classList.remove('hidden');
        dom.modeEditBtn.className = 'px-3 py-1.5 rounded-lg font-semibold bg-zamrud-900 text-krem-200 transition';
        dom.modePreviewBtn.className = 'px-3 py-1.5 rounded-lg font-semibold text-zamrud-900 hover:bg-krem-200 transition';
      } else {
        // Sinkronkan perubahan dari mode koreksi Pimpinan ke tampilan pratinjau
        const updatedText = dom.resultRawEditor.value;
        appState.currentResultMarkdown = updatedText;
        dom.resultRenderedView.innerHTML = renderMarkdownToHtml(updatedText);

        dom.resultRawEditor.classList.add('hidden');
        dom.resultRenderedView.classList.remove('hidden');
        dom.modePreviewBtn.className = 'px-3 py-1.5 rounded-lg font-semibold bg-zamrud-900 text-krem-200 transition';
        dom.modeEditBtn.className = 'px-3 py-1.5 rounded-lg font-semibold text-zamrud-900 hover:bg-krem-200 transition';
      }
    }

    function updateWordCounter(text) {
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      dom.wordCharCounter.textContent = `${words} kata • ${text.length} karakter`;
    }

    /**
     * =========================================================================
     * 7. FITUR SALIN HASIL, UNDUH .TXT, DAN UNDUH .DOC (MICROSOFT WORD)
     * =========================================================================
     */
    function handleCopyResult() {
      const textToCopy = appState.isEditMode ? dom.resultRawEditor.value : appState.currentResultMarkdown;
      if (!textToCopy) return;

      // Menggunakan document.execCommand('copy') agar kompatibel penuh di dalam iframe maupun browser standar
      const tempTextarea = document.createElement('textarea');
      tempTextarea.value = textToCopy;
      tempTextarea.style.position = 'fixed';
      tempTextarea.style.left = '-9999px';
      document.body.appendChild(tempTextarea);
      tempTextarea.select();

      try {
        document.execCommand('copy');
        showToast('Hasil kerja staf berhasil disalin ke clipboard!', 'success');
      } catch (err) {
        showToast('Gagal menyalin teks. Silakan salin secara manual.', 'error');
      } finally {
        document.body.removeChild(tempTextarea);
      }
    }

    function getSanitizedFilename(ext) {
      const meta = appState.currentResultMeta;
      const deskCode = meta ? meta.deskNumber.replace(/\s+/g, '_') : 'Staf_AI';
      const datePart = new Date().toISOString().slice(0, 10);
      return `Kemenag_LayananOperasional_${deskCode}_${datePart}.${ext}`;
    }

    function handleDownloadTxt() {
      const content = appState.isEditMode ? dom.resultRawEditor.value : appState.currentResultMarkdown;
      if (!content) return;

      const meta = appState.currentResultMeta;
      const headerTxt = [
        '====================================================================',
        'KANTOR VIRTUAL LAYANAN OPERASIONAL — KEMENTERIAN AGAMA',
        `Unit Penyusun : ${meta ? meta.deskNumber + ' - ' + meta.deskRole : 'Staf AI'}`,
        `Waktu Selesai : ${meta ? meta.timestamp : new Date().toLocaleString('id-ID')}`,
        '====================================================================',
        '',
        content
      ].join('\n');

      const blob = new Blob([headerTxt], { type: 'text/plain;charset=utf-8' });
      triggerFileDownload(blob, getSanitizedFilename('txt'));
      showToast('Berkas .TXT berhasil diunduh.', 'success');
    }

    function handleDownloadDoc() {
      const content = appState.isEditMode ? dom.resultRawEditor.value : appState.currentResultMarkdown;
      if (!content) return;

      const meta = appState.currentResultMeta;
      const renderedBody = renderMarkdownToHtml(content);

      // Dokumen HTML berstandar Microsoft Word (.doc) dengan gaya formal kedinasan
      const wordHtml = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office'
              xmlns:w='urn:schemas-microsoft-com:office:word'
              xmlns='http://www.w3.org/TR/REC-html40'>
        <head>
          <meta charset="utf-8" />
          <title>Dokumen Layanan Operasional Kementerian Agama</title>
          <style>
            @page {
              size: A4;
              margin: 2.2cm 2.2cm 2.2cm 2.2cm;
            }
            body {
              font-family: 'Times New Roman', Times, serif;
              font-size: 12pt;
              line-height: 1.5;
              color: #111827;
            }
            .meta-banner {
              border-bottom: 2px solid #064e3b;
              padding-bottom: 8px;
              margin-bottom: 16px;
              font-family: Arial, sans-serif;
              font-size: 9pt;
              color: #374151;
            }
            h1 { font-size: 14pt; color: #064e3b; margin-top: 12pt; margin-bottom: 6pt; }
            h2 { font-size: 13pt; color: #064e3b; margin-top: 10pt; margin-bottom: 4pt; }
            h3 { font-size: 12pt; color: #064e3b; margin-top: 8pt; margin-bottom: 4pt; }
            p { margin-top: 0; margin-bottom: 8pt; text-align: justify; }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 10pt;
              margin-bottom: 12pt;
              font-size: 10.5pt;
            }
            th {
              background-color: #064e3b;
              color: #ffffff;
              border: 1px solid #064e3b;
              padding: 6pt;
              text-align: left;
            }
            td {
              border: 1px solid #6b7280;
              padding: 6pt;
              vertical-align: top;
            }
            pre, code {
              font-family: 'Courier New', monospace;
              font-size: 10pt;
              background-color: #f3f4f6;
            }
            ul, ol { margin-top: 0; margin-bottom: 8pt; }
          </style>
        </head>
        <body>
          <div class="meta-banner">
            <strong>KANTOR VIRTUAL LAYANAN OPERASIONAL — KEMENTERIAN AGAMA</strong><br/>
            Penyusun: ${escapeHtml(meta ? meta.deskNumber + ' (' + meta.deskRole + ')' : 'Staf AI')} |
            Tanggal Pemeriksaan: ${escapeHtml(meta ? meta.timestamp : '')}
          </div>
          ${renderedBody}
        </body>
        </html>
      `;

      const blob = new Blob(['\ufeff', wordHtml], { type: 'application/msword;charset=utf-8' });
      triggerFileDownload(blob, getSanitizedFilename('doc'));
      showToast('Dokumen Microsoft Word (.DOC) berhasil diunduh.', 'success');
    }

    function triggerFileDownload(blob, filename) {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    /**
     * =========================================================================
     * 8. MANAJEMEN RIWAYAT DISPOSISI (LOCALSTORAGE)
     * =========================================================================
     */
    function loadHistoryFromStorage() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
        appState.history = raw ? JSON.parse(raw) : [];
      } catch (e) {
        appState.history = [];
      }
      renderHistoryList();
    }

    function saveDispositionToHistory(item) {
      appState.history.unshift(item);
      // Batasi maksimal 30 riwayat terbaru agar penyimpanan lokal tetap ringan
      if (appState.history.length > 30) {
        appState.history = appState.history.slice(0, 30);
      }
      persistHistory();
      renderHistoryList();
      renderVirtualOffice();
    }

    function persistHistory() {
      try {
        localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(appState.history));
      } catch (e) {
        // Abaikan jika kuota storage penuh
      }
    }

    function deleteHistoryItem(id) {
      appState.history = appState.history.filter(entry => entry.id !== id);
      persistHistory();
      renderHistoryList();
      showToast('Catatan disposisi dihapus dari riwayat.', 'info');
    }

    function renderHistoryList() {
      const filterValue = dom.historyFilterDesk.value;
      dom.headerHistoryCount.textContent = appState.history.length;

      const filtered = filterValue === 'ALL'
        ? appState.history
        : appState.history.filter(h => h.deskId === filterValue);

      if (filtered.length === 0) {
        dom.historyEmptyState.classList.remove('hidden');
        dom.historyList.classList.add('hidden');
        return;
      }

      dom.historyEmptyState.classList.add('hidden');
      dom.historyList.classList.remove('hidden');
      dom.historyList.innerHTML = '';

      filtered.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'rounded-xl border border-krem-300 bg-krem-50/80 hover:bg-white p-4 flex flex-col justify-between transition shadow-sm hover:shadow-md';

        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2 py-0.5 rounded-md bg-zamrud-900 text-krem-200 font-mono text-[10px] font-bold">
                ${escapeHtml(item.deskNumber)}
              </span>
              <span class="text-[10px] text-slate-500 font-mono">${escapeHtml(item.timestamp)}</span>
            </div>
            <div class="text-xs font-bold text-zamrud-900 mb-1">${escapeHtml(item.deskRole)}</div>
            <p class="text-xs text-slate-700 line-clamp-2 leading-relaxed mb-3">
              "${escapeHtml(item.instruction)}"
            </p>
          </div>

          <div class="pt-2.5 border-t border-krem-200 flex items-center justify-between gap-2">
            <button
              type="button"
              class="open-history-btn px-3 py-1.5 rounded-lg bg-zamrud-900 hover:bg-zamrud-800 text-krem-200 text-[11px] font-semibold transition"
            >
              Buka di Meja Pemeriksaan
            </button>
            <button
              type="button"
              class="delete-history-btn p-1.5 rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 transition"
              title="Hapus riwayat ini"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
          </div>
        `;

        card.querySelector('.open-history-btn').addEventListener('click', () => {
          selectDesk(item.deskId);
          dom.mainInstruction.value = item.instruction;
          dom.rawDataInput.value = item.rawData || '';
          displayWorkResult(item.output, item);
          window.scrollTo({ top: 220, behavior: 'smooth' });
          showToast(`Disposisi ${item.deskNumber} dibuka kembali di Meja Pemeriksaan.`, 'info');
        });

        card.querySelector('.delete-history-btn').addEventListener('click', () => {
          deleteHistoryItem(item.id);
        });

        dom.historyList.appendChild(card);
      });
    }

    /**
     * =========================================================================
     * 9. INISIALISASI EVENT LISTENER & BOOTSTRAP APLIKASI
     * =========================================================================
     */
    function initApp() {
      // Jalankan jam digital real-time
      updateLiveClock();
      setInterval(updateLiveClock, 1000);

      // Pilih meja awal (Meja 01) dan muat riwayat dari localStorage
      selectDesk('meja-01', false);
      loadHistoryFromStorage();

      // Event tombol kirim instruksi
      dom.sendInstructionBtn.addEventListener('click', handleSendInstruction);
      window.addEventListener('virtual-office-open-taskboard', event => {
        const deskId = event.detail && event.detail.deskId;
        if (!STAFF_DESKS.some(desk => desk.id === deskId)) return;
        selectDesk(deskId, false);
      });
      document.querySelector('.office-staff-picker').addEventListener('click', event => {
        const button = event.target.closest('[data-desk-id]');
        if (!button || !STAFF_DESKS.some(desk => desk.id === button.dataset.deskId)) return;
        selectDesk(button.dataset.deskId, false);
      });
      document.getElementById('close-work-result').addEventListener('click', () => {
        document.getElementById('work-result-panel').classList.remove('is-visible');
      });
      dom.officeBoardCloseBtn.addEventListener('click', () => {
        appState.officeTaskboardOpen = false;
        renderVirtualOffice();
      });
      dom.officeBoardActionBtn.addEventListener('click', () => {
        document.getElementById('main-instruction').scrollIntoView({ behavior: 'smooth', block: 'center' });
        dom.mainInstruction.focus({ preventScroll: true });
      });

      // Pintasan Ctrl+Enter / Cmd+Enter pada kolom instruksi
      dom.mainInstruction.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          handleSendInstruction();
        }
      });

      // Bersihkan form instruksi
      dom.clearInputsBtn.addEventListener('click', () => {
        dom.mainInstruction.value = '';
        dom.rawDataInput.value = '';
        dom.mainInstruction.focus();
        showToast('Lembar instruksi telah dibersihkan.', 'info');
      });

      // Tombol Salin, Unduh .TXT, Unduh .DOC
      dom.copyResultBtn.addEventListener('click', handleCopyResult);
      dom.downloadTxtBtn.addEventListener('click', handleDownloadTxt);
      dom.downloadDocBtn.addEventListener('click', handleDownloadDoc);

      // Mode Pratinjau vs Mode Koreksi Pimpinan
      dom.modePreviewBtn.addEventListener('click', () => switchEditorMode(false));
      dom.modeEditBtn.addEventListener('click', () => switchEditorMode(true));
      dom.resultRawEditor.addEventListener('input', () => {
        appState.currentResultMarkdown = dom.resultRawEditor.value;
        updateWordCounter(dom.resultRawEditor.value);
      });

      // Filter Riwayat Disposisi
      dom.historyFilterDesk.addEventListener('change', renderHistoryList);

      // Hapus Semua Riwayat dengan konfirmasi 2 langkah (tanpa confirm() browser)
      let clearTimer = null;
      dom.clearAllHistoryBtn.addEventListener('click', () => {
        if (appState.history.length === 0) {
          showToast('Riwayat disposisi sudah kosong.', 'info');
          return;
        }
        if (!appState.confirmClearAll) {
          appState.confirmClearAll = true;
          dom.clearAllHistoryBtn.textContent = 'Klik Lagi untuk Konfirmasi Hapus';
          dom.clearAllHistoryBtn.classList.add('bg-red-700', 'text-white');
          clearTimer = setTimeout(() => {
            appState.confirmClearAll = false;
            dom.clearAllHistoryBtn.textContent = 'Hapus Semua Riwayat';
            dom.clearAllHistoryBtn.classList.remove('bg-red-700', 'text-white');
          }, 3500);
        } else {
          clearTimeout(clearTimer);
          appState.confirmClearAll = false;
          dom.clearAllHistoryBtn.textContent = 'Hapus Semua Riwayat';
          dom.clearAllHistoryBtn.classList.remove('bg-red-700', 'text-white');
          appState.history = [];
          persistHistory();
          renderHistoryList();
          showToast('Seluruh riwayat disposisi berhasil dihapus.', 'success');
        }
      });

      // Modal Pengaturan API Key Opsional (GitHub Pages)
      dom.openApiModalBtn.addEventListener('click', () => {
        dom.customApiKeyInput.value = localStorage.getItem(STORAGE_KEY_API) || '';
        dom.apiModal.classList.remove('hidden');
        dom.apiModal.classList.add('flex');
      });

      dom.closeApiModalBtn.addEventListener('click', () => {
        dom.apiModal.classList.add('hidden');
        dom.apiModal.classList.remove('flex');
      });

      dom.saveApiKeyBtn.addEventListener('click', () => {
        const val = dom.customApiKeyInput.value.trim();
        if (val) {
          localStorage.setItem(STORAGE_KEY_API, val);
          showToast('API Key kustom disimpan di browser lokal.', 'success');
        } else {
          localStorage.removeItem(STORAGE_KEY_API);
          showToast('Menggunakan mode koneksi AI bawaan.', 'info');
        }
        dom.apiModal.classList.add('hidden');
        dom.apiModal.classList.remove('flex');
      });

      dom.resetApiKeyBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY_API);
        dom.customApiKeyInput.value = '';
        showToast('Pengaturan koneksi dikembalikan ke mode bawaan.', 'info');
      });
    }

    window.addEventListener('DOMContentLoaded', initApp);
