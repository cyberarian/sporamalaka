**English** | [Bahasa Indonesia](./README.id.md)

<p align="center">
  <img src="./docs/spora-malaka-logo.png" alt="SPORA MALAKA — Tan Malaka 1897–1963 Archive & Exile Map" width="160" />
</p>

# SPORA MALAKA — 3D Archival Constellation & Exile Map

*(Default Curated Archive: **Tan Malaka — Sutan Ibrahim gelar Datuk Tan Malaka, 1897–1963**)*

An interactive 3D spatial archive, offline historical cartography platform, and `node:sqlite`-backed curation engine dedicated to **Tan Malaka** (1897–1949; posthumous National Hero decree 1963). Out of the box, it launches with **SPORA MALAKA**—mapping **106 verified Public Domain, CC0, CC BY, and CC BY-SA archival plates** (58 primary Tan Malaka & context scans + 48 revolutionary companions) across **8 thematic clusters** and a **21-stop chronological Journey & Exile Map** spanning Suliki, Haarlem, Deli, Semarang, Berlin, Moscow, Canton, Manila, Singapore, Bangkok, Amoy, Shanghai, Hong Kong, Penang, Rawajati, Bayah, Solo, Madiun, and Selopanggung.

Conceived and curated by **Adnuri Mohamidi** ([adnuri.mohamidi@gmail.com](mailto:adnuri.mohamidi@gmail.com)), and built with the help of **Google AI Studio**.

---

## Screenshots

| 3D Spatial Viewport (`Spheres` Mode) | Floating Photo-Mosaic (`Particles` Mode) |
| :---: | :---: |
| ![SPORA MALAKA 3D spatial viewport in Spheres mode showing 8 interconnected clusters, 106 works, top-right icon utilities, and reorganized bottom dock](./docs/screenshots/spora-malaka-desktop-viewport.jpg) | ![SPORA MALAKA 3D spatial viewport in Particles mode displaying floating archival plates, filament links, and reorganized navigation controls](./docs/screenshots/spora-malaka-particles-mode.jpg) |

