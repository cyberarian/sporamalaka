export type JourneyPhase =
  | 'formation'
  | 'labor'
  | 'exile'
  | 'occupation'
  | 'revolution'
  | 'legacy';

export interface JourneyStop {
  id: string;
  order: number;
  city: string;
  country: string;
  historicalName?: string;
  alias?: string;
  dateLabel: string;
  lat: number;
  lng: number;
  phase: JourneyPhase;
  region: 'nusantara' | 'asia' | 'europe';
  clusterId: string;
  cityTokens: string[];
  titleEn: string;
  titleId: string;
  summaryEn: string;
  summaryId: string;
}

export const JOURNEY_PHASE_META: Record<
  JourneyPhase,
  { color: string; labelEn: string; labelId: string }
> = {
  formation: { color: '#f97316', labelEn: 'Formation', labelId: 'Pembentukan' },
  labor: { color: '#ea580c', labelEn: 'Labor & SI', labelId: 'Buruh & SI' },
  exile: { color: '#dc2626', labelEn: 'Exile & PARI', labelId: 'Pengasingan & PARI' },
  occupation: { color: '#eab308', labelEn: 'Occupation', labelId: 'Pendudukan' },
  revolution: { color: '#ef4444', labelEn: 'Revolution', labelId: 'Revolusi' },
  legacy: { color: '#e5e5e5', labelEn: 'Memory', labelId: 'Memori' },
};

export const REGION_VIEWS = {
  world: {
    center: [66, 28] as [number, number],
    scale: 290,
    labelEn: 'World Exile',
    labelId: 'Rute Pengasingan',
  },
  asia: {
    center: [108, 12] as [number, number],
    scale: 520,
    labelEn: 'East & SE Asia',
    labelId: 'Asia Timur & Tenggara',
  },
  nusantara: {
    center: [107, -4] as [number, number],
    scale: 1350,
    labelEn: 'Sumatra & Java',
    labelId: 'Sumatra & Jawa',
  },
} as const;

