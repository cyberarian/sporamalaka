[English](./README.md) | **Bahasa Indonesia**

<p align="center">
  <img src="./docs/spora-malaka-logo.png" alt="SPORA MALAKA — Konstelasi Arsip 3D & Peta Pengasingan Tan Malaka 1897–1963" width="160" />
</p>

# SPORA MALAKA — Konstelasi Arsip 3D & Peta Pengasingan

*(Arsip Kurasi Bawaan: **Tan Malaka — Sutan Ibrahim bergelar Datuk Tan Malaka, 1897–1963**)*

Arsip spasial 3D interaktif, platform kartografi sejarah luring, dan mesin kurasi berbasis `node:sqlite` yang didedikasikan untuk **Tan Malaka** (1897–1949; ditetapkan sebagai Pahlawan Nasional secara anumerta pada 1963). Secara bawaan, aplikasi ini memuat **SPORA MALAKA**—pemetaan **106 pelat arsip terverifikasi berlisensi Domain Publik, CC0, CC BY, dan CC BY-SA** (58 pindaian primer Tan Malaka dan materi kontekstual + 48 karya tokoh sezaman dalam revolusi) ke dalam **8 klaster tematik** dan **Peta Perjalanan & Pengasingan** dengan **21 titik kronologis**, melintasi Suliki, Haarlem, Deli, Semarang, Berlin, Moskow, Kanton, Manila, Singapura, Bangkok, Amoy, Shanghai, Hong Kong, Penang, Rawajati, Bayah, Solo, Madiun, dan Selopanggung.

Digagas dan dikurasi oleh **Adnuri Mohamidi** ([adnuri.mohamidi@gmail.com](mailto:adnuri.mohamidi@gmail.com)), serta dibangun dengan bantuan **Google AI Studio**.

---

## Tangkapan Layar

| Area Tampilan Spasial 3D (Mode `Bola`) | Mozaik Foto Mengambang (Mode `Partikel`) |
| :---: | :---: |
| ![Area tampilan spasial 3D SPORA MALAKA dalam mode Bola yang menampilkan 8 klaster saling terhubung, 106 karya, ikon utilitas di kanan atas, dan dok kontrol bawah yang ditata ulang](./docs/screenshots/spora-malaka-desktop-viewport.jpg) | ![Area tampilan spasial 3D SPORA MALAKA dalam mode Partikel yang menampilkan kartu mozaik foto arsip mengambang, tautan filamen, dan kontrol navigasi yang ditata ulang](./docs/screenshots/spora-malaka-particles-mode.jpg) |

| Peta Perjalanan & Pengasingan Luring (21 Titik) | Indeks Katalog Dwibahasa (106 Karya) |
| :---: | :---: |
| ![Peta Perjalanan & Pengasingan luring Natural Earth SPORA MALAKA yang menelusuri rute Tan Malaka pada 1897–1963 melintasi Eurasia dan Asia, dengan titik 13 Shanghai terpilih](./docs/screenshots/spora-malaka-journey-map.jpg) | ![Dialog Indeks Katalog SPORA MALAKA yang menampilkan karya arsip 1897–1963 yang dapat ditelusuri dan filter era proporsional](./docs/screenshots/spora-malaka-archive-index.jpg) |

| Graf Pengetahuan Interaktif | Tentang & Kolofon Arsip |
| :---: | :---: |
| ![Graf Pengetahuan SPORA MALAKA menampilkan 290 simpul yang saling terhubung dan 442 relasi antarklaster seri, pelat arsip, alias, kota, dan tanggal](./docs/screenshots/spora-malaka-knowledge-graph.jpg) | ![Dialog Tentang SPORA MALAKA menampilkan lambang geometris, 8 klaster, 106 karya katalog, dan ikhtisar arsip 1897–1963](./docs/screenshots/spora-malaka-about-modal.jpg) |

---

## Fitur Utama

- **Kerangka 8 Klaster & Mode Arsip Kosong:**
  - Ubah **Nama Merek Arsip**, **Subjudul** dwibahasa EN/ID, **Nama Kurator**, **Atribusi Footer**, **Naskah Halaman Tentang**, **Rentang Tahun (`1000–2100`)**, **Tahun Fokus Awal**, dan **Tonggak Sejarah Linimasa** langsung melalui ruang kerja Admin.
  - Beralih kapan saja ke **kerangka kosong bersih berisi 8 klaster** (`Start Blank Archive`, dengan perlindungan **Export JSON Backup** di tempat), mengekspor atau mengimpor koleksi JSON, mengunduh atau mengimpor bundel dossier Markdown **Open Knowledge Format (OKF v0.3)** lengkap dengan aset, atau memulihkan **SPORA MALAKA**.
