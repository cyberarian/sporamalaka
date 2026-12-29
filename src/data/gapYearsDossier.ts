export type EvidenceStrength =
  | 'medium-strong'
  | 'mixed'
  | 'memoir-oral'
  | 'strong-archival';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface DossierParagraph {
  text: LocalizedText;
  citations: number[];
}

export interface GapYearChapter {
  id: string;
  order: number;
  spanLabel: string;
  gapYears: number[];
  anchorYear: number;
  clusterId: string;
  locationLabel: LocalizedText;
  aliases: string[];
  evidenceStrength: EvidenceStrength;
  evidenceLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  lead: LocalizedText;
  paragraphs: DossierParagraph[];
  evidenceAssessment: LocalizedText;
  keyCitationIds: number[];
}

export interface GapYearSource {
  id: number;
  shortLabel: string;
  author: string;
  title: string;
  publication: string;
  category: 'memoir' | 'monograph' | 'article' | 'archive';
  callNumbers?: string;
  url?: string;
  note: LocalizedText;
}

export const EVIDENCE_STRENGTH_META: Record<
  EvidenceStrength,
  { badgeClass: string; dotColor: string; labelEn: string; labelId: string }
> = {
  'strong-archival': {
    badgeClass: 'border-[#e5e5e5]/35 bg-[#e5e5e5]/10 text-[#f2f0eb]',
    dotColor: '#f2f0eb',
    labelEn: 'Strong Archival',
    labelId: 'Arsip Kuat',
  },
  'medium-strong': {
    badgeClass: 'border-[#eab308]/40 bg-[#eab308]/12 text-[#fde047]',
    dotColor: '#eab308',
    labelEn: 'Medium–Strong',
    labelId: 'Menengah–Kuat',
  },
  mixed: {
    badgeClass: 'border-[#f97316]/40 bg-[#f97316]/12 text-[#fdba74]',
    dotColor: '#f97316',
    labelEn: 'Mixed Evidence',
    labelId: 'Bukti Campuran',
  },
  'memoir-oral': {
    badgeClass: 'border-[#dc2626]/45 bg-[#dc2626]/15 text-[#fca5a5]',
    dotColor: '#ef4444',
    labelEn: 'Memoir + Oral History',
    labelId: 'Memoar + Sejarah Lisan',
  },
};

export const DOSSIER_INTRO = {
  kicker: {
    en: 'LONG-FORM ARCHIVAL DOSSIER',
    id: 'DOSIER ARSIP PANJANG',
  },
  title: {
    en: 'Dossier — The Gap Years',
    id: 'Dossier — Tahun-Tahun Kosong',
  },
  subtitle: {
    en: 'Investigating the silent intervals of Tan Malaka’s timeline (1928–2021): clandestine movement, missing photographs, colonial intelligence trails, and postwar erasure.',
    id: 'Menelusuri jeda sunyi pada lini masa Tan Malaka (1928–2021): pergerakan bawah tanah, hilangnya dokumentasi visual, jejak intelijen kolonial, dan penghapusan pasca-kemerdekaan.',
  },
  earlyGapNote: {
    en: 'Note on earlier childhood & schooling gaps (1898–1909, 1912, 1916–1917): those quiet intervals reflect ordinary student years in Suliki, Fort de Kock (Bukittinggi), and Haarlem rather than clandestine evasion. The four long-form chapters below examine the consequential underground and posthumous silences.',
    id: 'Catatan jeda masa kecil dan sekolah (1898–1909, 1912, 1916–1917): rentang sunyi tersebut mencerminkan masa belajar biasa di Suliki, Fort de Kock (Bukittinggi), dan Haarlem, bukan penghindaran intelijen. Empat bab naratif di bawah menelusuri jeda bawah tanah dan penghapusan sejarah yang paling menentukan.',
  },
};

