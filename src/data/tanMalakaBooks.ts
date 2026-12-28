export type BookScope = 'local' | 'foreign';
export type BookCategory = 'primary-work' | 'biography' | 'scholarship';
export type BookLanguage = 'id' | 'en' | 'nl' | 'multi';
export type BookCoverKind = 'archival-scan' | 'editorial-plate' | 'uploaded';

export interface BookRecord {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  editorTranslator?: string;
  publisher: string;
  city: string;
  country: string;
  scope: BookScope;
  category: BookCategory;
  language: BookLanguage;
  year: number | null;
  isbn?: string;
  editionNote?: string;
  volumes?: string;
  coverPath?: string;
  coverKind: BookCoverKind;
  clusterId?: string;
  sourceUrl?: string;
  description: string;
}

export const BOOK_SCOPE_LABEL = {
  local: { en: 'Local Publishing', id: 'Penerbitan Lokal' },
  foreign: { en: 'Foreign Publishing', id: 'Penerbitan Asing' },
} as const;

export const BOOK_CATEGORY_LABEL = {
  'primary-work': { en: 'Primary Work', id: 'Karya Primer' },
  biography: { en: 'Biography', id: 'Biografi' },
  scholarship: { en: 'Scholarship', id: 'Kajian Ilmiah' },
} as const;

export const BOOK_LANGUAGE_LABEL = {
  id: 'ID',
  en: 'EN',
  nl: 'NL',
  multi: 'Multi',
} as const;