export const TAN_MALAKA_JOURNEY: JourneyStop[] = [
  {
    id: 'suliki-1897',
    order: 1,
    city: 'Suliki',
    country: 'Dutch East Indies (Indonesia)',
    historicalName: 'Pandan Gadang, Limapuluh Kota',
    alias: 'Sutan Ibrahim',
    dateLabel: '1897–1908',
    lat: -0.03,
    lng: 100.41,
    phase: 'formation',
    region: 'nusantara',
    clusterId: 'minangkabau-haarlem',
    cityTokens: ['suliki', 'pandan gadang', 'padang', 'rumah gadang'],
    titleEn: 'Birthplace in Pandan Gadang',
    titleId: 'Tempat Lahir di Pandan Gadang',
    summaryEn:
      'Born Sutan Ibrahim in a Minangkabau rumah gadang in Pandan Gadang near Suliki, West Sumatra. Received early Islamic and village schooling before entering teacher training.',
    summaryId:
      'Lahir sebagai Sutan Ibrahim di rumah gadang Minangkabau, Pandan Gadang dekat Suliki, Sumatra Barat. Menempuh pendidikan surau dan sekolah desa sebelum masuk sekolah guru.',
  },
  {
    id: 'bukittinggi-1908',
    order: 2,
    city: 'Bukittinggi',
    country: 'Dutch East Indies (Indonesia)',
    historicalName: 'Fort de Kock',
    alias: 'Sutan Ibrahim',
    dateLabel: '1908–1913',
    lat: -0.31,
    lng: 100.37,
    phase: 'formation',
    region: 'nusantara',
    clusterId: 'minangkabau-haarlem',
    cityTokens: ['bukittinggi', 'fort de kock', 'kweekschool'],
    titleEn: 'Kweekschool Fort de Kock',
    titleId: 'Kweekschool Fort de Kock',
    summaryEn:
      'Enrolled at the colonial teacher training college where Dutch mentor G. H. Horensma encouraged his academic discipline and helped fund his passage to the Netherlands.',
    summaryId:
      'Bersekolah di Kweekschool Fort de Kock, tempat guru Belanda G. H. Horensma mendukung kedisiplinan belajarnya serta membantu keberangkatannya ke Belanda.',
  },
  {
    id: 'haarlem-1913',
    order: 3,
    city: 'Haarlem',
    country: 'Netherlands',
    historicalName: 'Rijkskweekschool Haarlem',
    alias: 'Ibrahim Datoek Tan Malaka',
    dateLabel: '1913–1919',
    lat: 52.38,
    lng: 4.64,
    phase: 'formation',
    region: 'europe',
    clusterId: 'minangkabau-haarlem',
    cityTokens: ['haarlem', 'amsterdam', 'rijkskweekschool'],
    titleEn: 'Studies in the Netherlands',
    titleId: 'Masa Studi di Belanda',
    summaryEn:
      'Completed teacher certification in Haarlem amid harsh winters, encountering European political philosophy, Marxism, and news of the 1917 Russian Revolution.',
    summaryId:
      'Menyelesaikan pendidikan guru di Haarlem di tengah musim dingin keras sambil mempelajari filsafat politik Eropa, Marxisme, dan kabar Revolusi Rusia 1917.',
  },
  {
    id: 'deli-1919',
    order: 4,
    city: 'Tanjung Morawa (Deli)',
    country: 'Dutch East Indies (Indonesia)',
    historicalName: 'Senembah Maatschappij, East Sumatra',
    alias: 'Tan Malaka',
    dateLabel: '1919–1921',
    lat: 3.52,
    lng: 98.79,
    phase: 'labor',
    region: 'nusantara',
    clusterId: 'deli-semarang',
    cityTokens: ['deli', 'medan', 'senembah', 'morawa'],
    titleEn: 'Coolie School in Deli',
    titleId: 'Sekolah Anak Kuli di Deli',
    summaryEn:
      'Taught children of contract plantation workers in East Sumatra, confronting stark racial hierarchies and indentured labor exploitation that radicalized his politics.',
    summaryId:
      'Mengajar anak-anak kuli kontrak perkebunan di Sumatra Timur, menyaksikan langsung ketimpangan rasial dan penindasan buruh yang mempertajam sikap politiknya.',
  },
  {
    id: 'semarang-1921',
    order: 5,
    city: 'Semarang',
    country: 'Dutch East Indies (Indonesia)',
    alias: 'Tan Malaka',
    dateLabel: '1921–1922',
    lat: -6.97,
    lng: 110.42,
    phase: 'labor',
    region: 'nusantara',
    clusterId: 'deli-semarang',
    cityTokens: ['semarang', 'sinar hindia', 'sarekat islam'],
    titleEn: 'Sekolah SI & PKI Chair',
    titleId: 'Sekolah SI & Ketua PKI',
    summaryEn:
      'Founded the first Sekolah Sarekat Islam in Semarang, wrote “SI Semarang dan Onderwijs”, and was elected chairman of the PKI in December 1921 before colonial expulsion.',
    summaryId:
      'Mendirikan Sekolah Sarekat Islam pertama di Semarang, menulis “SI Semarang dan Onderwijs”, dan terpilih sebagai Ketua PKI pada Desember 1921 sebelum diusir pemerintah kolonial.',
  },
  {
    id: 'berlin-1922',
    order: 6,
    city: 'Berlin',
    country: 'Germany',
    alias: 'Tan Malaka',
    dateLabel: 'May–Oct 1922',
    lat: 52.52,
    lng: 13.4,
    phase: 'exile',
    region: 'europe',
    clusterId: 'naar-de-republiek',
    cityTokens: ['berlin', 'weimar', 'tribune'],
    titleEn: 'Weimar Transit to Moscow',
    titleId: 'Persinggahan di Berlin dalam Perjalanan ke Moskow',
    summaryEn:
      'Passed through post-war Berlin after banishment from the Indies and an unsuccessful Dutch parliamentary campaign, coordinating with European anti-colonial contacts.',
    summaryId:
      'Singgah di Berlin setelah diusir dari Hindia Belanda dan gagal dalam pemilihan parlemen di Belanda, sambil menjalin kontak dengan gerakan antikolonial Eropa.',
  },
  {
    id: 'moscow-1922',
    order: 7,
    city: 'Moscow',
    country: 'Soviet Union (Russia)',
    alias: 'Tan Malaka',
    dateLabel: '1922–1923',
    lat: 55.76,
    lng: 37.62,
    phase: 'exile',
    region: 'europe',
    clusterId: 'naar-de-republiek',
    cityTokens: ['moscow', 'moskow', 'comintern'],
    titleEn: '4th Comintern Congress',
    titleId: 'Kongres IV Komintern',
    summaryEn:
      'Addressed the Fourth Congress of the Communist International in November 1922, arguing for cooperation with Pan-Islamic anti-imperialist movements across Asia.',
    summaryId:
      'Berpidato di Kongres IV Komintern pada November 1922, membela kerja sama strategis dengan gerakan Pan-Islamisme antikolonial di Asia.',
  },
  {
    id: 'canton-1923',
    order: 8,
    city: 'Guangzhou (Canton)',
    country: 'China',
    historicalName: 'Canton',
    alias: 'T. Malacca',
    dateLabel: '1923–1925',
    lat: 23.13,
    lng: 113.26,
    phase: 'exile',
    region: 'asia',
    clusterId: 'naar-de-republiek',
    cityTokens: ['canton', 'guangzhou', 'republiek'],
    titleEn: 'Naar de Republiek Indonesia',
    titleId: 'Naar de Republiek Indonesia',
    summaryEn:
      'Served as Comintern representative for Southeast Asia and published “Naar de ‘Republiek-Indonesia’” (April 1925)—the earliest printed blueprint for an independent Indonesian republic.',
    summaryId:
      'Bertugas sebagai wakil Komintern untuk Asia Tenggara dan menerbitkan “Naar de ‘Republiek-Indonesia’” (April 1925)—cetak biru tertulis paling awal mengenai republik Indonesia merdeka.',
  },
  {
    id: 'manila-1925',
    order: 9,
    city: 'Manila',
    country: 'Philippines',
    alias: 'Elias Fuentes',
    dateLabel: '1925–1927',
    lat: 14.6,
    lng: 120.98,
    phase: 'exile',
    region: 'asia',
    clusterId: 'exile-alias-network',
    cityTokens: ['manila', 'philippines', 'fuentes'],
    titleEn: 'Manila Underground & Trial',
    titleId: 'Bawah Tanah & Sidang Manila',
    summaryEn:
      'Networked with Filipino nationalists under the alias Elias Fuentes, opposed the premature 1926 PKI revolt, and was arrested and deported from Manila in August 1927.',
    summaryId:
      'Membangun jejaring bersama nasionalis Filipina memakai samaran Elias Fuentes, menolak pemberontakan prematur 1926, lalu ditangkap dan dideportasi pada Agustus 1927.',
  },
  {
    id: 'singapore-1926',
    order: 10,
    city: 'Singapore',
    country: 'Straits Settlements (Singapore)',
    alias: 'Tan Malaka',
    dateLabel: '1926',
    lat: 1.35,
    lng: 103.82,
    phase: 'exile',
    region: 'asia',
    clusterId: 'naar-de-republiek',
    cityTokens: ['singapore', 'singapura', 'aksi massa'],
    titleEn: 'Massa Actie in Singapore',
    titleId: 'Massa Actie di Singapura',
    summaryEn:
      'Drafted “Massa Actie” (Mass Action) in Singapore while urging Indies comrades to prepare disciplined mass organization rather than isolated uprisings.',
    summaryId:
      'Menyusun “Massa Actie” di Singapura sambil menyerukan kawan-kawan di Hindia membangun organisasi massa yang disiplin ketimbang pemberontakan terisolasi.',
  },
  {
    id: 'bangkok-1927',
    order: 11,
    city: 'Bangkok',
    country: 'Siam (Thailand)',
    alias: 'Hasan Gozali',
    dateLabel: 'Jun 1927',
    lat: 13.76,
    lng: 100.5,
    phase: 'exile',
    region: 'asia',
    clusterId: 'exile-alias-network',
    cityTokens: ['bangkok', 'pari', 'siam'],
    titleEn: 'Founding of PARI',
    titleId: 'Pendirian PARI',
    summaryEn:
      'Co-founded Partai Republik Indonesia (PARI) in Bangkok alongside Djamaluddin Tamin and Soebakat to pursue an independent Indonesian revolutionary strategy.',
    summaryId:
      'Ikut mendirikan Partai Republik Indonesia (PARI) di Bangkok bersama Djamaluddin Tamin dan Soebakat untuk merumuskan strategi revolusioner Indonesia yang mandiri.',
  },
  {
    id: 'amoy-1928',
    order: 12,
    city: 'Xiamen (Amoy)',
    country: 'China',
    historicalName: 'Amoy, Fujian',
    alias: 'Ong Song Lee',
    dateLabel: '1928–1931',
    lat: 24.48,
    lng: 118.09,
    phase: 'exile',
    region: 'asia',
    clusterId: 'exile-alias-network',
    cityTokens: ['amoy', 'xiamen', 'fujian'],
    titleEn: 'Quiet Years in Amoy',
    titleId: 'Tahun-Tahun Senyap di Amoy',
    summaryEn:
      'Sheltered in southern Fujian coastal villages under the name Ong Song Lee, recovering from illness while continuing correspondence with underground PARI cells.',
    summaryId:
      'Berlindung di desa pesisir Fujian selatan dengan nama Ong Song Lee, memulihkan kesehatan sambil menjaga surat-menyurat dengan sel bawah tanah PARI.',
  },
  {
    id: 'shanghai-1931',
    order: 13,
    city: 'Shanghai',
    country: 'China',
    alias: 'Cheung Kun Tat',
    dateLabel: '1931–1932',
    lat: 31.23,
    lng: 121.47,
    phase: 'exile',
    region: 'asia',
    clusterId: 'exile-alias-network',
    cityTokens: ['shanghai', 'cheung'],
    titleEn: 'International Settlement Underground',
    titleId: 'Gerakan Bawah Tanah di Permukiman Internasional',
    summaryEn:
      'Lived in Shanghai amid Japanese bombardment and international intrigue, attempting to re-link Asian anti-imperialist networks under pseudonyms.',
    summaryId:
      'Tinggal di Shanghai di tengah gempuran Jepang dan intrik internasional, berupaya menghubungkan kembali jejaring anti-imperialis Asia dengan nama samaran.',
  },
  {
    id: 'hongkong-1932',
    order: 14,
    city: 'Hong Kong',
    country: 'British Hong Kong',
    alias: 'Ong Song Lee',
    dateLabel: 'Oct–Dec 1932',
    lat: 22.32,
    lng: 114.17,
    phase: 'exile',
    region: 'asia',
    clusterId: 'exile-alias-network',
    cityTokens: ['hong kong', 'hongkong', 'hkg'],
    titleEn: 'Hong Kong Arrest & Dossier',
    titleId: 'Penangkapan & Dossier Hong Kong',
    summaryEn:
      'Captured by British colonial police in Hong Kong in October 1932, photographed for police files, and later deported back toward China rather than handed to the Dutch.',
    summaryId:
      'Ditangkap polisi kolonial Inggris di Hong Kong pada Oktober 1932, dipotret untuk berkas intelijen, lalu dideportasi ke Tiongkok alih-alih diserahkan kepada Belanda.',
  },
  {
    id: 'penang-singapore-1937',
    order: 15,
    city: 'Penang & Singapore',
    country: 'British Malaya',
    alias: 'Tan Ho Seng',
    dateLabel: '1937–1942',
    lat: 5.41,
    lng: 100.33,
    phase: 'exile',
    region: 'asia',
    clusterId: 'exile-alias-network',
    cityTokens: ['penang', 'malaya', 'malaysia'],
    titleEn: 'Teaching Across the Strait',
    titleId: 'Mengajar di Seberang Selat',
    summaryEn:
      'Worked quietly as a schoolteacher in Penang and Singapore until the Pacific War opened a narrow route to slip back across the Malacca Strait to Sumatra and Java.',
    summaryId:
      'Mengajar secara diam-diam di Penang dan Singapura hingga pecahnya Perang Pasifik membuka celah untuk kembali menyeberangi Selat Malaka menuju Sumatra dan Jawa.',
  },
  {
    id: 'jakarta-rawajati-1942',
    order: 16,
    city: 'Jakarta (Rawajati)',
    country: 'Indonesia (Japanese Occupation)',
    historicalName: 'Djakarta (Batavia)',
    alias: 'Iljas Hussein',
    dateLabel: '1942–1943',
    lat: -6.26,
    lng: 106.85,
    phase: 'occupation',
    region: 'nusantara',
    clusterId: 'madilog-bayah',
    cityTokens: ['rawajati', 'madilog', 'batavia'],
    titleEn: 'Writing Madilog in Rawajati',
    titleId: 'Menulis Madilog di Rawajati',
    summaryEn:
      'Settled incognito as Iljas Hussein near the shoe factory in Rawajati, South Jakarta, secretly composing his philosophical magnum opus “Madilog” (Materialism, Dialectics, Logic).',
    summaryId:
      'Tinggal menyamar sebagai Iljas Hussein dekat pabrik sepatu di Rawajati, Jakarta Selatan, dan menulis diam-diam karya filsafat utamanya “Madilog” (Materialisme, Dialektika, Logika).',
  },
  {
    id: 'bayah-1943',
    order: 17,
    city: 'Bayah',
    country: 'Indonesia (Japanese Occupation)',
    historicalName: 'Banten Selatan',
    alias: 'Iljas Hussein',
    dateLabel: '1943–1945',
    lat: -6.93,
    lng: 106.25,
    phase: 'occupation',
    region: 'nusantara',
    clusterId: 'madilog-bayah',
    cityTokens: ['bayah', 'banten', 'romusha'],
    titleEn: 'Bayah Coal Mines & Romusha',
    titleId: 'Tambang Bayah & Romusha',
    summaryEn:
      'Worked as a clerk at the Bayah coal mines, documenting forced labor conditions among romusha workers while quietly mentoring young Indonesian activists.',
    summaryId:
      'Bekerja sebagai juru tulis di tambang batu bara Bayah, menyaksikan penderitaan romusha sambil diam-diam membimbing para pemuda aktivis Indonesia.',
  },
  {
    id: 'solo-1946',
    order: 18,
    city: 'Purwokerto & Solo',
    country: 'Republic of Indonesia',
    historicalName: 'Surakarta',
    alias: 'Tan Malaka',
    dateLabel: 'Jan–Mar 1946',
    lat: -7.56,
    lng: 110.82,
    phase: 'revolution',
    region: 'nusantara',
    clusterId: 'persatuan-perjuangan',
    cityTokens: ['solo', 'surakarta', 'purwokerto', 'persatuan perjuangan'],
    titleEn: 'Persatuan Perjuangan Front',
    titleId: 'Front Persatuan Perjuangan',
    summaryEn:
      'Convened over 140 organizations behind the Minimum Program demanding “100% Independence” without colonial concessions before being detained in March 1946.',
    summaryId:
      'Menghimpun lebih dari 140 organisasi di balik Program Minimum “Merdeka 100%” tanpa konsesi kolonial sebelum ditahan pada Maret 1946.',
  },
  {
    id: 'madiun-1946',
    order: 19,
    city: 'Madiun & Magelang',
    country: 'Republic of Indonesia',
    alias: 'Tan Malaka',
    dateLabel: '1946–1948',
    lat: -7.63,
    lng: 111.52,
    phase: 'revolution',
    region: 'nusantara',
    clusterId: 'penjara-gerpolek',
    cityTokens: ['madiun', 'magelang', 'yogyakarta', 'gerpolek'],
    titleEn: 'Prison Years & Gerpolek',
    titleId: 'Masa Tahanan & Gerpolek',
    summaryEn:
      'Held across republican prisons for over two years, completing “Dari Penjara ke Penjara” and publishing “Gerpolek” (Guerrilla, Politics, Economy) upon release in 1948.',
    summaryId:
      'Ditahan di berbagai penjara Republik selama lebih dari dua tahun, merampungkan “Dari Penjara ke Penjara” serta menerbitkan “Gerpolek” setelah bebas pada 1948.',
  },
  {
    id: 'kediri-1949',
    order: 20,
    city: 'Selopanggung (Kediri)',
    country: 'Republic of Indonesia',
    historicalName: 'Mount Wilis, East Java',
    alias: 'Tan Malaka',
    dateLabel: '21 Feb 1949',
    lat: -7.83,
    lng: 111.9,
    phase: 'revolution',
    region: 'nusantara',
    clusterId: 'penjara-gerpolek',
    cityTokens: ['kediri', 'selopanggung', 'wilis'],
    titleEn: 'Final Stand on Mount Wilis',
    titleId: 'Perjalanan Terakhir di Lereng Wilis',
    summaryEn:
      'Refused to abandon armed resistance during the second Dutch military aggression and was captured and executed near Selopanggung, Kediri, on 21 February 1949.',
    summaryId:
      'Menolak menyerah saat Agresi Militer Belanda II dan ditangkap serta dieksekusi di dekat Selopanggung, Kediri, pada 21 Februari 1949.',
  },
  {
    id: 'jakarta-1963',
    order: 21,
    city: 'Jakarta',
    country: 'Republic of Indonesia',
    historicalName: 'Keppres No. 53/1963',
    dateLabel: '28 Mar 1963',
    lat: -6.21,
    lng: 106.85,
    phase: 'legacy',
    region: 'nusantara',
    clusterId: 'legacy-memory',
    cityTokens: ['jakarta', 'museum', '1950', 'memory'],
    titleEn: 'National Hero Recognition',
    titleId: 'Penetapan Pahlawan Nasional',
    summaryEn:
      'President Sukarno posthumously decreed Tan Malaka a National Hero of Indonesia on 28 March 1963, preserving his writings and exile history in public memory.',
    summaryId:
      'Presiden Soekarno secara anumerta menetapkan Tan Malaka sebagai Pahlawan Nasional Indonesia pada 28 Maret 1963, mengukuhkan karya dan sejarah pengasingannya dalam ingatan publik.',
  },
];