- **Peta Perjalanan & Pengasingan Luring (`Peta`):**
  - Dibangun dengan `d3-geo` (`geoNaturalEarth1`), `topojson-client`, dan `world-atlas/countries-110m.json` — berjalan **100% luring** tanpa kunci API.
  - Telusuri 21 titik kronologis (1897–1963) dengan rute lingkaran-besar beranimasi, preset wilayah (`World Exile`, `East & SE Asia`, `Sumatra & Java`), filter fase, kontrol geser dan zum, alias yang digunakan, pelat arsip tertaut, serta tombol untuk langsung menuju klaster 3D terkait.
- **Viewport Spasial 3D Berbasis Data Langsung (Three.js / WebGL):**
  - Simpul klaster berisi banyak bagian yang dibungkus **atlas tekstur dinamis 18×18** (`createArtworkAtlas`), dibangun langsung dari karya di SQLite dengan menggabungkan gambar unggahan, URL karya eksternal `https://`, dan 106 pindaian arsip Domain Publik/CC unik yang disertakan; slot kosong diberi tanda registrasi arsip.
  - **Dua Gaya Visualisasi (`Bola` | `Partikel`):** Beralih dengan mulus melalui dok kontrol bawah antara bola spesimen padat dan hamparan **kartu mozaik foto mengambang yang tajam**, dengan aliran partikel yang bergerak di sepanjang filamen serta kepadatan kawanan yang menyesuaikan tahun; keduanya menggunakan adegan WebGL yang sama tanpa terputus.
  - Pembaruan topologi langsung otomatis menambah, menghapus, atau menskalakan ulang bola klaster 3D dan memperbarui tekstur tanpa memuat ulang halaman.
  - Anotasi spasial 3D waktu nyata yang membandingkan klasifikasi kuratorial (`archive:`) dengan pelabelan visual otomatis (`machine:`).
  - Rendering adaptif perangkat keras dengan deteksi WebGL perangkat lunak, refleksi `RoomEnvironment` studio, dan gerak kamera halus (*exponential damping*).
- **Tiga Tata Letak Taksonomi yang Dapat Berubah Bentuk:**
  - **Arsip (*Archive*):** Menyusun seri karya berdasarkan silsilah kuratorial dan provenansi.
  - **Mesin (*Machine*):** Memosisikan ulang seri berdasarkan kemiripan embedding visual untuk membandingkan kurasi manusia dengan penandaan visi komputer.
  - **Linimasa (*Timeline*):** Menata seri secara kronologis sepanjang rentang tahun yang Anda tentukan.
- **Antarmuka Dwibahasa EN / ID, Dossier, Pustaka Buku, Kalender & Graf Pengetahuan:**
  - Tombol alih bahasa instan pada tajuk untuk berpindah antara **Bahasa Inggris (`EN`)** dan **Bahasa Indonesia (`ID`)**.
  - Bilah ikon utilitas kanan atas memuat **Dossier** (narasi panjang dwibahasa tentang tahun-tahun yang belum terdokumentasi, dilengkapi sitasi sumber primer dan indikator kekuatan bukti), **Buku** (pustaka sampul edisi dalam dan luar negeri yang dapat difilter, dengan fitur salin ISBN dan navigasi ke klaster), **Indeks Arsip**, **Kalender**, **Graf**, **Tentang**, dan **Admin**.
  - Bilah kontrol bawah (*dock*) ringkas yang berfokus pada tata letak **Arsip / Mesin / Linimasa**, mode tampilan **Bola / Partikel**, serta tombol **Peta** luring (penggeser linimasa dihapus agar navigasi lebih bersih).
  - **Kalender Publikasi (`Kalender`):** Matriks interaktif Tahun × 12 Bulan yang mendukung metadata publikasi `tahun` dan `bulan` bersifat opsional—menjelajahi karya berdasarkan `Bulan + Tahun`, `Tahun saja`, `Bulan saja` (tanpa tahun), maupun karya `Tanpa tanggal`.
  - **Graf Pengetahuan (`Graph`):** Graf interaktif yang dapat digeser dan diperbesar/diperkecil, menghubungkan **Klaster Seri**, **Karya Seni**, **Seniman / Kolektif**, **Kota Asal**, dan **Periode Terbit**. Graf ini menyediakan sakelar lapisan, navigasi dari hasil pencarian, sorotan lingkungan satu langkah, dan tautan langsung ke `PlateLightbox`, klaster 3D, atau Kalender.
