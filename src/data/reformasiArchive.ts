import { TAN_MALAKA_COMPANIONS } from './tanMalakaCompanions';
import { TAN_MALAKA_PLATES } from './tanMalakaPlates';

export type LayoutMode = 'archive' | 'machine' | 'timeline';
export type RenderStyle = 'spatial' | 'particles';

export type ProceduralMotif =
  | 'barricade'
  | 'wayang'
  | 'fist'
  | 'dome'
  | 'candle'
  | 'banner'
  | 'stencil'
  | 'rice'
  | 'megaphone'
  | 'type'
  | 'puppet'
  | 'umbrella';

export interface TimelineMilestone {
  year: number;
  label: string;
  labelId?: string;
  context: string;
  contextId?: string;
}

export interface ArchiveProfile {
  siteTitle: string;
  subtitleEn: string;
  subtitleId: string;
  curatorName: string;
  sourceCreditEn: string;
  sourceCreditId: string;
  aboutLeadEn: string;
  aboutLeadId: string;
  aboutBodyEn: string;
  aboutBodyId: string;
  spanStart: number;
  spanEnd: number;
  defaultYear: number;
  milestones: TimelineMilestone[];
}

export interface StrainCluster {
  id: string;
  index: number;
  archiveLabel: string;
  archiveTitle: string;
  machineLabel: string;
  sheetCount: number;
  datedCount: number;
  undatedCount: number;
  peakYear: number;
  originCity: string;
  summary: string;
  taxonomyDivergence: string;
  radius: number;
  positions: {
    archive: [number, number, number];
    machine: [number, number, number];
    timeline: [number, number, number];
  };
  persistenceCurve: Record<number, number>;
  connections: string[];
  atlasTileRange: [number, number];
}

export interface ArchivePlate {
  id: string;
  clusterId: string;
  catalogCode: string;
  title: string;
  sloganId: string;
  sloganEn: string;
  year: number | null;
  month?: number | null;
  dated: boolean;
  city: string;
  collective: string;
  medium: string;
  dimensions: string;
  repository: string;
  rightsUri?: string;
  sourceUrl?: string;
  description: string;
  imagePath?: string;
  proceduralMotif: ProceduralMotif;
  accentInk: 'crimson' | 'vermilion' | 'ochre' | 'charcoal';
}

export interface RightsPreset {
  code: string;
  uri: string;
  labelEn: string;
  labelId: string;
}

export const MONTH_NAMES_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

export const MONTH_NAMES_SHORT_EN = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

export const MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
] as const;

export const MONTH_NAMES_SHORT_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
] as const;

export const RIGHTS_PRESETS: RightsPreset[] = [
  {
    code: 'PDM-1.0',
    uri: 'https://creativecommons.org/publicdomain/mark/1.0/',
    labelEn: 'Public Domain Mark 1.0',
    labelId: 'Tanda Domain Publik 1.0',
  },
  {
    code: 'CC0-1.0',
    uri: 'https://creativecommons.org/publicdomain/zero/1.0/',
    labelEn: 'CC0 1.0 Universal Public Domain Dedication',
    labelId: 'Dedikasi Domain Publik Universal CC0 1.0',
  },
  {
    code: 'CC-BY-4.0',
    uri: 'https://creativecommons.org/licenses/by/4.0/',
    labelEn: 'Creative Commons Attribution 4.0',
    labelId: 'Creative Commons Atribusi 4.0',
  },
  {
    code: 'CC-BY-SA-4.0',
    uri: 'https://creativecommons.org/licenses/by-sa/4.0/',
    labelEn: 'Creative Commons Attribution-ShareAlike 4.0',
    labelId: 'Creative Commons Atribusi-BerbagiSerupa 4.0',
  },
  {
    code: 'CC-BY-SA-3.0',
    uri: 'https://creativecommons.org/licenses/by-sa/3.0/',
    labelEn: 'Creative Commons Attribution-ShareAlike 3.0',
    labelId: 'Creative Commons Atribusi-BerbagiSerupa 3.0',
  },
  {
    code: 'NoC-OKLR',
    uri: 'https://rightsstatements.org/page/NoC-OKLR/1.0/',
    labelEn: 'No Copyright - Other Known Legal Restrictions',
    labelId: 'Tanpa Hak Cipta - Pembatasan Hukum Lain',
  },
  {
    code: 'UND',
    uri: 'https://rightsstatements.org/page/UND/1.0/',
    labelEn: 'Copyright Undetermined',
    labelId: 'Hak Cipta Belum Ditentukan',
  },
  {
    code: 'InC',
    uri: 'https://rightsstatements.org/page/InC/1.0/',
    labelEn: 'In Copyright',
    labelId: 'Dilindungi Hak Cipta',
  },
];