export const TAN_MALAKA_BOOKS: BookRecord[] = [
  // --- PRIMARY WORKS (Authentic Historical Scans Already Bundled) ---
  {
    id: 'book-naar-de-republiek-1925',
    title: "Naar de 'Republiek-Indonesia'",
    subtitle: 'Foundational Independence Manifesto',
    author: 'Tan Malaka',
    publisher: 'Self-published (Canton Exile Press)',
    city: 'Canton (Guangzhou)',
    country: 'China',
    scope: 'foreign',
    category: 'primary-work',
    language: 'nl',
    year: 1925,
    editionNote: 'First clandestine exile edition (April 1925)',
    coverPath: '/src/assets/images/tm_naar_de_republiek_1925.jpg',
    coverKind: 'archival-scan',
    clusterId: 'naar-de-republiek',
    description:
      'Written during Tan Malaka’s Canton exile, this pamphlet became the first systematic blueprint envisioning a unified Republic of Indonesia decades before 1945.',
  },
  {
    id: 'book-massa-actie-1926',
    title: 'Massa Actie in Indonesië',
    subtitle: 'Original Dutch Edition',
    author: 'Tan Malaka',
    publisher: 'Underground Press (Singapore)',
    city: 'Singapore',
    country: 'Straits Settlements',
    scope: 'foreign',
    category: 'primary-work',
    language: 'nl',
    year: 1926,
    editionNote: 'First Dutch-language edition distributed across Asia & the Indies',
    coverPath: '/src/assets/images/tm_massa_actie_cover.jpg',
    coverKind: 'archival-scan',
    clusterId: 'naar-de-republiek',
    description:
      'Tactical treatise advocating mass collective mobilization rather than premature conspiratorial insurrection, circulated covertly through Singapore and Bangkok.',
  },
  {
    id: 'book-aksi-massa-id',
    title: 'Aksi Massa',
    subtitle: 'Indonesian Edition of Massa Actie',
    author: 'Tan Malaka',
    publisher: 'Pustaka Murba / Local Reprints',
    city: 'Jakarta',
    country: 'Indonesia',
    scope: 'local',
    category: 'primary-work',
    language: 'id',
    year: 1947,
    editionNote: 'Post-Proclamation Indonesian translation & subsequent local reprints',
    coverPath: '/src/assets/images/tm_aksi_massa_cover.jpg',
    coverKind: 'archival-scan',
    clusterId: 'persatuan-perjuangan',
    description:
      'Indonesian rendering of Tan Malaka’s 1926 tactical manual, widely studied by revolutionary youth and labor activists during the 1945–1949 struggle and later reprinted by Narasi.',
  },
  {
    id: 'book-madilog-id',
    title: 'Madilog',
    subtitle: 'Materialisme, Dialektika, Logika',
    author: 'Tan Malaka',
    publisher: 'Pustaka Murba (later Narasi & Media Pressindo)',
    city: 'Jakarta / Yogyakarta',
    country: 'Indonesia',
    scope: 'local',
    category: 'primary-work',
    language: 'id',
    year: 1951,
    editionNote: 'Manuscript completed in Rawadjati (1942–1943); first widely printed 1951',
    coverPath: '/src/assets/images/tm_madilog_cover.jpg',
    coverKind: 'archival-scan',
    clusterId: 'madilog-bayah',
    description:
      'Tan Malaka’s philosophical magnum opus written in hiding during the Japanese occupation, challenging mystical reasoning (“logika mistika”) with materialist, dialectical, and scientific logic.',
  },
  {
    id: 'book-gerpolek-1948',
    title: 'Gerpolek',
    subtitle: 'Gerilya – Politik – Ekonomi',
    author: 'Tan Malaka',
    publisher: 'Penerbitan Revolusi / Partai Murba',
    city: 'Yogyakarta / Solo',
    country: 'Indonesia',
    scope: 'local',
    category: 'primary-work',
    language: 'id',
    year: 1948,
    editionNote: 'Composed in prison during May 1948',
    coverPath: '/src/assets/images/tm_gerpolek_cover.jpg',
    coverKind: 'archival-scan',
    clusterId: 'penjara-gerpolek',
    description:
      'Compact wartime manual integrating guerrilla defense, political mobilization, and economic self-reliance in response to Dutch military offensives.',
  },
  {
    id: 'book-dari-penjara-ed3',
    title: 'Dari Pendjara ke Pendjara',
    subtitle: 'Jilid I–III (Indonesian Memoir Edition)',
    author: 'Tan Malaka',
    publisher: 'Penerbit Wijaya / Pustaka Murba',
    city: 'Jakarta',
    country: 'Indonesia',
    scope: 'local',
    category: 'primary-work',
    language: 'id',
    year: 1948,
    volumes: '3 Volumes',
    editionNote: 'Historic early Indonesian printing; Vol. III archival cover',
    coverPath: '/src/assets/images/tm_dari_penjara_ed3.jpg',
    coverKind: 'archival-scan',
    clusterId: 'penjara-gerpolek',
    description:
      'Three-volume political autobiography written behind bars in 1947–1948, documenting two decades of underground exile across Europe, Moscow, China, Manila, Hong Kong, Singapore, and Java.',
  },

  // --- FOREIGN PUBLISHING (International Academic Presses & Translations) ---
  {
    id: 'book-from-jail-to-jail-1991',
    title: 'From Jail to Jail',
    subtitle: 'Translated & Annotated English Edition',
    author: 'Tan Malaka',
    editorTranslator: 'Helen Jarvis (ed. & trans.)',
    publisher: 'Ohio University Press (Center for International Studies)',
    city: 'Athens, Ohio',
    country: 'United States',
    scope: 'foreign',
    category: 'primary-work',
    language: 'en',
    year: 1991,
    isbn: '978-0-89680-150-9',
    volumes: '3 Volumes · SE Asia Series No. 83',
    coverPath: '/src/assets/images/book_from_jail_cover_1798438989438.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'exile-alias-network',
    sourceUrl: 'https://www.ohioswallow.com/',
    description:
      'Standard scholarly English translation of Dari Penjara ke Penjara, with extensive historical footnotes, biographical cross-references, and archival notes clarifying Tan Malaka’s exile gap years.',
  },
  {
    id: 'book-poeze-1976-nl',
    title: "Tan Malaka: Strijder voor Indonesië's vrijheid",
    subtitle: 'Levensloop van 1897 tot 1945',
    author: 'Harry A. Poeze',
    publisher: 'Brill / KITLV (Ph.D. Dissertation, Univ. of Amsterdam)',
    city: 'Leiden / Amsterdam',
    country: 'Netherlands',
    scope: 'foreign',
    category: 'biography',
    language: 'nl',
    year: 1976,
    editionNote: 'Foundational pre-1945 biography (Indonesian ed.: Pergulatan Menuju Republik)',
    coverPath: '/src/assets/images/book_poeze_1976_cover_1798438989297.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'minangkabau-haarlem',
    sourceUrl: 'https://digitalcollections.universiteitleiden.nl/',
    description:
      'Landmark doctoral biography reconstructing Tan Malaka’s life from Minangkabau to 1945 through Dutch PID dossiers, British Special Branch intelligence, and rare personal correspondence.',
  },
  {
    id: 'book-poeze-2007-nl',
    title: 'Verguisd en vergeten',
    subtitle: 'Tan Malaka, de linkse beweging en de Indonesische Revolutie, 1945–1949',
    author: 'Harry A. Poeze',
    publisher: 'KITLV Uitgeverij',
    city: 'Leiden',
    country: 'Netherlands',
    scope: 'foreign',
    category: 'biography',
    language: 'nl',
    year: 2007,
    volumes: '3 Volumes',
    editionNote: 'Multi-volume Dutch archival study of 1945–1949 & postwar aftermath',
    coverPath: '/src/assets/images/book_poeze_2007_cover_1798438989749.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'legacy-memory',
    sourceUrl: 'https://digitalcollections.universiteitleiden.nl/',
    description:
      'Exhaustive historical reconstruction of Tan Malaka’s revolutionary campaigns, imprisonment, execution at Selopanggung (1949), and decades of state erasure—directly inspiring the 2008–2009 grave search.',
  },
  {
    id: 'book-mcvey-1965-cornell',
    title: 'The Rise of Indonesian Communism',
    subtitle: 'Context for Tan Malaka’s Early PKI & Comintern Years',
    author: 'Ruth T. McVey',
    publisher: 'Cornell University Press',
    city: 'Ithaca, New York',
    country: 'United States',
    scope: 'foreign',
    category: 'scholarship',
    language: 'en',
    year: 1965,
    editionNote: 'Classic Cornell Southeast Asia scholarship',
    coverPath: '/src/assets/images/book_cornell_mcvey_cover_1798439006672.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'deli-semarang',
    description:
      'Essential history of early Indonesian communism detailing Tan Malaka’s leadership of Sarekat Islam schools in Semarang, his chairmanship of the PKI, and his defense of Pan-Islamism at the 1922 Comintern Congress.',
  },
  {
    id: 'book-kahin-1952-cornell',
    title: 'Nationalism and Revolution in Indonesia',
    subtitle: 'Classic Eyewitness & Scholarly History',
    author: 'George McTurnan Kahin',
    publisher: 'Cornell University Press',
    city: 'Ithaca, New York',
    country: 'United States',
    scope: 'foreign',
    category: 'scholarship',
    language: 'en',
    year: 1952,
    editionNote: 'Foundational English-language account of the 1945–1949 revolution',
    coverPath: '/src/assets/images/book_kahin_rev_cover_1798439005136.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'persatuan-perjuangan',
    description:
      'Definitive postwar history situating Tan Malaka’s Persatuan Perjuangan coalition and Minimum Program within the high-stakes conflict between diplomacy and total armed struggle.',
  },

  // --- LOCAL PUBLISHING (Indonesian Presses & Translations) ---
  {
    id: 'book-poeze-obor-series',
    title: 'Tan Malaka, Gerakan Kiri, dan Revolusi Indonesia',
    subtitle: 'Seri Lengkap Jilid 1–5 (1945–2007)',
    author: 'Harry A. Poeze',
    publisher: 'Yayasan Pustaka Obor Indonesia & KITLV-Jakarta',
    city: 'Jakarta',
    country: 'Indonesia',
    scope: 'local',
    category: 'biography',
    language: 'id',
    year: 2008,
    isbn: '978-979-461-697-0',
    volumes: '5 Volumes (Vol. 1–5)',
    editionNote: 'Vol. 1: 978-979-461-697-0 · Vol. 2: 978-979-461-730-4 · Vol. 3: 978-979-461-757-1 · Vol. 4: 978-979-461-725-0',
    coverPath: '/src/assets/images/book_poeze_2007_cover_1798438989749.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'legacy-memory',
    sourceUrl: 'https://obor.or.id/',
    description:
      'Comprehensive five-volume Indonesian edition of Poeze’s monumental research covering August 1945 through 2007, culminating in the rediscovery of Tan Malaka’s grave and historical rehabilitation.',
  },
  {
    id: 'book-tempo-kpg-2010',
    title: 'Tan Malaka: Bapak Republik yang Dilupakan',
    subtitle: 'Seri Buku Tempo — Tokoh',
    author: 'Tim Buku Tempo',
    publisher: 'Kepustakaan Populer Gramedia (KPG)',
    city: 'Jakarta',
    country: 'Indonesia',
    scope: 'local',
    category: 'biography',
    language: 'id',
    year: 2010,
    isbn: '978-602-424-114-8',
    editionNote: 'Reissued edition (2022); originally 2010',
    coverPath: '/src/assets/images/book_tempo_kpg_cover_1798438989724.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'legacy-memory',
    description:
      'Widely read Indonesian investigative biography reintroducing Tan Malaka to a new generation of readers—tracing his exile aliases, political clashes, and mysterious final days in Kediri.',
  },
  {
    id: 'book-jarvis-suara-kb',
    title: 'Suara Tan Malaka: Dari Penjara ke Penjara',
    subtitle: 'Critical Study & Introduction to the Memoir',
    author: 'Helen Jarvis',
    publisher: 'Komunitas Bambu',
    city: 'Depok',
    country: 'Indonesia',
    scope: 'local',
    category: 'scholarship',
    language: 'id',
    year: 2020,
    isbn: '978-623-7357-22-3',
    coverPath: '/src/assets/images/book_suara_jarvis_cover_1798439006669.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'penjara-gerpolek',
    sourceUrl: 'https://komunitasbambu.id/',
    description:
      'Accessible Indonesian study unpacking how Helen Jarvis edited, translated, and verified Tan Malaka’s three-volume prison autobiography across international archives.',
  },
  {
    id: 'book-mrazek-semesta',
    title: 'Semesta Tan Malaka',
    subtitle: "Tan Malaka: A Political Personality's Structure of Experience",
    author: 'Rudolf Mrázek',
    publisher: 'Mata Bangsa (Indonesian ed. of Cornell Indonesia No. 14, 1972)',
    city: 'Yogyakarta',
    country: 'Indonesia',
    scope: 'local',
    category: 'scholarship',
    language: 'id',
    year: 2005,
    isbn: '978-979-9471-39-0',
    coverPath: '/src/assets/images/book_mrazek_semesta_cover_1798439008495.jpg',
    coverKind: 'editorial-plate',
    clusterId: 'madilog-bayah',
    description:
      'Influential intellectual portrait analyzing the interplay of Minangkabau tradition, Islamic schooling, Western rationalism, and exile in Tan Malaka’s worldview and Madilog.',
  },
];