- **Unggah Gambar Langsung, URL Eksternal & Kartu Referensi Katalog:**
  - Unggah gambar karya atau sampul buku berformat **AVIF, WebP, PNG, JPEG, atau GIF** (maks. 5 MB, diverifikasi melalui tanda tangan biner berkas) langsung melalui Admin (`data/uploads/`, disajikan di `/uploads/*` dengan cache immutable), pilih atau hapus berkas yang sudah diunggah, atau tempel URL gambar `https://`. Entri katalog tanpa gambar menampilkan kartu referensi tipografis tanpa grafis maket sintetis.
- **Backend `node:sqlite` Bawaan & CRUD Admin Lengkap:**
  - Menggunakan `node:sqlite` bawaan Node.js (`data/spora98.sqlite`) untuk menyimpan tabel `archive_settings`, `clusters`, `plates`, `books`, `admin_credentials`, dan `admin_sessions`.
  - Ruang kerja **Admin** terautentikasi berisi empat tab: **Karya Seni** (tambah/sunting/hapus dengan pemilih Kalender Bulan/Tahun interaktif + pratinjau token **EDTF ISO 8601-2** pada kolom `Tahun (opsional)` & `Bulan (opsional)`, pemilih preset **URI Hak Cipta / Lisensi** standar (`PDM-1.0`, `CC0-1.0`, `CC-BY-4.0`, RightsStatements.org), **URL / Tautan Web Aset Asal** opsional, kolom inskripsi opsional, dan pratinjau unggahan langsung), **Buku** (tambah/sunting/hapus edisi buku lokal & asing beserta unggahan atau preset sampul), **Seri** (buat/sunting/hapus klaster 3D, skala bola, jumlah karya, tahun puncak, dan tautan filamen), serta **Pengaturan & Koleksi** (identitas, tonggak linimasa beserta konteks dwibahasa, ekspor/impor JSON & OKF v0.3, ekspor **Dublin Core + Schema.org JSON-LD / RDF-XML**, arsip kosong, pulihkan pameran).
- **Standar Metadata Arsip (EDTF, URI Hak Cipta, Dublin Core & Schema.org JSON-LD):**
  - Setiap karya menyimpan `rightsUri` eksplisit yang terbaca mesin (`dcterms:rights`), menurunkan format tanggal **EDTF (`ISO 8601-2`)** kanonik dari kolom opsional `year`/`month`/`dated` (mis. `1945-08`, `1946~`, `XXXX-05`, `XXXX`), dan menyediakan endpoint **Schema.org `VisualArtwork` + `dcterms:*`** JSON-LD per karya serta ekspor koleksi **JSON-LD** dan **OAI-DC RDF/XML**.

---

## Kredit Aset Gambar Arsip & Tautan Sumber Terverifikasi

Seluruh **319 pindaian arsip unik** di antara **320 pelat pembuka** dalam `src/assets/images/` menggunakan lisensi terbuka yang telah diverifikasi (**CC0 1.0**, **Public Domain Mark 1.0**, atau **CC BY 4.0**) dan masing-masing dilengkapi tautan kanonik langsung ke institusi penyimpannya.

Karena daftar lengkap mencakup 320 entri, seluruh catatan provenansi, ringkasan repositori, dan tautan sumber resmi dipisahkan ke dalam **[`ARCHIVAL_CREDITS.md`](./ARCHIVAL_CREDITS.md)**.