export const GAP_YEARS_CHAPTERS: GapYearChapter[] = [
  {
    id: 'exile-china-1928-1931',
    order: 1,
    spanLabel: '1928–1931',
    gapYears: [1928, 1929, 1930, 1931],
    anchorYear: 1927,
    clusterId: 'exile-alias-network',
    locationLabel: {
      en: 'Amoy · Sionching · Shanghai',
      id: 'Amoy · Sionching · Shanghai',
    },
    aliases: ['Ossario', 'Elias Fuentes', 'Howard Law'],
    evidenceStrength: 'medium-strong',
    evidenceLabel: {
      en: 'Medium–Strong (Colonial Police & Letters)',
      id: 'Menengah–Kuat (Polisi Kolonial & Surat)',
    },
    title: {
      en: 'After Manila: Going Dark Across South China',
      id: 'Pasca-Manila: Menghilang ke Tiongkok Selatan',
    },
    subtitle: {
      en: 'Rebuilding PARI networks from Amoy and Shanghai while evading three empires’ police.',
      id: 'Membangun ulang jaringan PARI dari Amoy dan Shanghai di tengah pengejaran intelijen tiga kekaisaran.',
    },
    lead: {
      en: 'When American authorities arrested and deported Tan Malaka from Manila in August 1927, his public trail vanished from the visual archive for four straight years. Yet beneath the photographic silence, colonial security services were actively mapping his letters, aliases, and couriers across the South China Sea.',
      id: 'Ketika otoritas Amerika menangkap dan mendeportasi Tan Malaka dari Manila pada Agustus 1927, jejak visualnya menghilang dari arsip selama empat tahun berturut-turut. Namun di balik sunyi fotografi itu, dinas keamanan kolonial aktif melacak surat, nama samaran, dan kurirnya melintasi Laut Tiongkok Selatan.',
    },
    paragraphs: [
      {
        text: {
          en: 'Reaching Amoy (Xiamen) in late 1927, Tan Malaka sought temporary refuge in the quiet coastal village of Sionching while recovering his health and assessing the wreckage of the 1926–1927 PKI uprisings in Java and Sumatra. Having already opposed the premature revolt and co-founded the independent Partai Republik Indonesia (PARI) in Bangkok in June 1927, he shifted from open agitation to tightly compartmentalized correspondence.',
          id: 'Setibanya di Amoy (Xiamen) pada akhir 1927, Tan Malaka mencari perlindungan sementara di desa pesisir Sionching sambil memulihkan kesehatan dan menilai dampak kehancuran pemberontakan PKI 1926–1927 di Jawa dan Sumatra. Setelah menolak pemberontakan yang dianggap prematur dan ikut mendirikan Partai Republik Indonesia (PARI) di Bangkok pada Juni 1927, ia beralih dari agitasi terbuka ke korespondensi rahasia yang diatur secara ketat.',
        },
        citations: [1, 2],
      },
      {
        text: {
          en: 'By 1930–1931 he moved northward into the cosmopolitan maze of Shanghai. There, adopting the Filipino persona “Ossario” and finding modest cover linked to English-language writing and journalism (including association with Bankers Weekly), he operated at the margins of both the International Settlement and rival Comintern circles. Tan Malaka intentionally left dates and comrades’ real names blurred in his later memoir so surviving couriers would not be exposed.',
          id: 'Pada 1930–1931 ia bergerak ke utara menuju Shanghai yang kosmopolitan dan rumit. Di sana, ia menggunakan identitas Filipina “Ossario” dan mendapat perlindungan melalui pekerjaan menulis serta jurnalistik berbahasa Inggris (termasuk hubungan dengan Bankers Weekly). Ia beraktivitas di pinggiran Permukiman Internasional maupun lingkaran Komintern yang saling bersaing. Dalam memoarnya yang ditulis kemudian, Tan Malaka sengaja mengaburkan tanggal dan nama asli kawan-kawannya agar para kurir yang masih hidup tidak terungkap.',
        },
        citations: [1, 4],
      },
      {
        text: {
          en: 'Even though cameras did not capture him during 1928–1931, British Straits Settlements Special Branch and Dutch Politieke Inlichtingendienst (PID) dossiers repeatedly intersect on this period. Intercepted pamphlets, postal routes through Singapore and Bangkok, and diplomatic dispatches between Batavia, Manila, Hong Kong, and London confirm that PARI’s cell network remained active even when Tan Malaka’s exact street address slipped out of view.',
          id: 'Sekalipun tidak ada kamera yang memotretnya sepanjang 1928–1931, berkas Special Branch Straits Settlements Inggris dan Politieke Inlichtingendienst (PID) Belanda berulang kali bersinggungan pada periode ini. Pamflet sitaan, jalur pos melalui Singapura dan Bangkok, serta kawat diplomatik antara Batavia, Manila, Hong Kong, dan London menegaskan bahwa jaringan sel PARI tetap aktif meski alamat pastinya lepas dari pengawasan.',
        },
        citations: [2, 5, 6, 7],
      },
    ],
    evidenceAssessment: {
      en: 'Cross-referenced through Dutch PID files, British Special Branch digests, and US deportation records — making 1928–1931 better corroborated externally than his later concealment in the late 1930s, despite the total absence of dated portrait plates.',
      id: 'Dapat diverifikasi silang melalui arsip PID Belanda, ringkasan Special Branch Inggris, dan catatan deportasi AS — menjadikan periode 1928–1931 lebih kuat secara bukti eksternal dibanding persembunyiannya di akhir 1930-an, meski tanpa satu pun foto bertanggal.',
    },
    keyCitationIds: [1, 2, 4, 5, 6, 7],
  },
  {
    id: 'amoy-singapore-1934-1942',
    order: 2,
    spanLabel: '1934 & 1936–1942',
    gapYears: [1934, 1936, 1937, 1938, 1939, 1940, 1941, 1942],
    anchorYear: 1935,
    clusterId: 'exile-alias-network',
    locationLabel: {
      en: 'Amoy · Rangoon · Singapore · Penang',
      id: 'Amoy · Rangoon · Singapura · Penang',
    },
    aliases: ['Ong Song Lee', 'Tan Ho Seng', 'Cheung Kun Tat'],
    evidenceStrength: 'mixed',
    evidenceLabel: {
      en: 'Mixed (Thickest at Edges, Thin 1937–1941)',
      id: 'Campuran (Kuat di Awal/Akhir, Tipis 1937–1941)',
    },
    title: {
      en: 'The Deepest Silence: Amoy, Rangoon, and Singapore',
      id: 'Kesunyian Terdalam: Amoy, Rangoon, dan Singapura',
    },
    subtitle: {
      en: 'How a wanted revolutionary vanished into ordinary classroom teaching before the fall of Singapore.',
      id: 'Bagaimana seorang revolusioner buronan menyamar sebagai guru sekolah biasa sebelum Singapura jatuh.',
    },
    lead: {
      en: 'Between 1934 and 1942 lies the widest chronological crater in the SPORA MALAKA archive — eight missing years culminating in the Pacific War. During much of this stretch, colonial intelligence offices in Batavia and Singapore were uncertain whether Tan Malaka was even still alive.',
      id: 'Rentang 1934 hingga 1942 merupakan kekosongan kronologis terpanjang dalam arsip SPORA MALAKA—delapan tahun yang berakhir dengan pecahnya Perang Pasifik. Selama sebagian besar periode ini, kantor intelijen kolonial di Batavia dan Singapura bahkan tidak yakin apakah Tan Malaka masih hidup.',
    },
    paragraphs: [
      {
        text: {
          en: 'Following his arrest by British police in Hong Kong in October 1932 — when he argued fiercely against direct extradition to Dutch hands — Tan Malaka was deported out of Hong Kong and slipped back into Amoy in southern China. Between 1933 and 1936, living quietly under aliases and recovering from illness, he returned to his original vocation as an educator: teaching English and German and establishing a small Foreign Language School in Amoy around 1936.',
          id: 'Setelah penangkapannya oleh polisi Inggris di Hong Kong pada Oktober 1932 — ketika ia menentang keras ekstradisi langsung ke tangan Belanda — Tan Malaka dideportasi keluar dari Hong Kong dan kembali menyusup ke Amoy di Tiongkok selatan. Sepanjang 1933 hingga 1936, sembari hidup tenang di bawah nama samaran dan memulihkan kesehatan, ia kembali ke profesi awalnya sebagai pendidik: mengajar bahasa Inggris dan Jerman serta mendirikan Sekolah Bahasa Asing di Amoy sekitar tahun 1936.',
        },
        citations: [1, 2, 5],
      },
      {
        text: {
          en: 'The expanding Second Sino-Japanese War shattered that refuge. As Japanese military pressure hit coastal Fujian in 1937 and forced his school to shut, Tan Malaka fled south through Burma (Rangoon), reaching Singapore in August or September 1937. Short of money and wary of British surveillance, he adopted the identity “Tan Ho Seng” and took work as an English and mathematics teacher at a Chinese school — identified in historical accounts as the Nanyang Chinese Normal School.',
          id: 'Meluasnya Perang Tiongkok–Jepang Kedua menghancurkan tempat perlindungan itu. Ketika tekanan militer Jepang menghantam pesisir Fujian pada 1937 dan memaksa sekolahnya tutup, Tan Malaka melarikan diri ke selatan melalui Burma (Rangoon) hingga tiba di Singapura pada Agustus atau September 1937. Dengan dana terbatas dan tetap mewaspadai pengawasan Inggris, ia menggunakan identitas “Tan Ho Seng” dan bekerja sebagai guru bahasa Inggris serta matematika di sekolah Tionghoa — yang dalam literatur sejarah diidentifikasi sebagai Nanyang Chinese Normal School.',
        },
        citations: [1, 2],
      },
      {
        text: {
          en: 'For nearly five years (1937–1942) he hid in plain sight — grading lessons, tracking war news, and staying aloof from public rallies. Only when Japanese bombing intensified and Singapore collapsed in February 1942 did his cover break. Evacuating northward with students and acquaintances to Penang, he crossed the Strait of Malacca to Sumatra and traveled down to Jakarta by mid-1942, ending two full decades in exile.',
          id: 'Selama hampir lima tahun (1937–1942), ia menyamar di tengah masyarakat—memeriksa tugas murid, mengikuti berita perang, dan menghindari rapat umum. Penyamaran itu berakhir ketika pemboman Jepang semakin intensif dan Singapura jatuh pada Februari 1942. Ia mengungsi ke utara bersama sejumlah murid dan kenalan menuju Penang, lalu menyeberangi Selat Malaka ke Sumatra dan tiba di Jakarta pada pertengahan 1942, mengakhiri dua dekade pengasingan.',
        },
        citations: [1, 2, 8],
      },
      {
        text: {
          en: 'Historiographically, this is where primary evidence thins dramatically. The 1932–1933 Hong Kong detention and 1937 pre-war tension leave unmistakable paper trails in British Colonial Office and Foreign Office series (CO 273, CO 537, FO 371) and Dutch correspondence collected by Harry Poeze. Yet Tan Malaka’s quiet 1938–1941 classroom routine in Singapore left few contemporary official records — researchers rely primarily on From Jail to Jail, cross-checked against wartime institutional closures, letters held by confidants such as Dick van Wijngaarden, and retrospective oral corroboration.',
          id: 'Secara historiografis, inilah titik ketika bukti primer menipis tajam. Penahanan Hong Kong 1932–1933 dan ketegangan praperang 1937 meninggalkan jejak dokumen jelas pada seri Colonial Office dan Foreign Office Inggris (CO 273, CO 537, FO 371) serta korespondensi Belanda yang dihimpun Harry Poeze. Namun rutinitas mengajar Tan Malaka yang senyap di Singapura pada 1938–1941 hanya menyisakan sedikit arsip resmi sezaman — peneliti terutama bersandar pada Dari Penjara ke Penjara yang diuji silang dengan penutupan institusi masa perang, surat dari orang kepercayaan seperti Dick van Wijngaarden, serta kesaksian lisan retrospektif.',
        },
        citations: [1, 2, 5, 6, 8],
      },
    ],
    evidenceAssessment: {
      en: 'Strong documentary bookends (1932–1933 Hong Kong arrest; 1942 Singapore fall), but the inner years (1934 & 1938–1941) depend chiefly on retrospective memoir, private letters, and the silence of colonial police who lost his trail.',
      id: 'Dokumentasi sangat kuat pada kedua ujung periode ini (penangkapan di Hong Kong pada 1932–1933 dan jatuhnya Singapura pada 1942). Namun, bukti untuk tahun-tahun di antaranya (1934 dan 1938–1941) terutama bersumber dari memoar retrospektif dan surat pribadi; arsip polisi kolonial tidak lagi melacak keberadaannya.',
    },
    keyCitationIds: [1, 2, 5, 6, 8],
  },
  {
    id: 'bayah-occupation-1944',
    order: 3,
    spanLabel: '1944',
    gapYears: [1944],
    anchorYear: 1943,
    clusterId: 'madilog-bayah',
    locationLabel: {
      en: 'Rawadjati · Bayah Coal Mines, South Banten',
      id: 'Rawadjati · Tambang Batu Bara Bayah, Banten Selatan',
    },
    aliases: ['Iljas Hussein'],
    evidenceStrength: 'memoir-oral',
    evidenceLabel: {
      en: 'Memoir + Postwar Oral History',
      id: 'Memoar + Sejarah Lisan Pasca-Perang',
    },
    title: {
      en: 'Beneath the Kempeitai’s Gaze: The Bayah Year',
      id: 'Di Bawah Pengawasan Kempeitai: Tahun-Tahun di Bayah',
    },
    subtitle: {
      en: 'Working as a clerk among romusha forced laborers between writing Madilog and the 1945 Proclamation.',
      id: 'Bekerja sebagai kerani di tengah buruh paksa romusha, di antara penulisan Madilog dan Proklamasi 1945.',
    },
    lead: {
      en: 'In 1943, Tan Malaka finished his philosophical masterwork Madilog in Rawadjati (Jakarta). In 1944, the archive drops to zero plates again — because he deliberately buried himself inside one of the harshest wartime labor sites on Java: the Bayah coal mines.',
      id: 'Pada 1943, Tan Malaka merampungkan karya filsafatnya Madilog di Rawadjati (Jakarta). Pada 1944, arsip kembali turun menjadi nol pelat — karena ia sengaja menyembunyikan diri di salah satu lokasi kerja paksa paling keras di Jawa: tambang batu bara Bayah.',
    },
    paragraphs: [
      {
        text: {
          en: 'Under the everyday Indonesian name “Iljas Hussein,” Tan Malaka took a modest clerical post (kerani) overseeing payroll, logistics, and worker counts for the Japanese-run coal mining enterprise at Bayah in South Banten. Rather than hiding in an elite nationalist circle, he lived at close quarters with thousands of romusha forced laborers enduring hunger, malaria, and harsh discipline.',
          id: 'Memakai nama sehari-hari “Iljas Hussein”, Tan Malaka bekerja sebagai kerani rendahan yang mengurus daftar hadir, logistik, dan administrasi pekerja pada tambang batu bara yang dikelola Jepang di Bayah, Banten Selatan. Alih-alih berlindung di lingkaran elit nasionalis, ia hidup berdampingan dengan ribuan buruh paksa romusha yang dilanda kelaparan, malaria, dan disiplin keras.',
        },
        citations: [1, 2],
      },
      {
        text: {
          en: 'That deliberate immersion deeply shaped his 1945–1949 politics. While Japanese military police (Kempeitai) tightly censored public life in Batavia and suppressed anti-colonial dissent, Bayah offered both physical obscurity and direct contact with rural workers and youth organizers. By late 1944 and into mid-1945, he leveraged those local networks to move back toward Jakarta just as the Japanese empire entered collapse.',
          id: 'Keputusan untuk membaur di tengah para pekerja itu sangat memengaruhi politiknya pada 1945–1949. Ketika polisi militer Jepang (Kempeitai) menyensor ketat kehidupan publik di Batavia dan menindas perlawanan antikolonial, Bayah memberinya tempat untuk menyamarkan diri sekaligus menjalin kontak langsung dengan buruh pedesaan dan penggerak pemuda. Sejak akhir 1944 hingga pertengahan 1945, ia memanfaatkan jejaring lokal tersebut untuk bergerak kembali ke Jakarta saat Kekaisaran Jepang mendekati keruntuhan.',
        },
        citations: [1, 2, 4],
      },
      {
        text: {
          en: 'No known wartime photograph names or depicts “Iljas Hussein” at Bayah in 1944, and surviving Japanese administrative records rarely penetrated aliases deliberately constructed to avoid detection. Consequently, historians rely almost entirely on Tan Malaka’s detailed Bayah chapters in From Jail to Jail, paired with postwar interviews and local Banten oral histories collected by Harry Poeze and Indonesian scholars.',
          id: 'Tidak ada foto masa perang yang diketahui menampilkan atau menyebut “Iljas Hussein” di Bayah pada 1944. Arsip administrasi Jepang yang tersisa pun jarang mengungkap identitas samaran yang sengaja dibuat agar ia tidak terlacak. Karena itu, para sejarawan hampir sepenuhnya mengandalkan bab-bab tentang Bayah dalam Dari Penjara ke Penjara karya Tan Malaka, serta wawancara pascaperang dan sejarah lisan Banten yang dihimpun Harry Poeze dan para peneliti Indonesia.',
        },
        citations: [1, 2],
      },
    ],
    evidenceAssessment: {
      en: 'Virtually zero contemporary visual records or Kempeitai files name him directly at Bayah; corroborated mainly by memoir chapters and postwar oral testimonies from Banten youth and mine workers.',
      id: 'Hampir tidak ada bukti visual sezaman maupun berkas Kempeitai yang menyebut namanya langsung di Bayah; terutama didukung oleh bab memoar dan kesaksian lisan pasca-perang dari pemuda Banten dan pekerja tambang.',
    },
    keyCitationIds: [1, 2, 4],
  },
  {
    id: 'posthumous-erasure-1951-2021',
    order: 4,
    spanLabel: '1951–2007 & 2009–2021',
    gapYears: Array.from({ length: 2007 - 1951 + 1 }, (_, i) => 1951 + i).concat(
      Array.from({ length: 2021 - 2009 + 1 }, (_, i) => 2009 + i)
    ),
    anchorYear: 1950,
    clusterId: 'legacy-memory',
    locationLabel: {
      en: 'Selopanggung (Kediri) · Jakarta · Leiden',
      id: 'Selopanggung (Kediri) · Jakarta · Leiden',
    },
    aliases: ['National Hero (1963)', '“Forgotten Founder”'],
    evidenceStrength: 'strong-archival',
    evidenceLabel: {
      en: 'Strong Archival (Declassified & Field Research)',
      id: 'Arsip Kuat (Deklasifikasi & Riset Lapangan)',
    },
    title: {
      en: 'The Silence After Death: Erasure and Rediscovery',
      id: 'Kesunyian Pasca-Kematian: Penghapusan dan Penemuan Kembali',
    },
    subtitle: {
      en: 'Why five decades of archive silence reflect political censorship rather than missing biography.',
      id: 'Mengapa lima dekade kekosongan arsip mencerminkan sensor politik, bukan hilangnya riwayat hidup.',
    },
    lead: {
      en: 'After 1950, the plate count falls completely silent for fifty-seven years — punctuated only by a single marker in 2008 and another in 2022. This vast emptiness is not an unsolved wartime disappearance; it is the visible scar of state censorship and Cold War erasure.',
      id: 'Setelah 1950, jumlah pelat turun menjadi sunyi sepenuhnya selama lima puluh tujuh tahun — hanya disela satu penanda pada 2008 dan satu pada 2022. Kekosongan luas ini bukan kehilangan masa perang yang belum terpecahkan; ia adalah bekas luka sensor negara dan penghapusan era Perang Dingin.',
    },
    paragraphs: [
      {
        text: {
          en: 'Executed without trial near Selopanggung, Kediri, on 21 February 1949, Tan Malaka left behind a fragmented Republican movement and a disputed grave. Although President Sukarno formally designated him a National Hero of Indonesia (Pahlawan Nasional) in March 1963, the political upheaval of 1965–1966 abruptly reversed official memory. Under Suharto’s New Order (1966–1998), Marxist-linked texts were banned, Madilog and Dari Penjara ke Penjara circulated only underground or abroad, and Tan Malaka’s role was stripped from standard school textbooks.',
          id: 'Dieksekusi tanpa pengadilan di dekat Selopanggung, Kediri, pada 21 Februari 1949, Tan Malaka meninggalkan gerakan Republik yang terpecah dan makam yang dipersengketakan. Meskipun Presiden Sukarno secara resmi menetapkannya sebagai Pahlawan Nasional Indonesia pada Maret 1963, pergolakan politik 1965–1966 secara mendadak membalikkan ingatan resmi. Di bawah Orde Baru Soeharto (1966–1998), teks-teks berhaluan Marxis dilarang, Madilog dan Dari Penjara ke Penjara hanya beredar secara diam-diam atau di luar negeri, dan peran Tan Malaka dihapus dari buku teks sejarah resmi.',
        },
        citations: [3, 4],
      },
      {
        text: {
          en: 'The long post-1950 gap finally broke open through decades of archival reconstruction led by Dutch historian Harry A. Poeze at KITLV Leiden. Drawing on declassified Dutch military intelligence records, Republican army testimonies, Murba party archives, and local Kediri accounts, Poeze published Verguisd en vergeten (“Reviled and Forgotten”, 2007) — and directly catalyzed the 2008–2009 field excavations and historical verification of the Selopanggung burial site.',
          id: 'Jeda panjang pasca-1950 akhirnya terbuka kembali melalui rekonstruksi arsip puluhan tahun yang dipimpin sejarawan Belanda Harry A. Poeze di KITLV Leiden. Dengan menelusuri catatan intelijen militer Belanda yang telah dideklasifikasi, kesaksian tentara Republik, arsip Partai Murba, dan tuturan warga Kediri, Poeze menerbitkan Verguisd en vergeten (“Dihina dan Dilupakan”, 2007) — yang secara langsung mendorong penggalian lapangan dan verifikasi historis lokasi makam Selopanggung pada 2008–2009.',
        },
        citations: [3, 7, 8],
      },
      {
        text: {
          en: 'That explains why your 3D timeline shifts suddenly from dense revolutionary plates (1945–1949) into an abrupt void (1951–2007) before flickering back in contemporary commemoration (2008, 2022). In an archival database, absence itself is primary evidence: it records whose print culture was preserved and whose legacy was intentionally pushed out of public sight.',
          id: 'Itulah sebabnya linimasa 3D ini berubah mendadak dari deretan karya arsip yang padat pada masa revolusi (1945–1949) menjadi kekosongan panjang (1951–2007), sebelum kembali menampilkan peringatan kontemporer (2008 dan 2022). Dalam basis data arsip, ketiadaan itu sendiri merupakan bukti primer: ia merekam budaya cetak siapa yang dilestarikan dan warisan siapa yang sengaja disingkirkan dari ruang publik.',
        },
        citations: [3, 4, 7, 8],
      },
    ],
    evidenceAssessment: {
      en: 'Thoroughly documented by declassified Dutch and Indonesian state archives, Harry Poeze’s multi-volume KITLV study (2007), the 1963 Presidential Decree, and 2008–2009 field verification at Selopanggung.',
      id: 'Didokumentasikan secara menyeluruh oleh arsip negara Belanda dan Indonesia yang telah dideklasifikasi, kajian multi-jilid KITLV karya Harry Poeze (2007), Keppres Pahlawan Nasional 1963, serta verifikasi lapangan Selopanggung 2008–2009.',
    },
    keyCitationIds: [3, 4, 7, 8],
  },
];