export function getSafeExternalUrl(raw?: string | null): string | undefined {
  if (!raw || typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function inferDefaultRightsUri(repository = ""): string {
  const lower = repository.toLowerCase();
  if (lower.includes('cc-by-sa') || lower.includes('sharealike')) {
    return 'https://creativecommons.org/licenses/by-sa/4.0/';
  }
  if (lower.includes('cc0') || lower.includes('nationaal archief') || lower.includes('rijksmuseum')) {
    return 'https://creativecommons.org/publicdomain/zero/1.0/';
  }
  if (lower.includes('cc-by') || lower.includes('kitlv') || lower.includes('leiden')) {
    return 'https://creativecommons.org/licenses/by/4.0/';
  }
  return 'https://creativecommons.org/publicdomain/mark/1.0/';
}

export function getRightsPresetInfo(
  rightsUri?: string | null,
  repository?: string
): RightsPreset & { isPreset: boolean } {
  const candidate = getSafeExternalUrl(rightsUri) ?? inferDefaultRightsUri(repository);
  const exact = RIGHTS_PRESETS.find((p) => p.uri === candidate);
  if (exact) return { ...exact, isPreset: true };
  const lower = candidate.toLowerCase();
  if (lower.includes('publicdomain/zero')) return { ...RIGHTS_PRESETS[1], isPreset: true };
  if (lower.includes('by-sa/3')) return { ...RIGHTS_PRESETS[4], isPreset: true };
  if (lower.includes('by-sa')) return { ...RIGHTS_PRESETS[3], isPreset: true };
  if (lower.includes('licenses/by')) return { ...RIGHTS_PRESETS[2], isPreset: true };
  if (lower.includes('publicdomain/mark')) return { ...RIGHTS_PRESETS[0], isPreset: true };
  if (lower.includes('noc-oklr')) return { ...RIGHTS_PRESETS[5], isPreset: true };
  if (lower.includes('/inc/')) return { ...RIGHTS_PRESETS[7], isPreset: true };
  return {
    code: 'RIGHTS',
    uri: candidate,
    labelEn: 'Archive Rights Statement',
    labelId: 'Pernyataan Hak Arsip',
    isPreset: false,
  };
}

export function formatPlatePublishDate(
  plate: { year?: number | null; month?: number | null; dated?: boolean },
  locale: 'en' | 'id' = 'en',
  short = false
): string {
  const hasYear = typeof plate.year === "number" && Number.isFinite(plate.year);
  const hasMonth =
    typeof plate.month === "number" &&
    Number.isInteger(plate.month) &&
    plate.month >= 1 &&
    plate.month <= 12;
  const monthNames = short
    ? locale === 'id' ? MONTH_NAMES_SHORT_ID : MONTH_NAMES_SHORT_EN
    : locale === 'id' ? MONTH_NAMES_ID : MONTH_NAMES_EN;
  if (hasYear && hasMonth) {
    return `${monthNames[plate.month! - 1]} ${plate.year}`;
  }
  if (hasYear) {
    return plate.dated === false ? `c. ${plate.year}` : String(plate.year);
  }
  if (hasMonth) {
    return monthNames[plate.month! - 1];
  }
  return locale === 'id' ? 'Tanpa tanggal' : 'Undated';
}

export function formatPlateEdtfDate(plate: {
  year?: number | null;
  month?: number | null;
  dated?: boolean;
}): string {
  const hasYear = typeof plate.year === "number" && Number.isFinite(plate.year);
  const hasMonth =
    typeof plate.month === "number" &&
    Number.isInteger(plate.month) &&
    plate.month >= 1 &&
    plate.month <= 12;
  const approx = plate.dated === false ? "~" : "";
  if (hasYear && hasMonth) {
    return `${plate.year}-${String(plate.month).padStart(2, "0")}${approx}`;
  }
  if (hasYear) {
    return `${plate.year}${approx}`;
  }
  if (hasMonth) {
    return `XXXX-${String(plate.month).padStart(2, "0")}${approx}`;
  }
  return "XXXX";
}

export function getClusterPersistenceAtYear(cluster: StrainCluster, year: number): number {
  const entries = Object.entries(cluster.persistenceCurve)
    .map(([k, v]) => [Number(k), Number(v)] as [number, number])
    .filter(([k, v]) => Number.isFinite(k) && Number.isFinite(v))
    .sort((a, b) => a[0] - b[0]);
  if (entries.length === 0) return 0.5;
  if (year <= entries[0][0]) return entries[0][1];
  if (year >= entries[entries.length - 1][0]) return entries[entries.length - 1][1];
  for (let i = 0; i < entries.length - 1; i++) {
    const [y0, v0] = entries[i];
    const [y1, v1] = entries[i + 1];
    if (year >= y0 && year <= y1) {
      const t = y1 === y0 ? 0 : (year - y0) / (y1 - y0);
      return v0 + (v1 - v0) * t;
    }
  }
  return 0.5;
}

export function getNearestMilestone(
  year: number,
  milestones: TimelineMilestone[] = TIMELINE_MILESTONES
): TimelineMilestone {
  const list = milestones.length > 0 ? milestones : TIMELINE_MILESTONES;
  let best = list[0];
  let bestDist = Math.abs(year - best.year);
  for (let i = 1; i < list.length; i++) {
    const d = Math.abs(year - list[i].year);
    if (d < bestDist || (d === bestDist && list[i].year <= year)) {
      best = list[i];
      bestDist = d;
    }
  }
  return best;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    "year": 1897,
    "label": "Born in Pandan Gadang, Suliki",
    "labelId": "Kelahiran di Pandan Gadang, Suliki",
    "context": "Sutan Ibrahim is born in Minangkabau, West Sumatra—later invested with the clan title Datuk Tan Malaka.",
    "contextId": "Sutan Ibrahim lahir di Minangkabau, Sumatra Barat—kelak menerima gelar adat Datuk Tan Malaka."
  },
  {
    "year": 1908,
    "label": "Kweekschool Fort de Kock",
    "labelId": "Kweekschool Fort de Kock",
    "context": "Enters the teacher training college in Bukittinggi, where G. H. Horensma sponsors his passage to the Netherlands.",
    "contextId": "Masuk sekolah guru di Bukittinggi; guru Belanda G. H. Horensma mendukung keberangkatannya ke Belanda."
  },
  {
    "year": 1913,
    "label": "Rijkskweekschool Haarlem",
    "labelId": "Rijkskweekschool Haarlem",
    "context": "Studies in Haarlem (1913–1919), encountering European philosophy, harsh northern winters, and the 1917 Russian Revolution.",
    "contextId": "Menempuh studi di Haarlem (1913–1919), berkenalan dengan filsafat Eropa, musim dingin keras, dan Revolusi Rusia 1917."
  },
  {
    "year": 1919,
    "label": "Deli Plantation School",
    "labelId": "Sekolah Perkebunan Deli",
    "context": "Teaches children of indentured coolies at Senembah Maatschappij in East Sumatra, witnessing colonial labor exploitation firsthand.",
    "contextId": "Mengajar anak-anak kuli kontrak di Senembah Maatschappij, Sumatra Timur, menyaksikan langsung ketimpangan kolonial."
  },
  {
    "year": 1921,
    "label": "Sekolah SI Semarang & PKI Chair",
    "labelId": "Sekolah SI Semarang & Ketua PKI",
    "context": "Establishes the first Sekolah Sarekat Islam in Semarang, publishes “SI Semarang dan Onderwijs”, and is elected PKI chairman in December 1921.",
    "contextId": "Mendirikan Sekolah Sarekat Islam pertama di Semarang, menulis “SI Semarang dan Onderwijs”, dan terpilih sebagai Ketua PKI Desember 1921."
  },
  {
    "year": 1922,
    "label": "Exile & 4th Comintern Congress",
    "labelId": "Pengasingan & Kongres IV Komintern",
    "context": "Expelled from the Indies, travels via Berlin to Moscow, and addresses the 4th Comintern Congress advocating anti-colonial Islamic-socialist solidarity.",
    "contextId": "Diusir dari Hindia Belanda, bergerak via Berlin ke Moskow, dan berpidato di Kongres IV Komintern tentang solidaritas Islam-sosialis antikolonial."
  },
  {
    "year": 1925,
    "label": "Naar de Republiek Indonesia (Canton)",
    "labelId": "Naar de Republiek Indonesia (Kanton)",
    "context": "Publishes “Naar de ‘Republiek-Indonesia’” in Canton (April 1925)—the earliest printed blueprint for an independent Indonesian republic.",
    "contextId": "Menerbitkan “Naar de ‘Republiek-Indonesia’” di Kanton (April 1925)—cetak biru tertulis paling awal mengenai republik merdeka."
  },
  {
    "year": 1927,
    "label": "Manila Trial & Founding of PARI",
    "labelId": "Sidang Manila & Pendirian PARI",
    "context": "Co-founds Partai Republik Indonesia (PARI) in Bangkok (June 1927) and stands trial in Manila under the alias Elias Fuentes in August 1927.",
    "contextId": "Ikut mendirikan Partai Republik Indonesia (PARI) di Bangkok (Juni 1927) dan disidangkan di Manila dengan samaran Elias Fuentes pada Agustus 1927."
  },
  {
    "year": 1932,
    "label": "Hong Kong Arrest & China Underground",
    "labelId": "Penangkapan Hong Kong & Jejaring Tiongkok",
    "context": "After years in Amoy and Shanghai under aliases (Ong Song Lee, Cheung Kun Tat), arrested in Hong Kong in October 1932 and photographed for colonial dossiers.",
    "contextId": "Usai bergerak di Amoy dan Shanghai memakai nama samaran (Ong Song Lee, Cheung Kun Tat), ditangkap di Hong Kong Oktober 1932."
  },
  {
    "year": 1942,
    "label": "Return & Madilog in Rawajati",
    "labelId": "Kepulangan & Madilog di Rawajati",
    "context": "Crosses back from Malaya after 20 years in exile and drafts “Madilog” (Materialisme, Dialektika, Logika) incognito as Iljas Hussein in Jakarta.",
    "contextId": "Kembali dari Malaya setelah 20 tahun di pengasingan dan menulis “Madilog” secara menyamar sebagai Iljas Hussein di Rawajati, Jakarta."
  },
  {
    "year": 1943,
    "label": "Bayah Coal Mines & Romusha",
    "labelId": "Tambang Batu Bara Bayah & Romusha",
    "context": "Works as a clerk in South Banten’s Bayah coal mines (1943–1945), witnessing forced labor and building quiet links with Indonesian youth.",
    "contextId": "Bekerja sebagai juru tulis di tambang batu bara Bayah, Banten Selatan (1943–1945), menyaksikan kerja paksa romusha dan menjalin kontak pemuda."
  },
  {
    "year": 1945,
    "label": "Proclamation & Return to Politics",
    "labelId": "Proklamasi & Kembali ke Arena Politik",
    "context": "Following the 17 August 1945 Proclamation, Tan Malaka re-emerges publicly in Jakarta, Surabaya, and Central Java advocating full independence.",
    "contextId": "Pasca Proklamasi 17 Agustus 1945, Tan Malaka muncul kembali di Jakarta, Surabaya, dan Jawa Tengah menyerukan kemerdekaan penuh."
  },
  {
    "year": 1946,
    "label": "Persatuan Perjuangan & Arrest",
    "labelId": "Persatuan Perjuangan & Penahanan",
    "context": "Unites over 140 organizations behind the “100% Merdeka” Minimum Program before being arrested in Madiun/Solo in March 1946.",
    "contextId": "Menghimpun lebih dari 140 organisasi lewat Program Minimum “Merdeka 100%” sebelum ditahan pada Maret 1946."
  },
  {
    "year": 1948,
    "label": "Dari Penjara ke Penjara & Gerpolek",
    "labelId": "Dari Penjara ke Penjara & Gerpolek",
    "context": "Releases his wartime autobiography and publishes “Gerpolek” (Gerilya, Politik, Ekonomi) as Dutch Operation Kraai looms in December 1948.",
    "contextId": "Merampungkan otobiografi tiga jilid dan menerbitkan “Gerpolek” (Gerilya, Politik, Ekonomi) menjelang Agresi Militer II Desember 1948."
  },
  {
    "year": 1949,
    "label": "Final Guerrilla & Selopanggung",
    "labelId": "Gerilya Terakhir & Selopanggung",
    "context": "Leads anti-compromise guerrilla mobilization in East Java until his capture and execution near Kediri on 21 February 1949.",
    "contextId": "Memimpin mobilisasi gerilya tanpa kompromi di Jawa Timur hingga ditangkap dan dieksekusi di Selopanggung, Kediri, 21 Februari 1949."
  },
  {
    "year": 1963,
    "label": "National Hero Decree (Keppres 53/1963)",
    "labelId": "Pahlawan Nasional (Keppres 53/1963)",
    "context": "President Sukarno posthumously designates Tan Malaka a National Hero of Indonesia on 28 March 1963, anchoring decades of archival memory.",
    "contextId": "Presiden Soekarno menetapkan Tan Malaka secara anumerta sebagai Pahlawan Nasional Indonesia pada 28 Maret 1963."
  }
];

export const DEFAULT_ARCHIVE_PROFILE: ArchiveProfile = {
  "siteTitle": "SPORA MALAKA",
  "subtitleEn": "Tan Malaka 1897–1963 archival constellation & exile map",
  "subtitleId": "Konstelasi arsip & peta pengasingan Tan Malaka 1897–1963",
  "curatorName": "Adnuri Mohamidi",
  "sourceCreditEn": "Public Domain, CC0, CC BY & CC BY-SA: Wikimedia Commons (Category:Tan Malaka), Leiden University Libraries (KITLV/UBL), Nationaal Archief, Rijksmuseum & IWM",
  "sourceCreditId": "Domain Publik, CC0, CC BY & CC BY-SA: Wikimedia Commons (Category:Tan Malaka), Perpustakaan Universitas Leiden (KITLV/UBL), Nationaal Archief, Rijksmuseum & IWM",
  "aboutLeadEn": "SPORA MALAKA maps the writings, pamphlets, photographs, aliases, and 20-year exile route of Sutan Ibrahim gelar Datuk Tan Malaka (1897–1949)—linking his earliest Minangkabau schooling and Haarlem studies to Canton, Manila, Shanghai, Bayah, and the 1945–1949 Indonesian Revolution.",
  "aboutLeadId": "SPORA MALAKA memetakan tulisan, pamflet, foto sejarah, nama samaran, serta jalur pengasingan 20 tahun Sutan Ibrahim gelar Datuk Tan Malaka (1897–1949)—menghubungkan masa pendidikan Minangkabau dan Haarlem hingga Kanton, Manila, Shanghai, Bayah, serta Revolusi Indonesia 1945–1949.",
  "aboutBodyEn": "Curated from 58 verified primary Tan Malaka & historical-context scans alongside 48 revolutionary companion works (1945–1949) drawn from Wikimedia Commons, Leiden University Libraries (KITLV/UBL), Nationaal Archief, Rijksmuseum Amsterdam, and the Imperial War Museum. Use the Map button in the bottom dock to trace his full chronological journey.",
  "aboutBodyId": "Dikurasi dari 58 pindaian primer & konteks historis Tan Malaka yang terverifikasi bersama 48 karya pendamping masa Revolusi (1945–1949) dari Wikimedia Commons, Perpustakaan Universitas Leiden (KITLV/UBL), Nationaal Archief, Rijksmuseum Amsterdam, dan Imperial War Museum. Gunakan tombol Peta di bilah bawah untuk menelusuri rute perjalanan kronologisnya.",
  "spanStart": 1897,
  "spanEnd": 1963,
  "defaultYear": 1945,
  "milestones": TIMELINE_MILESTONES
};

export const STRAIN_CLUSTERS: StrainCluster[] = [
  {
    "id": "minangkabau-haarlem",
    "index": 1,
    "archiveLabel": "MINANGKABAU & HAARLEM",
    "archiveTitle": "Origins, Fort de Kock & Dutch Years (1897–1919)",
    "machineLabel": "portrait & architecture photo",
    "sheetCount": 9,
    "datedCount": 8,
    "undatedCount": 1,
    "peakYear": 1913,
    "originCity": "Suliki / Haarlem",
    "summary": "From Pandan Gadang and the Kweekschool in Fort de Kock to the Rijkskweekschool in Haarlem—where colonial schooling collided with European philosophy and the 1917 Russian Revolution.",
    "taxonomyDivergence": "Computer vision sorts rumah gadang facades and Dutch school buildings into separate architectural folders, erasing the biographical arc linking a Minangkabau student to European radicalism.",
    "radius": 1.56,
    "positions": {
      "archive": [
        -3.8,
        1.9,
        1.2
      ],
      "machine": [
        -3.2,
        2.4,
        1.4
      ],
      "timeline": [
        -4.8,
        1.2,
        0.8
      ]
    },
    "persistenceCurve": {
      "1897": 0.9,
      "1908": 0.96,
      "1913": 1,
      "1919": 0.8,
      "1925": 0.3,
      "1932": 0.2,
      "1942": 0.24,
      "1945": 0.25,
      "1949": 0.22,
      "1963": 0.45
    },
    "connections": [
      "deli-semarang",
      "legacy-memory"
    ],
    "atlasTileRange": [
      0,
      9
    ]
  },
  {
    "id": "deli-semarang",
    "index": 2,
    "archiveLabel": "DELI & SEMARANG",
    "archiveTitle": "Plantation Schools, Sarekat Islam & PKI (1919–1922)",
    "machineLabel": "printed pamphlet & crowd",
    "sheetCount": 10,
    "datedCount": 10,
    "undatedCount": 0,
    "peakYear": 1921,
    "originCity": "Deli / Semarang",
    "summary": "Teaching coolie children in East Sumatra radicalized Tan Malaka into founding Sekolah Sarekat Islam in Semarang, publishing “SI Semarang dan Onderwijs” and “Sovjet atau Parlement?”, and chairing the early PKI.",
    "taxonomyDivergence": "Vision models group early Dutch-Malay pamphlets together with commercial manuals, overlooking the urgent pedagogical revolution of alternative anti-colonial classrooms.",
    "radius": 1.6,
    "positions": {
      "archive": [
        -1.8,
        2.5,
        -1.1
      ],
      "machine": [
        -1.1,
        -1.8,
        1.9
      ],
      "timeline": [
        -3.4,
        -0.8,
        -1
      ]
    },
    "persistenceCurve": {
      "1897": 0.18,
      "1908": 0.22,
      "1913": 0.38,
      "1919": 0.92,
      "1921": 1,
      "1922": 0.88,
      "1927": 0.34,
      "1942": 0.28,
      "1945": 0.35,
      "1963": 0.3
    },
    "connections": [
      "minangkabau-haarlem",
      "naar-de-republiek",
      "madilog-bayah"
    ],
    "atlasTileRange": [
      9,
      19
    ]
  },
  {
    "id": "naar-de-republiek",
    "index": 3,
    "archiveLabel": "NAAR DE REPUBLIEK",
    "archiveTitle": "Comintern, Canton & Early Blueprints (1922–1927)",
    "machineLabel": "book cover & manifesto scan",
    "sheetCount": 14,
    "datedCount": 13,
    "undatedCount": 1,
    "peakYear": 1925,
    "originCity": "Moscow / Canton",
    "summary": "Expelled from the Indies, Tan Malaka addressed the 4th Comintern Congress in Moscow and wrote “Naar de ‘Republiek-Indonesia’” (1925) and “Massa Actie” (1926)—the earliest printed blueprints for an Indonesian republic.",
    "taxonomyDivergence": "Algorithms isolate worn book covers from congress photographs, splitting the conceptual genesis of the word “Republik Indonesia” across incompatible visual buckets.",
    "radius": 1.72,
    "positions": {
      "archive": [
        -2.4,
        -1.6,
        -1.2
      ],
      "machine": [
        1.4,
        -2.3,
        -0.9
      ],
      "timeline": [
        -2,
        1.5,
        1.1
      ]
    },
    "persistenceCurve": {
      "1897": 0.15,
      "1919": 0.34,
      "1922": 0.9,
      "1925": 1,
      "1926": 0.94,
      "1927": 0.72,
      "1932": 0.4,
      "1945": 0.76,
      "1948": 0.58,
      "1963": 0.52
    },
    "connections": [
      "deli-semarang",
      "exile-alias-network",
      "persatuan-perjuangan"
    ],
    "atlasTileRange": [
      19,
      33
    ]
  },
  {
    "id": "exile-alias-network",
    "index": 4,
    "archiveLabel": "EXILE & ALIASES",
    "archiveTitle": "Manila, Bangkok, Amoy, Shanghai & Hong Kong (1925–1942)",
    "machineLabel": "mugshot & harbor street",
    "sheetCount": 8,
    "datedCount": 6,
    "undatedCount": 2,
    "peakYear": 1932,
    "originCity": "Manila / Hong Kong",
    "summary": "Operating under aliases—Elias Fuentes, Hasan Gozali, Ong Song Lee, Cheung Kun Tat, Tan Ho Seng—he co-founded PARI in Bangkok (1927), faced trial in Manila, and evaded British, Dutch, and French police across East and Southeast Asia.",
    "taxonomyDivergence": "Facial-recognition classifiers cluster colonial mugshots apart from treaty-port street scenes, obscuring how transnational surveillance actually tracked a single fugitive thinker.",
    "radius": 1.54,
    "positions": {
      "archive": [
        0.2,
        1.1,
        2.3
      ],
      "machine": [
        -3.4,
        -0.6,
        -1.5
      ],
      "timeline": [
        -0.6,
        -1.6,
        1.5
      ]
    },
    "persistenceCurve": {
      "1897": 0.15,
      "1922": 0.44,
      "1925": 0.78,
      "1927": 0.96,
      "1931": 0.88,
      "1932": 1,
      "1937": 0.74,
      "1942": 0.62,
      "1949": 0.25,
      "1963": 0.3
    },
    "connections": [
      "naar-de-republiek",
      "madilog-bayah"
    ],
    "atlasTileRange": [
      33,
      41
    ]
  },
  {
    "id": "madilog-bayah",
    "index": 5,
    "archiveLabel": "MADILOG & BAYAH",
    "archiveTitle": "Rawajati Philosophy & Romusha Witness (1942–1945)",
    "machineLabel": "typeface cover & labor scene",
    "sheetCount": 11,
    "datedCount": 9,
    "undatedCount": 2,
    "peakYear": 1943,
    "originCity": "Jakarta / Bayah",
    "summary": "Returning incognito as Iljas Hussein, Tan Malaka wrote “Madilog” (Materialisme, Dialektika, Logika) in Rawajati before working at the Bayah coal mines, witnessing forced labor up to the August 1945 Proclamation.",
    "taxonomyDivergence": "Automated tagging places abstract book typography beside modern trade paperback covers, disconnecting philosophical rigor from the wartime scarcity and romusha camps that shaped it.",
    "radius": 1.66,
    "positions": {
      "archive": [
        1.1,
        -2.1,
        1.7
      ],
      "machine": [
        2.6,
        -1.4,
        1.6
      ],
      "timeline": [
        0.8,
        1.4,
        -1.2
      ]
    },
    "persistenceCurve": {
      "1897": 0.15,
      "1932": 0.22,
      "1942": 0.96,
      "1943": 1,
      "1945": 0.95,
      "1946": 0.72,
      "1949": 0.56,
      "1963": 0.68
    },
    "connections": [
      "deli-semarang",
      "exile-alias-network",
      "persatuan-perjuangan"
    ],
    "atlasTileRange": [
      41,
      52
    ]
  },
  {
    "id": "persatuan-perjuangan",
    "index": 6,
    "archiveLabel": "PERSATUAN PERJUANGAN",
    "archiveTitle": "100% Merdeka & Revolutionary Front (1945–1946)",
    "machineLabel": "rally banner & poster text",
    "sheetCount": 18,
    "datedCount": 14,
    "undatedCount": 4,
    "peakYear": 1946,
    "originCity": "Purwokerto / Solo",
    "summary": "After the Proclamation, Tan Malaka rallied over 140 organizations into Persatuan Perjuangan behind a Minimum Program demanding full independence without colonial negotiations, framed by fierce street posters and wall slogans.",
    "taxonomyDivergence": "OCR separates English wall graffiti in Surabaya from Indonesian rally broadsides in Solo, masking their shared demand for immediate, unconditional sovereignty.",
    "radius": 1.82,
    "positions": {
      "archive": [
        2.9,
        1.8,
        0.8
      ],
      "machine": [
        0.8,
        2.5,
        1.3
      ],
      "timeline": [
        2.1,
        -0.5,
        1.2
      ]
    },
    "persistenceCurve": {
      "1897": 0.15,
      "1925": 0.42,
      "1945": 0.96,
      "1946": 1,
      "1947": 0.82,
      "1948": 0.65,
      "1949": 0.54,
      "1963": 0.48
    },
    "connections": [
      "naar-de-republiek",
      "madilog-bayah",
      "penjara-gerpolek"
    ],
    "atlasTileRange": [
      52,
      70
    ]
  },
  {
    "id": "penjara-gerpolek",
    "index": 7,
    "archiveLabel": "PENJARA & GERPOLEK",
    "archiveTitle": "Imprisonment, Guerrilla Theory & 1949 (1946–1949)",
    "machineLabel": "military field photo & print",
    "sheetCount": 19,
    "datedCount": 17,
    "undatedCount": 2,
    "peakYear": 1948,
    "originCity": "Madiun / Kediri",
    "summary": "Held across Republican prisons (1946–1948), Tan Malaka completed “Dari Penjara ke Penjara” and “Gerpolek” before leading East Java guerrilla resistance until his execution at Selopanggung on 21 February 1949.",
    "taxonomyDivergence": "Military photo tags treat Dutch field negatives and Republican guerrilla tracts as identical war reportage, blurring the political rift between diplomacy and total guerrilla defense.",
    "radius": 1.86,
    "positions": {
      "archive": [
        3.6,
        -1.2,
        -1.5
      ],
      "machine": [
        3.4,
        1.1,
        -1.4
      ],
      "timeline": [
        3.4,
        1.2,
        -0.7
      ]
    },
    "persistenceCurve": {
      "1897": 0.15,
      "1945": 0.48,
      "1946": 0.84,
      "1947": 0.9,
      "1948": 1,
      "1949": 0.98,
      "1963": 0.6
    },
    "connections": [
      "persatuan-perjuangan",
      "legacy-memory"
    ],
    "atlasTileRange": [
      70,
      89
    ]
  },
  {
    "id": "legacy-memory",
    "index": 8,
    "archiveLabel": "LEGACY & MEMORY",
    "archiveTitle": "National Hero Decree & Living Archives (1949–1963)",
    "machineLabel": "monument, stamp & document",
    "sheetCount": 17,
    "datedCount": 16,
    "undatedCount": 1,
    "peakYear": 1963,
    "originCity": "Jakarta / Pandan Gadang",
    "summary": "From the 1949 sovereignty transition to Sukarno’s 1963 National Hero decree (Keppres 53/1963) and later reprints, Tan Malaka’s texts persisted across underground study circles, museums, and open digital archives.",
    "taxonomyDivergence": "Visual similarity splits commemorative stamps, museum plaques, and archival decrees into unrelated folders, missing the long afterlife of suppressed political philosophy.",
    "radius": 1.78,
    "positions": {
      "archive": [
        -0.2,
        0.2,
        -2.9
      ],
      "machine": [
        -0.5,
        0.2,
        -2.8
      ],
      "timeline": [
        4.8,
        -1,
        0.4
      ]
    },
    "persistenceCurve": {
      "1897": 0.2,
      "1925": 0.28,
      "1945": 0.56,
      "1949": 0.86,
      "1950": 0.78,
      "1963": 1
    },
    "connections": [
      "minangkabau-haarlem",
      "penjara-gerpolek"
    ],
    "atlasTileRange": [
      89,
      106
    ]
  }
];

export const ARCHIVE_PLATES: ArchivePlate[] = [
  ...TAN_MALAKA_PLATES,
  ...TAN_MALAKA_COMPANIONS,
];

export const ARCHIVE_SUMMARY = {
  clusterCount: STRAIN_CLUSTERS.length,
  totalSheets: ARCHIVE_PLATES.length,
  datedSheets: ARCHIVE_PLATES.filter((p) => p.dated).length,
  undatedSheets: ARCHIVE_PLATES.filter((p) => !p.dated).length,
  spanStart: DEFAULT_ARCHIVE_PROFILE.spanStart,
  spanEnd: DEFAULT_ARCHIVE_PROFILE.spanEnd,
  sourceCredit: DEFAULT_ARCHIVE_PROFILE.sourceCreditEn,
};

export function buildBlankMalakaClusters(spanStart: number, spanEnd: number): StrainCluster[] {
  const span = Math.max(1, spanEnd - spanStart);
  return STRAIN_CLUSTERS.map((c) => {
    const peakYear = Math.min(spanEnd, Math.max(spanStart, c.peakYear));
    const norm = Math.max(0, Math.min(1, (peakYear - spanStart) / span));
    return {
      ...c,
      sheetCount: 0,
      datedCount: 0,
      undatedCount: 0,
      peakYear,
      positions: {
        archive: [...c.positions.archive] as [number, number, number],
        machine: [...c.positions.machine] as [number, number, number],
        timeline: [Number((-5 + norm * 10).toFixed(2)), c.positions.timeline[1], c.positions.timeline[2]],
      },
      persistenceCurve: { ...c.persistenceCurve },
      connections: [...c.connections],
      atlasTileRange: [...c.atlasTileRange] as [number, number],
    };
  });
}