| Institusi Pemilik / Repositori | Jumlah Pelat | Lisensi |
| :--- | ---: | :--- |
| [Nationaal Archief](./ARCHIVAL_CREDITS.md#nationaal-archief-74) | 74 (+ `NA-935-3394`) | CC0 1.0 |
| [Perpustakaan Universitas Leiden](./ARCHIVAL_CREDITS.md#leiden-university-libraries-91) | 91 | PDM 1.0 / CC BY 4.0 |
| [Rijksmuseum Amsterdam](./ARCHIVAL_CREDITS.md#rijksmuseum-amsterdam-63) | 63 | PDM 1.0 |
| [Imperial War Museum](./ARCHIVAL_CREDITS.md#imperial-war-museum-37--3-in-wikimedia-1945--40) | 37 (+ 3 di Wikimedia 1945) | PDM 1.0 |
| [Arsip Kota & Akademik Belanda (PICRYL / Commons)](./ARCHIVAL_CREDITS.md#streekarchief-midden-holland-stadsarchief-deventer--dnpp-groningen-8) | 8 | PDM 1.0 |
| [Perpustakaan Nasional RI & Wikimedia Commons](./ARCHIVAL_CREDITS.md#perpustakaan-nasional-ri--wikimedia-commons-2) | 2 | PDM 1.0 |
| [Wikimedia Commons — "1945 Indonesia"](./ARCHIVAL_CREDITS.md#wikimedia-commons--1945-indonesia-30) | 30 | PDM 1.0 / CC0 / CC BY-SA 3.0 |
| [Delpher (KB) & Pers Historis Pendamping 1945–1950](./ARCHIVAL_CREDITS.md#delpher-koninklijke-bibliotheek--companion-19451950-historical-press-15) | 15 | PDM 1.0 / CC BY 4.0 |
| **Total Katalog Pembuka** | **320** (319 pindaian unik) | Lisensi terbuka |

→ **Lihat daftar lengkap kredit per pelat & tautan kanonik:** [`ARCHIVAL_CREDITS.md`](./ARCHIVAL_CREDITS.md)

---

## Tumpukan Teknologi

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Three.js, Lucide Icons
- **Backend:** Express 4, `node:sqlite` bawaan Node.js 22+ (`DatabaseSync`), `tsx`
- **Media:** Berkas gambar unggahan `AVIF` / `WebP` / `PNG` / `JPEG` / `GIF` (`/uploads/*`), 319 pindaian arsip unik yang disertakan (`WebP` / `AVIF` / `JPEG` / `PNG`), atlas tekstur WebGL HTML5 Canvas dinamis 18×18, serta kartu referensi katalog
- **Tipografi:** Barlow Condensed (judul/display), Plus Jakarta Sans (teks isi/UI), IBM Plex Mono (metadata katalog & angka tabular)

---

## Memulai

### Prasyarat

- **Node.js 22.13+** (diperlukan untuk modul bawaan `node:sqlite` dan eksekusi TypeScript asli)
- **npm**

### Instalasi & Pengembangan

```bash
# Pasang seluruh dependensi
npm install

# Jalankan server pengembangan full-stack Express + Vite di port 3000
npm run dev
```

Buka `http://localhost:3000` di peramban Anda. Pada peluncuran pertama, server secara otomatis membuat dan mengisi basis data `data/spora98.sqlite` dengan koleksi **SPORA 45 (1945–1950)**.

### Skrip Perintah

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan `tsx server.ts` (Express API + Vite dev middleware di port 3000) |
| `npm run build` | Membangun bundel produksi frontend ke dalam direktori `dist/` |
| `npm start` | Menjalankan `node server.ts` yang melayani API, `/uploads`, dan aset statis produksi |
| `npm run lint` | Menjalankan pemeriksaan tipe TypeScript ketat (`tsc --noEmit`) |
| `npm run clean` | Menghapus direktori `dist/` |

---

## Variabel Lingkungan

Salin `.env.example` ke `.env` jika Anda menjalankan aplikasi secara lokal dengan pengaturan khusus:

| Variabel | Wajib | Deskripsi |
| :--- | :--- | :--- |
| `PORT` | Tidak | Port server (bawaan `3000`) |
| `NODE_ENV` | Tidak | Atur ke `production` untuk menyajikan aset statis hasil build dari `dist/` |
| `ADMIN_USERNAME` | Tidak | Nama pengguna admin di sisi server (bawaan `admin` jika `ADMIN_PASSWORD` ditetapkan) |
| `ADMIN_PASSWORD` | Tidak | Kata sandi admin di sisi server; selalu mengesampingkan kredensial yang diklaim pertama kali dan disimpan di basis data |

### Pengaturan Kredensial Admin

1. **Klaim Pertama Kali (bawaan jika `ADMIN_PASSWORD` tidak ditetapkan):** Buka **Admin** di dok kontrol bawah untuk membuat nama pengguna dan kata sandi administrator satu kali. Kredensial diberi salt dan di-hash menggunakan `crypto.scryptSync`, lalu disimpan secara atomik di SQLite (`admin_credentials`); setelah diklaim, endpoint penyiapan dikunci.
2. **Rahasia Lingkungan (disarankan untuk produksi):** Tetapkan `ADMIN_USERNAME` dan `ADMIN_PASSWORD` di lingkungan server atau panel Secrets. Kredensial lingkungan selalu didahulukan daripada catatan klaim di basis data.

### Mengkurasi Koleksi Karya Seni Anda Sendiri

1. Masuk melalui **Admin** di dok kontrol bawah.
2. Buka tab **Pengaturan & Koleksi** untuk memulai arsip kosong dengan judul koleksi pilihan Anda, mengekspor atau mengimpor JSON, mengekspor atau mengimpor OKF v0.3 (arsip `.zip` yang sesuai spesifikasi, dengan `status: stable`, rekaman kepercayaan `generated`/`verified`, metadata `x-spora-*`, serta berkas gambar yang disertakan di `assets/`), atau mempertahankan dan menyesuaikan pameran pembuka Kemerdekaan 1945.
3. Di tab **Seri**, buat klaster tematik (`+ New Series`), atur skala bola 3D (`1.0–2.4`), jumlah karya dalam katalog, dan filamen penghubung antarseri.
4. Di tab **Karya Seni**, unggah berkas gambar lokal (`AVIF`, `WebP`, `PNG`, `JPEG`, `GIF`) atau masukkan URL karya `https://`, tetapkan setiap karya ke seri, lalu lihat perubahannya langsung di adegan 3D WebGL.

---

## Referensi API

### Rute Arsip Publik

| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Status kesehatan layanan dan `node:sqlite` |
| `GET` | `/api/archive` | Mengembalikan `clusters` dan `plates` aktif, ringkasan agregat `summary`, serta pengaturan profil `profile` |
| `GET` | `/api/plates` | Menampilkan seluruh karya terkatalog (mendukung parameter opsional `?clusterId=<id>`) |
| `GET` | `/api/plates/:id` | Mengambil satu entri karya berdasarkan ID |
| `GET` | `/api/plates/:id.jsonld` | Menyajikan satu karya sebagai rekaman JSON-LD **Schema.org `VisualArtwork` + Dublin Core (`dcterms:`)** dengan tanggal `EDTF` |
| `GET` | `/api/books` | Menampilkan katalog buku terbitan lokal & asing (mendukung `?scope=`, `?category=`, `?q=`) |
| `GET` | `/api/archive/export-dublincore` | Mengekspor seluruh katalog sebagai **Dublin Core + Schema.org JSON-LD** (`?format=jsonld`, bawaan) atau **RDF/XML** (`?format=xml`) |
| `GET` | `/uploads/:filename` | Menyajikan berkas gambar unggahan dari `data/uploads/` dengan header cache abadi |

### Rute Autentikasi Admin

| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/admin/status` | Mengembalikan mode konfigurasi admin (`env`, `database`, atau `unclaimed`) serta status sesi Bearer aktif |
| `POST` | `/api/admin/setup` | Mengklaim kredensial admin pertama kali secara atomik (dinonaktifkan setelah klaim atau jika `ADMIN_PASSWORD` ditetapkan) |
| `POST` | `/api/admin/login` | Mengautentikasi kredensial admin dan menerbitkan token sesi Bearer yang berlaku selama 24 jam |
| `POST` | `/api/admin/logout` | Mencabut token sesi Bearer aktif di SQLite |

### Rute Kurasi Admin Terlindungi

Semua rute yang mengubah data atau menampilkan daftar unggahan mewajibkan header `Authorization: Bearer <token>`:

| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/uploads` | Menampilkan daftar URL gambar unggahan yang tersimpan di `data/uploads/` |
| `POST` | `/api/uploads` | Memverifikasi MIME dan tanda tangan biner (*magic bytes*), lalu menyimpan gambar (`AVIF`, `WebP`, `PNG`, `JPEG`, `GIF`, maks. 5 MB) ke `data/uploads/` |
| `DELETE` | `/api/uploads/:filename` | Menghapus berkas gambar unggahan dari `data/uploads/` setelah pemeriksaan ketat nama dan jalur berkas |
| `POST` | `/api/plates` | Membuat entri karya baru dan memperbarui jumlah karya pada klaster terkait |
| `PUT` | `/api/plates/:id` | Memperbarui metadata, penetapan seri, atau URL gambar suatu karya |
| `DELETE` | `/api/plates/:id` | Menghapus entri karya dan menyesuaikan hitungan klaster |
| `POST` | `/api/books` | Membuat entri buku edisi lokal atau asing baru beserta metadata aset gambar sampul |
| `PUT` | `/api/books/:id` | Memperbarui informasi bibliografi, cakupan, ISBN, atau gambar sampul buku |
| `DELETE` | `/api/books/:id` | Menghapus entri buku dari katalog |
| `POST` | `/api/clusters` | Membuat klaster seri 3D dengan koordinat tata letak spasial dan kurva persistensi yang dihitung otomatis |
| `PUT` | `/api/clusters/:id` | Memperbarui label HUD, ringkasan, jumlah karya, skala bola 3D, koneksi filamen, dan catatan taksonomi seri |
| `DELETE` | `/api/clusters/:id` | Menghapus klaster seri beserta karya di dalamnya dan membersihkan koneksi filamen yang tidak lagi terhubung |
| `PUT` | `/api/settings` | Memperbarui identitas merek arsip, subjudul dwibahasa, atribusi kurator, naskah halaman Tentang, rentang tahun, dan tonggak linimasa |
| `POST` | `/api/archive/import` | Mengganti arsip secara atomik melalui `mode: "blank-starter"`, `mode: "reset-showcase"`, atau JSON khusus `{ profile, clusters, plates }` |
| `GET` | `/api/archive/export-okf` | Mengunduh arsip aktif sebagai bundel `.zip` **OKF v0.3** (`index.md`, `log.md`, `series/*.md`, `artworks/*.md`, `assets/index.md`, serta berkas gambar di `assets/`) |
| `POST` | `/api/archive/import-okf` | Mengimpor bundel `.zip` **OKF v0.3** (memulihkan gambar `assets/` setelah verifikasi tanda tangan berkas) atau koleksi Markdown+YAML `{ files }` secara atomik dengan validasi ketat ZIP dan jalur |

---

## Skema Basis Data (`data/spora98.sqlite`)

Dikelola di `server/db.ts` dengan `PRAGMA journal_mode = WAL` dan `PRAGMA foreign_keys = ON`:

- **`archive_settings`:** Baris tunggal (`id = 1`) berisi judul situs, nama kurator, subjudul & atribusi dwibahasa, naskah halaman Tentang, rentang tahun (`1000–2100`), tahun fokus awal, serta daftar tonggak linimasa JSON.
- **`clusters`:** Klaster seri karya yang menyimpan label arsip dan mesin, jumlah karya, tahun puncak, koordinat tata letak 3D (`archive`, `machine`, `timeline`), kurva persistensi, radius skala, dan koneksi filamen.
- **`plates`:** Karya individual yang ditautkan ke `clusters(id)` melalui *foreign key* `ON DELETE CASCADE`. Data yang disimpan mencakup kode katalog, judul, inskripsi dwibahasa, tahun (`1000–2100`), pencipta, medium, deskripsi, jalur gambar unggahan atau eksternal, serta metadata motif dan tinta aksen.
- **`books`:** Buku terbitan lokal dan asing tentang Tan Malaka, menyimpan metadata bibliografi (judul, penulis, penerbit, negara, tahun, bahasa, ISBN, cakupan, kategori, tautan klaster) dan jalur gambar sampul.
- **`admin_credentials`:** Baris tunggal (`id = 1`) berisi hash `scrypt` dengan *salt* untuk autentikasi admin hasil klaim pertama kali.
- **`admin_sessions`:** Token sesi Bearer yang di-hash dengan SHA-256 dan dibersihkan otomatis saat kedaluwarsa.

---

## Struktur Proyek

```text
.
├── Dockerfile                         # Image multi-stage Node 22 Slim (non-root, volume /app/data, healthcheck)
├── .dockerignore                      # Mengecualikan artefak dev, database lokal & rahasia dari konteks build
├── docs/
│   ├── spora-malaka-logo.png          # Lambang geometris kompas/buku terbuka SPORA MALAKA
│   └── screenshots/                   # Tangkapan layar referensi
├── server.ts                          # Server Express, rute API, sajian statis /uploads & middleware Vite
├── server/
│   ├── db.ts                          # Skema node:sqlite, seeding, upgrade otomatis & helper CRUD transaksional
│   ├── auth.ts                        # Hashing scrypt, autentikasi timing-safe, pembatasan laju & sesi Bearer
│   ├── okf.ts                         # Serializer, validator & parser ZIP untuk Markdown/YAML dan aset Open Knowledge Format (OKF v0.3)
│   └── standards.ts                   # Serialisasi Dublin Core (dcterms), EDTF ISO 8601-2 & Schema.org JSON-LD / RDF-XML
├── src/
│   ├── App.tsx                        # Tata letak akar, hidrasi profil/data SQLite langsung & sesi admin di memori
│   ├── index.css                      # Token desain, skema warna gelap, <dialog> asli & utilitas CSS
│   ├── i18n/
│   │   ├── LanguageContext.tsx        # Penyedia konteks bahasa EN/ID persisten
│   │   ├── plateLocalization.ts       # Penyesuaian bahasa judul/kota/medium/repositori karya
│   │   └── translations.ts            # Kamus dwibahasa EN/ID & penyesuaian klaster/tonggak
│   ├── data/
│   │   ├── reformasiArchive.ts        # Tipe data, profil bawaan SPORA MALAKA, 8 klaster & kerangka kosong
│   │   ├── tanMalakaJourney.ts        # 21 titik kronologis Peta Perjalanan & Pengasingan (1897–1963)
│   │   ├── tanMalakaPlates.ts         # 58 pindaian arsip primer Tan Malaka dan materi kontekstual terverifikasi
│   │   ├── tanMalakaCompanions.ts     # 48 pelat tokoh sezaman dalam Revolusi 1945–1949 yang dikurasi
│   │   ├── gapYearsDossier.ts         # Dossier dwibahasa tentang tahun-tahun yang belum terdokumentasi & sitasi primer
│   │   └── tanMalakaBooks.ts          # Daftar awal edisi buku lokal & asing beserta pemetaan aset sampul
│   ├── services/
│   │   └── archiveApi.ts              # Klien fetch bertipe (arsip, buku, unggahan, klaster, karya, pengaturan, impor)
│   ├── utils/
│   │   └── posterGenerator.ts         # Atlas tekstur karya dinamis 18×18 dengan slot kosong bercetak letterpress
│   ├── assets/images/                 # 106 pindaian arsip terverifikasi + pelat sampul buku editorial
│   └── components/
│       ├── SporaViewport.tsx          # Viewport 3D Three.js interaktif dengan pembaruan topologi langsung
│       ├── JourneyMapModal.tsx        # Peta Perjalanan & Pengasingan luring d3-geo + world-atlas (<dialog>)
│       ├── GapYearsModal.tsx          # Modal dossier dwibahasa tentang tahun-tahun yang belum terdokumentasi, dengan sitasi & lencana bukti (<dialog>)
│       ├── BooksLibraryModal.tsx      # Modal pustaka sampul buku Lokal & Asing berfilter (<dialog>)
│       ├── BottomDock.tsx             # Bilah kontrol bawah ringkas yang dapat dilipat (tata letak, mode tampilan, Peta)
│       ├── ClusterDrawer.tsx          # Dossier seri, grafik persistensi dinamis & galeri karya
│       ├── PlateLightbox.tsx          # Penampil karya beresolusi penuh (<dialog>)
│       ├── ArchiveIndexModal.tsx      # Indeks katalog yang dapat dicari dengan filter era dinamis (<dialog>)
│       ├── AboutModal.tsx             # Kolofon arsip dinamis, kredit kurator & email kontak (<dialog>)
│       ├── AdminModal.tsx             # Autentikasi admin, CRUD Karya/Buku/Seri, cadangan JSON/OKF & kerangka kosong
│       ├── AdminBooksPanel.tsx        # Tab CRUD Admin untuk edisi buku lokal & asing beserta unggah sampul
│       ├── NativeDialog.tsx           # Pembungkus HTML <dialog> asli dengan pemulihan fokus otomatis
│       └── ProceduralPlateArtwork.tsx # Renderer gambar unggahan/URL/pindaian arsip dengan kartu referensi katalog
├── PRODUCT.md                         # Spesifikasi ruang lingkup produk, mode permukaan & suara editorial
├── DESIGN.md                          # Token desain & spesifikasi komponen yang dapat dibaca mesin
├── README.md                          # Dokumentasi proyek (Bahasa Inggris)
├── README.id.md                       # Dokumentasi proyek (Bahasa Indonesia)
├── ARCHIVAL_CREDITS.md                # Kredit arsip lengkap 320 pelat & tautan sumber terverifikasi
├── .env.example                       # Templat variabel lingkungan server
└── package.json                       # Skrip dan dependensi
```

---

## Kapasitas & Batasan Arsitektur

| Sumber Daya | Rentang Ideal | Batas Keras Kode | Catatan |
| :--- | :--- | :--- | :--- |
| **Klaster Seri** | 10 – 40 | 60 (impor JSON) | Di atas ~40–60 klaster, label HUD 3D melayang mulai memadati layar. |
| **Gambar pada Bola 3D** | Hingga 324 gambar unik | 324 slot atlas (kisi 18×18) | Seluruh 324 sel pada atlas Canvas Three.js 2160×2160 dikhususkan bagi pindaian karya asli; karya tambahan tetap dimuat dalam resolusi penuh di panel Seri, Indeks, dan Lightbox. |
| **Total Karya dalam Katalog** | 100–1.000 | 1.000 (impor JSON); tanpa batas melalui CRUD | SQLite dapat menangani lebih dari 10.000 baris dengan lancar; `/api/archive` saat ini mengembalikan semua karya sekaligus tanpa paginasi, dengan pemuatan gambar malas dan `content-visibility: auto`. |
| **Ukuran Satu Unggahan** | 50 KB – 500 KB (`.avif`) | 5 MB | Diverifikasi lewat header MIME dan tanda tangan biner berkas (`MAX_UPLOAD_BYTES`). |

---

## Standar & Pengamanan

- **Kualitas Desain (`PRODUCT.md` & `DESIGN.md`):** Hierarki token terdokumentasi, kontras WCAG AA di seluruh permukaan gelap obsidian, target sentuh minimal 40px, angka tabular, pembingkaian viewport 3D tanpa halangan, serta pembersihan buffer instans GPU (`InstancedMesh.dispose()`) saat pembaruan klaster langsung.
- **Platform Web Modern:** Modal HTML `<dialog>` asli dengan `.showModal()` dan transisi `@starting-style`, atribut `inert` asli pada kontrol terlipat, ukuran viewport `100dvh`, `scrollbar-color` standar, `overscroll-behavior: contain`, `content-visibility: auto`, pengumuman status `aria-live="polite"`, serta caching abadi untuk pindaian AVIF dan `/uploads/*` (`Cache-Control: public, max-age=31536000, immutable`).
- **Keamanan:** Kata sandi di-hash dengan `scrypt` dan *salt*, verifikasi kredensial berdurasi konstan (`crypto.timingSafeEqual`), pembatasan percobaan masuk gagal per IP, token sesi Bearer hanya disimpan di memori (tidak pernah di penyimpanan peramban), pernyataan SQL tersiapkan dan berparameter pada `node:sqlite`, validasi MIME serta tanda tangan *magic byte* unggahan, pembatasan jalur baca/tulis/hapus `/uploads/`, dan `Cache-Control: no-store` pada rute autentikasi admin.

---

## Pintasan Papan Ketik & Kontrol

| Masukan | Aksi |
| :--- | :--- |
| **Seret / Gulir** | Mengorbit dan memperbesar/memperkecil konstelasi karya 3D |
| **Klik Bola / Label** | Mengarahkan kamera ke klaster dan membuka dosir seri |
| **`H`** | Melipat atau membuka bilah kontrol bawah (Mode Sinema) |
| **`Esc`** | Menutup dialog modal aktif atau panel inspektor seri |
| **`←` / `→`** | Berpindah ke karya sebelumnya / berikutnya di dalam Lightbox |

---

## Kredit & Silsilah Arsip

- **Digagas & Dikurasi oleh:** Adnuri Mohamidi
- **Kontak:** [adnuri.mohamidi@gmail.com](mailto:adnuri.mohamidi@gmail.com)
- **Pengembangan:** Digagas oleh Adnuri Mohamidi dan dibangun dengan bantuan Google AI Studio.
- **Sumber Koleksi Pembuka:** Nationaal Archief (`CC0 1.0`), Perpustakaan Universitas Leiden (serial NIOD, poster & foto pameran *Images of the Indonesian War of Independence*, serta `KITLV`, `PDM 1.0` / `CC BY 4.0`), Rijksmuseum Amsterdam (`PDM 1.0`), Imperial War Museum (`PDM 1.0`), Streekarchief Midden-Holland (`PDM 1.0`), Stadsarchief Deventer (`PDM 1.0`), DNPP Universitas Groningen (`PDM 1.0`), Perpustakaan Nasional RI (`PDM 1.0`), serta PICRYL / Wikimedia Commons (*Category:Posters in the Indonesian Revolution* & arsip Hindia Belanda 1945–1947).