export const GAP_YEARS_SOURCES: GapYearSource[] = [
  {
    id: 1,
    shortLabel: 'Malaka 1991',
    author: 'Tan Malaka (ed. & trans. Helen Jarvis)',
    title: 'From Jail to Jail (Dari Penjara ke Penjara, 3 vols.)',
    publication:
      'Ohio University Center for International Studies / Ohio University Press, 1991 · Monographs in International Studies, Southeast Asia Series No. 83',
    category: 'memoir',
    callNumbers: 'ISBN 978-0-89680-150-9',
    note: {
      en: 'Primary autobiographical account covering 1928–1945. Indispensable for Amoy, Singapore, and Bayah, though written years later from memory and intentionally vague about comrades’ real names.',
      id: 'Kesaksian otobiografi utama yang mencakup 1928–1945. Tak tergantikan untuk periode Amoy, Singapura, dan Bayah, meski ditulis bertahun-tahun kemudian dari ingatan dan sengaja menyamarkan nama asli rekan-rekannya.',
    },
  },
  {
    id: 2,
    shortLabel: 'Poeze 1976',
    author: 'Harry A. Poeze',
    title: 'Tan Malaka: Strijder voor Indonesië’s vrijheid; Levensloop van 1897 tot 1945',
    publication:
      'Ph.D. dissertation, University of Amsterdam, 1976 (Indonesian ed.: Tan Malaka: Pergulatan Menuju Republik)',
    category: 'monograph',
    note: {
      en: 'Foundational scholarly biography tracing Tan Malaka’s underground exile years up to 1945 by cross-checking colonial police files, intercepted letters, and personal testimonies.',
      id: 'Biografi ilmiah mendasar yang melacak tahun-tahun pengasingan bawah tanah Tan Malaka hingga 1945 melalui pengujian silang berkas polisi kolonial, surat sitaan, dan kesaksian pribadi.',
    },
  },
  {
    id: 3,
    shortLabel: 'Poeze 2007',
    author: 'Harry A. Poeze',
    title: 'Verguisd en vergeten: Tan Malaka, de linkse beweging en de Indonesische Revolutie, 1945–1949',
    publication:
      'KITLV Uitgeverij, Leiden, 2007 (Indonesian ed.: Tan Malaka, Gerakan Kiri, dan Revolusi Indonesia, Yayasan Pustaka Obor Indonesia & KITLV-Jakarta)',
    category: 'monograph',
    note: {
      en: 'Monumental multi-volume study documenting the 1945–1949 revolution, Tan Malaka’s execution in Selopanggung (1949), and the subsequent decades of political erasure.',
      id: 'Karya monumental multi-jilid yang mendokumentasikan revolusi 1945–1949, eksekusi Tan Malaka di Selopanggung (1949), serta dekade-dekade penghapusan politik sesudahnya.',
    },
  },
  {
    id: 4,
    shortLabel: 'Mrázek 1972',
    author: 'Rudolf Mrázek',
    title: '“Tan Malaka: A Political Personality’s Structure of Experience”',
    publication:
      'Indonesia, No. 14 (October 1972), pp. 1–48 · Southeast Asia Program, Cornell University',
    category: 'article',
    note: {
      en: 'Influential intellectual profile analyzing how exile, clandestinity, and Madilog shaped Tan Malaka’s political worldview and historical memory.',
      id: 'Kajian intelektual berpengaruh yang menganalisis bagaimana pengasingan, kerja bawah tanah, dan Madilog membentuk pandangan politik serta ingatan sejarah tentang Tan Malaka.',
    },
  },
  {
    id: 5,
    shortLabel: 'UK TNA',
    author: 'The National Archives (United Kingdom, Kew)',
    title: 'Colonial Office & Foreign Office Correspondence — Far East & Straits Settlements',
    publication: 'Discovery Catalogue · Series CO 273, CO 537, FO 371',
    category: 'archive',
    callNumbers: 'CO 273 · CO 537 · FO 371',
    url: 'https://discovery.nationalarchives.gov.uk/',
    note: {
      en: 'Houses pre-war Straits Settlements Special Branch reports, Hong Kong correspondence, and Far East intelligence summaries monitoring cross-border anti-colonial networks.',
      id: 'Menyimpan laporan pra-perang Special Branch Straits Settlements, korespondensi Hong Kong, dan ringkasan intelijen Timur Jauh yang memantau jaringan anti-kolonial lintas batas.',
    },
  },
  {
    id: 6,
    shortLabel: 'NAS Singapore',
    author: 'National Archives of Singapore (NAS)',
    title: 'Straits Settlements Colonial Records & Police Administration Files',
    publication: 'Archives Online · Singapore',
    category: 'archive',
    url: 'https://www.nas.gov.sg/archivesonline/',
    note: {
      en: 'Localized Straits Settlements administrative records, gazettes, and contextual police files documenting the interwar Singapore milieu where Tan Malaka lived under aliases.',
      id: 'Catatan administratif lokal Straits Settlements, lembaran negara, dan arsip kepolisian yang mendokumentasikan lingkungan Singapura antarperang tempat Tan Malaka tinggal dengan nama samaran.',
    },
  },
  {
    id: 7,
    shortLabel: 'Nationaal Archief',
    author: 'Nationaal Archief (The Hague)',
    title: 'Dutch Ministry of Colonies & Politieke Inlichtingendienst (PID) Dossiers',
    publication: 'Nationaal Archief, The Hague, Netherlands',
    category: 'archive',
    url: 'https://www.nationaalarchief.nl/en',
    note: {
      en: 'Core Dutch colonial surveillance records, intercepted PARI pamphlets, and postwar military intelligence files intersecting with British regional dossiers.',
      id: 'Arsip utama pengawasan kolonial Belanda, pamflet PARI sitaan, dan berkas intelijen militer pasca-perang yang bersinggungan dengan dossier regional Inggris.',
    },
  },
  {
    id: 8,
    shortLabel: 'KITLV / Leiden',
    author: 'Leiden University Libraries & KITLV Digital Collections',
    title: 'Historical Photographs, Pamphlets & Research Collections on Indonesia',
    publication: 'Universitaire Bibliotheken Leiden · Digital Collections',
    category: 'archive',
    url: 'https://digitalcollections.universiteitleiden.nl/',
    note: {
      en: 'Primary repository preserving rare colonial-era prints, pamphlets, wartime press scans, and Harry Poeze’s broader archival ecosystem.',
      id: 'Repositori utama yang menyimpan foto era kolonial langka, pamflet, pindaian pers masa perang, serta ekosistem riset kearsipan Harry Poeze.',
    },
  },
];