| Offline Journey & Exile Map (21 Stops) | Bilingual Catalog Index (106 Works) |
| :---: | :---: |
| ![SPORA MALAKA offline Natural Earth Journey and Exile Map tracing Tan Malaka's 1897–1963 route across Eurasia and Asia with stop 13 Shanghai selected](./docs/screenshots/spora-malaka-journey-map.jpg) | ![SPORA MALAKA Catalog Index modal displaying searchable 1897–1963 archival works with proportional era filters](./docs/screenshots/spora-malaka-archive-index.jpg) |

| Interactive Knowledge Graph | About & Archival Colophon |
| :---: | :---: |
| ![SPORA MALAKA Knowledge Graph displaying 290 interconnected nodes and 442 relationships across series, plates, aliases, cities, and dates](./docs/screenshots/spora-malaka-knowledge-graph.jpg) | ![SPORA MALAKA About modal featuring the geometric brand emblem, 8 clusters, 106 cataloged works, and 1897–1963 archival overview](./docs/screenshots/spora-malaka-about-modal.jpg) |

---

## Key Features

- **Reusable 8-Cluster Scaffold & Blank Archive Mode:**
  - Customize the **Archive Brand Title**, bilingual EN/ID **Subtitles**, **Curator Name**, **Footer Attribution**, **About Editorial Copy**, custom **Year Span (`1000–2100`)**, **Initial Focus Year**, and custom **Timeline Milestones** directly from the Admin workspace.
  - Switch between a **Clean 8-Cluster Blank Starter** (`Start Blank Archive`, with inline **Export JSON Backup** safeguard), custom **JSON Collection Export / Import**, asset-complete **Open Knowledge Format (OKF v0.3)** `.zip`/Markdown dossier bundles, or **Restore SPORA MALAKA** anytime.
- **Offline Interactive Journey & Exile Map (`Map`):**
  - Built with `d3-geo` (`geoNaturalEarth1`), `topojson-client`, and bundled `world-atlas/countries-110m.json` — runs **100% offline** with zero API keys.
  - Trace 21 chronological stops (1897–1963) with animated great-circle routes, region presets (`World Exile`, `East & SE Asia`, `Sumatra & Java`), phase filters, pan/zoom, aliases used, linked archive plates, and one-click jump to the corresponding 3D cluster.
- **Data-Driven 3D Spatial Viewport (Three.js / WebGL):**
  - Multi-part cluster nodes wrapped in a dynamically generated **18×18 texture atlas** (`createArtworkAtlas`) built live from your SQLite artworks—compositing uploaded images, external `https://` artwork URLs, and 106 unique bundled Public Domain/CC archival scans with archival registration marks on empty slots.
  - **Dual Visualization Styles (`Spheres` | `Particles`):** Switch seamlessly in the bottom dock between solid specimen spheres and expansive **crisp floating photo-mosaic cards** with flowing filament particle streams and year-responsive swarm density, sharing a single uninterrupted WebGL scene.
  - Live topology updates automatically add, remove, or re-scale 3D clusters and refresh textures without reloading the page.
  - Real-time 3D spatial annotations comparing curatorial classification (`archive:`) against automated visual labeling (`machine:`).
  - Hardware-adaptive rendering with software-WebGL detection, studio `RoomEnvironment` reflections, and exponential damping camera glides.
- **Three Morphable Taxonomy Layouts:**
  - **Archive:** Organizes series by curatorial lineage and provenance.
  - **Machine:** Re-positions series by visual-embedding similarity to contrast human curation against computer-vision tagging.
  - **Timeline:** Arranges series chronologically across your configured year span.
- **Bilingual EN / ID Interface, Dossier, Books Library, Calendar & Knowledge Graph:**
  - Instant header toggle switching UI labels, tooltips, timeline milestones, and curated descriptions between **English (`EN`)** and **Bahasa Indonesia (`ID`)**.
  - Top-right utility icon bar hosting **Dossier** (bilingual long-form Gap Years narrative with primary-source citations and evidence-strength indicators), **Books** (filterable Local & Foreign editions cover asset library with ISBN copy and cluster jumps), **Archive Index**, **Calendar**, **Graph**, **About**, and **Admin**.
  - Compact shrink-wrapped bottom control dock focused on **Archive / Machine / Timeline** layouts, **Spheres / Particles** view modes, and the offline **Map** trigger (timeline slider removed for cleaner navigation).
  - **Publication Calendar (`Calendar`):** Interactive Year × 12-Month matrix supporting fully optional `year` and `month` publishing metadata—browsing works by exact `Month + Year`, `Year-Only`, recurring `Month-Only`, or `Undated` classifications.
  - **Knowledge Graph (`Graph`):** Interactive force-settled pan/zoom graph connecting **Series Clusters**, **Artworks**, **Artists / Collectives**, **Origin Cities**, and **Publish Periods** with layer toggles, search jump, 1-hop neighborhood spotlighting, and direct navigation to `PlateLightbox`, 3D clusters, or the Calendar.
- **Direct Image Uploads, External URLs & Catalog Reference Cards:**
  - Upload **AVIF, WebP, PNG, JPEG, or GIF** artworks or book covers (up to 5 MB, verified by binary file signatures) directly in Admin (`data/uploads/`, served from `/uploads/*` with immutable caching), pick from or delete previously uploaded files, or paste any `https://` image URL; unillustrated catalog records render a clean typographic reference card without synthetic mockup graphics.
- **Full `node:sqlite` Backend & Complete Admin CRUD:**
  - Built-in Node.js `node:sqlite` (`data/spora98.sqlite`) storing `archive_settings`, `clusters`, `plates`, `books`, `admin_credentials`, and `admin_sessions`.
  - Authenticated **Admin** workspace with four tabs: **Artworks** (create/edit/delete with an interactive Month/Year Calendar picker + live **EDTF ISO 8601-2** token on optional `year`/`month` publish fields, standardized **Rights / License URI** presets (`PDM-1.0`, `CC0-1.0`, `CC-BY-4.0`, RightsStatements.org), optional **Origin Asset URL / Weblink** backlinks, and live upload preview), **Books** (create/edit/delete local & foreign published editions with cover uploads or bundled cover presets), **Series** (create/edit/delete 3D clusters, scales, work counts, peak years, and filament links), and **Settings & Collection** (branding, timeline milestones with bilingual labels & context, JSON export/import, OKF v0.3 export/import, **Dublin Core + Schema.org JSON-LD / RDF-XML** export, blank starter, showcase restore).
- **Archival Metadata Standards (EDTF, Rights URIs, Dublin Core & Schema.org JSON-LD):**
  - Every cataloged work tracks an explicit machine-readable `rightsUri` (`dcterms:rights`), derives canonical **EDTF (`ISO 8601-2`)** dates from optional `year`/`month`/`dated` flags (e.g. `1945-08`, `1946~`, `XXXX-05`, `XXXX`), and exposes live **Schema.org `VisualArtwork` + `dcterms:*`** JSON-LD records alongside collection-wide **JSON-LD** and **OAI-DC RDF/XML** exports.

---

## Verified Archival Image Credits & Source Links

All **319 unique bundled archival scans** across the **320 starter plates** in `src/assets/images/` carry verified open licenses (**CC0 1.0**, **Public Domain Mark 1.0**, or **CC BY 4.0**), paired with direct canonical links to each holding institution.

Because the complete catalog table spans 320 entries, the full provenance notes, repository summaries, and source links are maintained in **[`ARCHIVAL_CREDITS.md`](./ARCHIVAL_CREDITS.md)**.

| Holding Institution / Repository | Plates | Licenses |
| :--- | ---: | :--- |
| [Nationaal Archief](./ARCHIVAL_CREDITS.md#nationaal-archief-74) | 74 (+ `NA-935-3394`) | CC0 1.0 |
| [Leiden University Libraries](./ARCHIVAL_CREDITS.md#leiden-university-libraries-91) | 91 | PDM 1.0 / CC BY 4.0 |
| [Rijksmuseum Amsterdam](./ARCHIVAL_CREDITS.md#rijksmuseum-amsterdam-63) | 63 | PDM 1.0 |
| [Imperial War Museum](./ARCHIVAL_CREDITS.md#imperial-war-museum-37--3-in-wikimedia-1945--40) | 37 (+ 3 in Wikimedia 1945) | PDM 1.0 |
| [Dutch Municipal & Academic Archives (PICRYL / Commons)](./ARCHIVAL_CREDITS.md#streekarchief-midden-holland-stadsarchief-deventer--dnpp-groningen-8) | 8 | PDM 1.0 |
| [Perpustakaan Nasional RI & Wikimedia Commons](./ARCHIVAL_CREDITS.md#perpustakaan-nasional-ri--wikimedia-commons-2) | 2 | PDM 1.0 |
| [Wikimedia Commons — "1945 Indonesia"](./ARCHIVAL_CREDITS.md#wikimedia-commons--1945-indonesia-30) | 30 | PDM 1.0 / CC0 / CC BY-SA 3.0 |
| [Delpher (KB) & Companion 1945–1950 Historical Press](./ARCHIVAL_CREDITS.md#delpher-koninklijke-bibliotheek--companion-19451950-historical-press-15) | 15 | PDM 1.0 / CC BY 4.0 |
| **Total Starter Catalog** | **320** (319 unique scans) | Open-licensed |

→ **View full plate-by-plate credits & canonical links:** [`ARCHIVAL_CREDITS.md`](./ARCHIVAL_CREDITS.md)

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Three.js, Lucide Icons
- **Backend:** Express 4, Node.js 22+ built-in `node:sqlite` (`DatabaseSync`), `tsx`
- **Media:** Uploaded `AVIF` / `WebP` / `PNG` / `JPEG` / `GIF` files (`/uploads/*`), 319 unique bundled archival scans (`WebP` / `AVIF` / `JPEG` / `PNG`), dynamic HTML5 Canvas 18×18 WebGL texture atlas, and catalog reference cards
- **Typography:** Barlow Condensed (display), Plus Jakarta Sans (body/UI), IBM Plex Mono (catalog metadata & tabular figures)

---

## Getting Started

### Prerequisites

- **Node.js 22.13+** (required for built-in `node:sqlite` and native TypeScript execution)
- **npm**

### Installation & Development

```bash
# Install dependencies
npm install

# Start the full-stack Express + Vite development server on port 3000
npm run dev
```

Open `http://localhost:3000` in your browser. On first launch, the server automatically creates and seeds `data/spora98.sqlite` with the **SPORA 45 (1945–1950)** starter showcase.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs `tsx server.ts` (Express API + Vite dev middleware on port 3000) |
| `npm run build` | Builds the production frontend bundle into `dist/` |
| `npm start` | Runs `node server.ts` serving the API, `/uploads`, and production static assets |
| `npm run lint` | Runs strict TypeScript checking (`tsc --noEmit`) |
| `npm run clean` | Removes `dist/` |

---

## Environment Variables

Copy `.env.example` to `.env` if running locally with custom settings:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `PORT` | No | Server port (defaults to `3000`) |
| `NODE_ENV` | No | Set to `production` to serve built `dist/` static assets |
| `ADMIN_USERNAME` | No | Server-side admin username (defaults to `admin` when `ADMIN_PASSWORD` is set) |
| `ADMIN_PASSWORD` | No | Server-side admin password; always overrides any first-run claimed database credential |

### Admin Credential Setup

1. **First-Run Claim (Default when `ADMIN_PASSWORD` is unset):** Open **Admin** in the bottom control dock to create your administrator username and password once. The credential is salted and hashed via `crypto.scryptSync` and stored atomically in SQLite (`admin_credentials`), locking the setup endpoint once claimed.
2. **Environment Secret Mode (Recommended for production):** Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in your server environment / Secrets panel. Environment credentials always take precedence over any claimed database record.

### Curating Your Own Artwork Collection

1. Sign in via **Admin** in the bottom dock.
2. Open **Settings & Collection** to either **Start Blank Archive** (with your own collection title), **Export / Import JSON**, **Export / Import OKF v0.3** (`.zip` with compliant `status: stable`, `generated`/`verified` trust records, `x-spora-*` metadata, and bundled image files in `assets/`), or keep and customize the 1945 Independence showcase.
3. In **Series**, create thematic clusters (`+ New Series`), adjust 3D sphere scale (`1.0–2.4`), cataloged work counts, and linked series filaments.
4. In **Artworks**, upload local image files (`AVIF`, `WebP`, `PNG`, `JPEG`, `GIF`) or enter `https://` artwork URLs, assign each work to a series, and preview changes immediately in the 3D WebGL scene.

---

## API Reference

### Public Archive Routes

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service and `node:sqlite` health status |
| `GET` | `/api/archive` | Returns active `clusters`, `plates`, aggregate `summary`, and customizable `profile` settings |
| `GET` | `/api/plates` | Lists all cataloged artworks (supports optional `?clusterId=<id>`) |
| `GET` | `/api/plates/:id` | Fetches a single artwork entry by ID |
| `GET` | `/api/plates/:id.jsonld` | Serves a single artwork as a **Schema.org `VisualArtwork` + Dublin Core (`dcterms:`)** JSON-LD record with `EDTF` date |
| `GET` | `/api/books` | Lists cataloged local & foreign book editions (supports `?scope=`, `?category=`, `?q=`) |
| `GET` | `/api/archive/export-dublincore` | Exports the entire catalog as **Dublin Core + Schema.org JSON-LD** (`?format=jsonld`, default) or **RDF/XML** (`?format=xml`) |
| `GET` | `/uploads/:filename` | Serves uploaded artwork files stored in `data/uploads/` with immutable caching headers |

### Admin Authentication Routes

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/admin/status` | Returns admin configuration mode (`env`, `database`, or `unclaimed`) and Bearer session status |
| `POST` | `/api/admin/setup` | One-time atomic first-run admin credential claim (disabled once claimed or if `ADMIN_PASSWORD` is set) |
| `POST` | `/api/admin/login` | Authenticates admin credentials and issues a 24-hour Bearer session token |
| `POST` | `/api/admin/logout` | Revokes the active Bearer session token in SQLite |

### Protected Admin Curation Routes

All mutating and upload-listing routes require `Authorization: Bearer <token>`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/uploads` | Lists previously uploaded artwork URLs in `data/uploads/` |
| `POST` | `/api/uploads` | Verifies MIME & binary magic-byte signatures, then stores an image (`AVIF`, `WebP`, `PNG`, `JPEG`, `GIF`, max 5 MB) in `data/uploads/` |
| `DELETE` | `/api/uploads/:filename` | Deletes an uploaded artwork file from `data/uploads/` after strict filename/path checks |
| `POST` | `/api/plates` | Creates a new artwork entry and updates cluster counts |
| `PUT` | `/api/plates/:id` | Updates an artwork entry's metadata, series assignment, or image URL |
| `DELETE` | `/api/plates/:id` | Deletes an artwork entry and adjusts cluster counts |
| `POST` | `/api/books` | Creates a new local or foreign book edition with cover image asset metadata |
| `PUT` | `/api/books/:id` | Updates a book edition's bibliographic fields, scope, ISBN, or cover image |
| `DELETE` | `/api/books/:id` | Deletes a book edition from the catalog |
| `POST` | `/api/clusters` | Creates a new 3D series cluster with auto-computed spatial layout coordinates and persistence curve |
| `PUT` | `/api/clusters/:id` | Updates a cluster's HUD labels, summary, work count, 3D scale, filament connections, and taxonomy note |
| `DELETE` | `/api/clusters/:id` | Deletes a series cluster (cascading its artworks and cleaning dangling filament connections) |
| `PUT` | `/api/settings` | Updates archive branding, bilingual subtitles, curator attribution, About copy, year span, and timeline milestones |
| `POST` | `/api/archive/import` | Atomically replaces the archive via `mode: "blank-starter"`, `mode: "reset-showcase"`, or custom `{ profile, clusters, plates }` JSON |
| `GET` | `/api/archive/export-okf` | Downloads the active archive as an **OKF v0.3** `.zip` bundle (`index.md`, `log.md`, `series/*.md`, `artworks/*.md`, `assets/index.md`, plus bundled image files in `assets/`) |
| `POST` | `/api/archive/import-okf` | Atomically imports an **OKF v0.3** `.zip` bundle (restoring `assets/` images via signature verification) or `{ files }` Markdown+YAML collection with strict zip/path validation |

---

## Database Schema (`data/spora98.sqlite`)

Managed in `server/db.ts` with `PRAGMA journal_mode = WAL` and `PRAGMA foreign_keys = ON`:

- **`archive_settings`:** Single-row (`id = 1`) site identity, curator name, bilingual subtitles & credits, About copy, year span (`1000–2100`), default focus year, and customizable timeline milestones JSON.
- **`clusters`:** Artwork series clusters storing archival & machine labels, work counts, peak year, 3D layout coordinates (`archive`, `machine`, `timeline`), persistence curves, scale radii, and filament connections.
- **`plates`:** Individual artworks linked via `ON DELETE CASCADE` foreign key to `clusters(id)`, storing catalog codes, titles, bilingual inscriptions, years (`1000–2100`), creators, mediums, descriptions, uploaded/external image paths, and motif/accent metadata attributes.
- **`books`:** Local and foreign published books about Tan Malaka, storing bibliographic metadata (title, author, publisher, country, year, language, ISBN, scope, category, linked cluster) and cover image asset paths.
- **`admin_credentials`:** Single-row (`id = 1`) salted `scrypt` hash for first-run claimed admin authentication.
- **`admin_sessions`:** SHA-256 hashed Bearer session tokens with automatic expiry cleanup.

---

## Project Structure

```text
.
├── Dockerfile                         # Multi-stage Node 22 Slim image (non-root, /app/data volume, healthcheck)
├── .dockerignore                      # Excludes dev artifacts, local DB data & secrets from build context
├── docs/
│   ├── spora-malaka-logo.png          # SPORA MALAKA compass/open-book geometric emblem
│   └── screenshots/                   # Reference screenshots
├── server.ts                          # Express server, API routes, /uploads static serving & Vite middleware
├── server/
│   ├── db.ts                          # node:sqlite schema, seeding, auto-upgrade & transactional CRUD helpers
│   ├── auth.ts                        # scrypt hashing, timing-safe auth, rate limiting & Bearer sessions
│   ├── okf.ts                         # Open Knowledge Format (OKF v0.3) Markdown/YAML + asset serializer, validator & ZIP parser
│   └── standards.ts                   # Dublin Core (dcterms), EDTF ISO 8601-2 & Schema.org JSON-LD / RDF-XML serializers
├── src/
│   ├── App.tsx                        # Root layout, live SQLite profile/data hydration & in-memory admin session
│   ├── index.css                      # Design tokens, dark color-scheme, native <dialog> & CSS utilities
│   ├── i18n/
│   │   ├── LanguageContext.tsx        # Persistent EN/ID locale context provider
│   │   ├── plateLocalization.ts       # Bilingual plate title/city/medium/repository overrides
│   │   └── translations.ts            # Bilingual EN/ID dictionaries & cluster/milestone overrides
│   ├── data/
│   │   ├── reformasiArchive.ts        # Types, default SPORA MALAKA profile, 8 clusters & blank scaffold helper
│   │   ├── tanMalakaJourney.ts        # 21 chronological Journey & Exile Map stops (1897–1963)
│   │   ├── tanMalakaPlates.ts         # 58 verified primary Tan Malaka & context archival scans
│   │   ├── tanMalakaCompanions.ts     # 48 curated 1945–1949 Revolutionary companion plates
│   │   ├── gapYearsDossier.ts         # Bilingual Gap Years long-form narrative dossier & primary citations
│   │   └── tanMalakaBooks.ts          # Seeded local & foreign book editions with cover asset mappings
│   ├── services/
│   │   └── archiveApi.ts              # Typed frontend API client (archive, books, uploads, clusters, plates, settings, import)
│   ├── utils/
│   │   └── posterGenerator.ts         # Data-driven 18×18 dynamic artwork texture atlas with letterpress blank slots
│   ├── assets/images/                 # 106 verified archival scans + generated editorial book cover plates
│   └── components/
│       ├── SporaViewport.tsx          # Interactive 3D Three.js cluster & filament viewport with live topology updates
│       ├── JourneyMapModal.tsx        # Offline d3-geo + world-atlas interactive Journey & Exile Map (<dialog>)
│       ├── GapYearsModal.tsx          # Bilingual Gap Years Dossier modal with citations & evidence badges (<dialog>)
│       ├── BooksLibraryModal.tsx      # Filterable Local & Foreign Books cover library modal (<dialog>)
│       ├── BottomDock.tsx             # Compact collapsible control dock (layout switcher, view modes, Map)
│       ├── ClusterDrawer.tsx          # Series dossier, dynamic persistence chart & artwork gallery drawer
│       ├── PlateLightbox.tsx          # Full-resolution artwork lightbox (<dialog>)
│       ├── ArchiveIndexModal.tsx      # Searchable catalog index with dynamic era filter buckets (<dialog>)
│       ├── AboutModal.tsx             # Dynamic archive colophon, curator credits & contact email (<dialog>)
│       ├── AdminModal.tsx             # Admin auth, Artworks/Books/Series CRUD, JSON/OKF backup & blank scaffold
│       ├── AdminBooksPanel.tsx        # Admin CRUD tab for local & foreign book editions and cover uploads
│       ├── NativeDialog.tsx           # Native HTML <dialog> wrapper with focus restoration
│       └── ProceduralPlateArtwork.tsx # Uploaded/external/archival scan image renderer with catalog reference fallback
├── PRODUCT.md                         # Product scope, surface modes & editorial voice spec
├── DESIGN.md                          # Machine-readable design tokens & component spec
├── README.md                          # Project documentation (English)
├── README.id.md                       # Project documentation (Bahasa Indonesia)
├── ARCHIVAL_CREDITS.md                # Full 320-plate verified archival credits & source links
├── .env.example                       # Server environment variable placeholders
└── package.json                       # Scripts and dependencies
```

---

## Capacity & Architectural Limits

| Resource | Recommended Sweet Spot | Hard Code Limit | Notes |
| :--- | :--- | :--- | :--- |
| **Series Clusters** | 10 – 40 | 60 (JSON import) | Beyond ~40–60 clusters, floating 3D HUD labels begin crowding the viewport. |
| **Images on 3D Spheres** | Up to 324 unique images | 324 atlas slots (18×18 grid) | All 324 cells of the 2160×2160 Three.js canvas atlas are dedicated to real artwork scans; extra artworks still load in full resolution in the Drawer, Index, and Lightbox. |
| **Total Cataloged Works** | 100 – 1,000 | 1,000 (JSON import); unlimited via CRUD | SQLite scales to 10,000+ rows cleanly; `/api/archive` currently returns all works unpaginated with lazy image loading and `content-visibility: auto`. |
| **Single Image Upload** | 50 KB – 500 KB (`.avif`) | 5 MB | Verified by both MIME header and binary file signature (`MAX_UPLOAD_BYTES`). |

---

## Standards & Safeguards

- **Design Craft (`PRODUCT.md` & `DESIGN.md`):** Documented token hierarchy, WCAG AA contrast across all dark obsidian surfaces, ≥40px touch targets, tabular numerals, unobstructed 3D viewport framing, and clean GPU instance buffer disposal (`InstancedMesh.dispose()`) across live cluster mutations.
- **Modern Web Platform:** Native HTML `<dialog>` modals with `.showModal()` and `@starting-style` transitions, native `inert` on collapsed controls, `100dvh` viewport sizing, standard `scrollbar-color`, `overscroll-behavior: contain`, `content-visibility: auto`, `aria-live="polite"` status announcements, and immutable caching for AVIF scans and `/uploads/*` (`Cache-Control: public, max-age=31536000, immutable`).
- **Security:** Salted `scrypt` password hashing, constant-time credential verification (`crypto.timingSafeEqual`), per-IP failed-login rate limiting, in-memory-only Bearer session tokens (never persisted in browser storage), parameterized `node:sqlite` prepared statements, strict upload MIME + binary magic-byte signature validation, path-confined `/uploads` reads/writes/deletes, and `Cache-Control: no-store` on admin auth routes.

---

## Keyboard Shortcuts & Controls

| Input | Action |
| :--- | :--- |
| **Drag / Scroll** | Orbit and zoom the 3D artwork constellation |
| **Click Sphere / Label** | Fly camera to cluster and open series dossier |
| **`H`** | Collapse or expand the bottom control dock (Cinema Mode) |
| **`Esc`** | Close active modal dialog or series inspector drawer |
| **`←` / `→`** | Navigate previous / next work inside the Artwork Lightbox |

---

## Credits & Archival Lineage

- **Conceived & Curated by:** Adnuri Mohamidi
- **Contact:** [adnuri.mohamidi@gmail.com](mailto:adnuri.mohamidi@gmail.com)
- **Development:** Conceived by Adnuri Mohamidi and built with the help of Google AI Studio.
- **Starter Collection Sources:** Nationaal Archief (`CC0 1.0`), Leiden University Libraries (NIOD serials, *Images of the Indonesian War of Independence* exhibition posters & `KITLV` holdings, `PDM 1.0` / `CC BY 4.0`), Rijksmuseum Amsterdam (`PDM 1.0`), Imperial War Museum (`PDM 1.0`), Streekarchief Midden-Holland (`PDM 1.0`), Stadsarchief Deventer (`PDM 1.0`), DNPP University of Groningen (`PDM 1.0`), Perpustakaan Nasional RI (`PDM 1.0`), and PICRYL / Wikimedia Commons (*Category:Posters in the Indonesian Revolution* & 1945–1947 Dutch Indies archives).
