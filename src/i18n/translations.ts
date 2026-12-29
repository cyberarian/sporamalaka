import type {
  ArchivePlate,
  LayoutMode,
  ProceduralMotif,
  RenderStyle,
  StrainCluster,
} from '../data/reformasiArchive';

export type Locale = 'en' | 'id';

export interface ClusterLocaleOverride {
  archiveLabel?: string;
  archiveTitle: string;
  machineLabel: string;
  originCity?: string;
  summary: string;
  taxonomyDivergence: string;
}

export const CLUSTER_EN_OVERRIDES: Record<string, { archiveLabel: string }> = {
  'minangkabau-haarlem': { archiveLabel: 'MINANGKABAU & HAARLEM' },
  'deli-semarang': { archiveLabel: 'DELI & SEMARANG' },
  'naar-de-republiek': { archiveLabel: 'NAAR DE REPUBLIEK' },
  'exile-alias-network': { archiveLabel: 'EXILE & ALIASES' },
  'madilog-bayah': { archiveLabel: 'MADILOG & BAYAH' },
  'persatuan-perjuangan': { archiveLabel: 'PERSATUAN PERJUANGAN' },
  'penjara-gerpolek': { archiveLabel: 'PENJARA & GERPOLEK' },
  'legacy-memory': { archiveLabel: 'LEGACY & MEMORY' },
};

export const CLUSTER_ID_OVERRIDES: Record<string, ClusterLocaleOverride> = {
  'minangkabau-haarlem': {
    archiveLabel: 'MINANGKABAU & HAARLEM',
    archiveTitle: 'Asal-Usul, Fort de Kock & Masa Belanda (1897–1919)',
    machineLabel: 'foto potret & arsitektur',
    originCity: 'Suliki / Haarlem',
    summary:
      'Dari Pandan Gadang dan Kweekschool Fort de Kock hingga Rijkskweekschool Haarlem—tempat pendidikan kolonial bersinggungan dengan filsafat Eropa dan Revolusi Rusia 1917.',
    taxonomyDivergence:
      'Visi komputer memisahkan fasad rumah gadang dan gedung sekolah Belanda ke folder arsitektur yang berbeda, menghapus garis biografis seorang pelajar Minangkabau menuju radikalisme Eropa.',
  },
  'deli-semarang': {
    archiveLabel: 'DELI & SEMARANG',
    archiveTitle: 'Sekolah Perkebunan, Sarekat Islam & PKI (1919–1922)',
    machineLabel: 'pamflet cetak & kerumunan',
    originCity: 'Deli / Semarang',
    summary:
      'Mengajar anak kuli kontrak di Sumatra Timur mendorong Tan Malaka mendirikan Sekolah Sarekat Islam di Semarang, menulis “SI Semarang dan Onderwijs” serta “Sovjet atau Parlement?”, lalu memimpin PKI.',
    taxonomyDivergence:
      'Model visi mengelompokkan pamflet Melayu-Belanda awal bersama buku pedoman dagang, melewatkan revolusi pedagogis ruang kelas tandingan antikolonial.',
  },
  'naar-de-republiek': {
    archiveLabel: 'NAAR DE REPUBLIEK',
    archiveTitle: 'Komintern, Kanton & Cetak Biru Republik (1922–1927)',
    machineLabel: 'sampul buku & manifesto',
    originCity: 'Moskow / Kanton',
    summary:
      'Usai diusir dari Hindia Belanda, Tan Malaka berpidato di Kongres IV Komintern dan menerbitkan “Naar de ‘Republiek-Indonesia’” (1925) serta “Massa Actie” (1926)—cetak biru tertulis paling awal republik merdeka.',
    taxonomyDivergence:
      'Algoritma memisahkan sampul buku usang dari foto kongres, memecah kelahiran gagasan “Republik Indonesia” ke kategori visual yang saling terputus.',
  },
  'exile-alias-network': {
    archiveLabel: 'PENGASINGAN & ALIAS',
    archiveTitle: 'Manila, Bangkok, Amoy, Shanghai & Hong Kong (1925–1942)',
    machineLabel: 'foto tahanan & jalan pelabuhan',
    originCity: 'Manila / Hong Kong',
    summary:
      'Bergerak di bawah nama samaran—Elias Fuentes, Hasan Gozali, Ong Song Lee, Cheung Kun Tat, Tan Ho Seng—ia ikut mendirikan PARI di Bangkok (1927), disidangkan di Manila, dan menghindari intelijen tiga imperium.',
    taxonomyDivergence:
      'Klasifikator wajah memisahkan foto tahanan kolonial dari pemandangan kota pelabuhan, mengaburkan jejaring pengawasan lintas negara terhadap seorang pemikir buron.',
  },
  'madilog-bayah': {
    archiveLabel: 'MADILOG & BAYAH',
    archiveTitle: 'Filsafat Rawajati & Saksi Romusha (1942–1945)',
    machineLabel: 'sampul tipografi & kerja lapangan',
    originCity: 'Jakarta / Bayah',
    summary:
      'Kembali menyamar sebagai Iljas Hussein, Tan Malaka menyelesaikan “Madilog” (Materialisme, Dialektika, Logika) di Rawajati sebelum bekerja di tambang batu bara Bayah menjelang Proklamasi Agustus 1945.',
    taxonomyDivergence:
      'Pelabelan otomatis menyamakan tipografi sampul buku filsafat dengan buku dagang modern, memutus kaitannya dari kelangkaan masa perang dan penderitaan romusha.',
  },
  'persatuan-perjuangan': {
    archiveLabel: 'PERSATUAN PERJUANGAN',
    archiveTitle: 'Merdeka 100% & Front Revolusi (1945–1946)',
    machineLabel: 'spanduk aksi & teks poster',
    originCity: 'Purwokerto / Solo',
    summary:
      'Pasca Proklamasi, Tan Malaka menghimpun lebih dari 140 organisasi ke dalam Persatuan Perjuangan lewat Program Minimum yang menuntut kemerdekaan penuh tanpa perundingan kolonial.',
    taxonomyDivergence:
      'OCR memisahkan grafiti dinding berbahasa Inggris di Surabaya dari selebaran rapat umum berbahasa Indonesia di Solo, menyamarkan tuntutan kedaulatan penuh yang sama.',
  },
  'penjara-gerpolek': {
    archiveLabel: 'PENJARA & GERPOLEK',
    archiveTitle: 'Penahanan, Teori Gerilya & 1949 (1946–1949)',
    machineLabel: 'foto militer & cetakan',
    originCity: 'Madiun / Kediri',
    summary:
      'Ditahan di penjara Republik (1946–1948), ia merampungkan “Dari Penjara ke Penjara” dan “Gerpolek” sebelum memimpin gerilya di Jawa Timur hingga eksekusinya di Selopanggung, 21 Februari 1949.',
    taxonomyDivergence:
      'Tag foto militer menyatukan negatif lapangan Belanda dan risalah gerilya Republik sebagai dokumentasi perang serupa, mengaburkan jurang antara diplomasi dan perang gerilya total.',
  },
  'legacy-memory': {
    archiveLabel: 'WARISAN & MEMORI',
    archiveTitle: 'Gelar Pahlawan Nasional & Arsip Hidup (1949–1963)',
    machineLabel: 'monumen, prangko & dokumen',
    originCity: 'Jakarta / Pandan Gadang',
    summary:
      'Dari transisi kedaulatan 1949 hingga penetapan Pahlawan Nasional 1963 (Keppres 53/1963) dan cetak ulang kontemporer, gagasan Tan Malaka bertahan lewat lingkaran studi, museum, dan arsip digital terbuka.',
    taxonomyDivergence:
      'Kemiripan visual memecah prangko peringatan, plakat museum, dan dokumen dekrit ke folder terpisah, melewatkan umur panjang gagasan filsafat politik yang sempat dibungkam.',
  },
};

export const MILESTONE_ID_LABELS: Record<number, { label: string; context: string }> = {
  1897: {
    label: 'Kelahiran di Pandan Gadang, Suliki',
    context: 'Sutan Ibrahim lahir di Minangkabau, Sumatra Barat—kelak menerima gelar adat Datuk Tan Malaka.',
  },
  1908: {
    label: 'Kweekschool Fort de Kock',
    context: 'Masuk sekolah guru di Bukittinggi; guru Belanda G. H. Horensma mendukung keberangkatannya ke Belanda.',
  },
  1913: {
    label: 'Rijkskweekschool Haarlem',
    context: 'Menempuh studi di Haarlem (1913–1919), berkenalan dengan filsafat Eropa dan Revolusi Rusia 1917.',
  },
  1919: {
    label: 'Sekolah Perkebunan Deli',
    context: 'Mengajar anak kuli kontrak di Senembah Maatschappij, Sumatra Timur, menyaksikan langsung ketimpangan kolonial.',
  },
  1921: {
    label: 'Sekolah SI Semarang & Ketua PKI',
    context: 'Mendirikan Sekolah Sarekat Islam pertama di Semarang dan terpilih sebagai Ketua PKI Desember 1921.',
  },
  1922: {
    label: 'Pengasingan & Kongres IV Komintern',
    context: 'Diusir dari Hindia Belanda, bergerak via Berlin ke Moskow, dan berpidato di Kongres IV Komintern.',
  },
  1925: {
    label: 'Naar de Republiek Indonesia (Kanton)',
    context: 'Menerbitkan “Naar de ‘Republiek-Indonesia’” di Kanton—cetak biru awal republik Indonesia merdeka.',
  },
  1927: {
    label: 'Sidang Manila & Pendirian PARI',
    context: 'Mendirikan Partai Republik Indonesia (PARI) di Bangkok dan disidangkan di Manila sebagai Elias Fuentes.',
  },
  1932: {
    label: 'Penangkapan Hong Kong & Tiongkok',
    context: 'Setelah bertahun-tahun bergerak di Amoy dan Shanghai dengan nama samaran, ditangkap di Hong Kong Oktober 1932.',
  },
  1942: {
    label: 'Kepulangan & Madilog di Rawajati',
    context: 'Kembali dari Malaya setelah 20 tahun pengasingan dan menulis “Madilog” sebagai Iljas Hussein.',
  },
  1943: {
    label: 'Tambang Batu Bara Bayah & Romusha',
    context: 'Bekerja sebagai juru tulis di tambang Bayah (1943–1945) sambil menyaksikan kerja paksa romusha.',
  },
  1945: {
    label: 'Proklamasi & Kembali ke Politik',
    context: 'Pasca Proklamasi 17 Agustus 1945, muncul kembali di Jakarta, Surabaya, dan Jawa Tengah.',
  },
  1946: {
    label: 'Persatuan Perjuangan & Penahanan',
    context: 'Menghimpun lebih dari 140 organisasi di balik Program Minimum “Merdeka 100%” sebelum ditahan Maret 1946.',
  },
  1948: {
    label: 'Dari Penjara ke Penjara & Gerpolek',
    context: 'Menulis otobiografi tiga jilid dan menerbitkan “Gerpolek” menjelang Agresi Militer II.',
  },
  1949: {
    label: 'Gerilya Terakhir & Selopanggung',
    context: 'Memimpin gerilya di Jawa Timur hingga ditangkap dan dieksekusi di Selopanggung, 21 Februari 1949.',
  },
  1963: {
    label: 'Pahlawan Nasional (Keppres 53/1963)',
    context: 'Presiden Soekarno menetapkan Tan Malaka sebagai Pahlawan Nasional Indonesia pada 28 Maret 1963.',
  },
};

export function getLocalizedClusterField(
  cluster: StrainCluster,
  defaultCluster: StrainCluster | undefined,
  locale: Locale
): {
  archiveLabel: string;
  archiveTitle: string;
  machineLabel: string;
  originCity: string;
  summary: string;
  taxonomyDivergence: string;
} {
  const labelUnedited = !defaultCluster || cluster.archiveLabel === defaultCluster.archiveLabel;

  if (locale === 'en') {
    const enOverride = CLUSTER_EN_OVERRIDES[cluster.id];
    return {
      archiveLabel:
        labelUnedited && enOverride ? enOverride.archiveLabel : cluster.archiveLabel,
      archiveTitle: cluster.archiveTitle,
      machineLabel: cluster.machineLabel,
      originCity: cluster.originCity,
      summary: cluster.summary,
      taxonomyDivergence: cluster.taxonomyDivergence,
    };
  }
  const override = CLUSTER_ID_OVERRIDES[cluster.id];
  if (!override) {
    return {
      archiveLabel: cluster.archiveLabel,
      archiveTitle: cluster.archiveTitle,
      machineLabel: cluster.machineLabel,
      originCity: cluster.originCity,
      summary: cluster.summary,
      taxonomyDivergence: cluster.taxonomyDivergence,
    };
  }
  const titleUnedited = !defaultCluster || cluster.archiveTitle === defaultCluster.archiveTitle;
  const machineUnedited = !defaultCluster || cluster.machineLabel === defaultCluster.machineLabel;
  const originUnedited = !defaultCluster || cluster.originCity === defaultCluster.originCity;
  const summaryUnedited = !defaultCluster || cluster.summary === defaultCluster.summary;
  const divergenceUnedited =
    !defaultCluster || cluster.taxonomyDivergence === defaultCluster.taxonomyDivergence;

  return {
    archiveLabel:
      labelUnedited && override.archiveLabel ? override.archiveLabel : cluster.archiveLabel,
    archiveTitle: titleUnedited ? override.archiveTitle : cluster.archiveTitle,
    machineLabel: machineUnedited ? override.machineLabel : cluster.machineLabel,
    originCity: originUnedited && override.originCity ? override.originCity : cluster.originCity,
    summary: summaryUnedited ? override.summary : cluster.summary,
    taxonomyDivergence: divergenceUnedited
      ? override.taxonomyDivergence
      : cluster.taxonomyDivergence,
  };
}

export interface TranslationDictionary {
  pageTitle: string;
  languageSwitchAria: string;
  header: {
    clustersSubtitle: (count: number, subtitleText: string) => string;
    sheetsSummary: (total: string, dated: string, undated: string) => string;
    liveAnnounce: (modeLabel: string, year: number, clusterTitle?: string) => string;
  };
  viewport: {
    clusterLabelsAria: string;
    machinePrefix: string;
    archivePrefix: string;
    contextLostTitle: string;
    contextLostBody: string;
    clickTileHint: string;
    undatedShort: string;
  };
  dock: {
    regionAria: string;
    toggleControlsTitle: string;
    showControls: string;
    hideControls: string;
    taxonomy: string;
    layoutModeAria: string;
    layouts: Record<LayoutMode, string>;
    renderStyleLabel: string;
    renderStyleAria: string;
    renderStyles: Record<RenderStyle, string>;
    pauseTimelineAria: string;
    playTimelineAria: string;
    persistenceYearAria: string;
    toggleLabelsTitle: string;
    labels: string;
    resetTitle: string;
    reset: string;
    mapTitle: string;
    map: string;
    aboutTitle: (siteTitle: string) => string;
    about: string;
    calendarTitle: string;
    calendar: string;
    graphTitle: string;
    graph: string;
    adminTitle: string;
    admin: string;
    archiveIndex: string;
  };
  map: {
    ariaLabel: string;
    title: string;
    subtitle: (stops: number, plates: number) => string;
    closeAria: string;
    regionLabel: string;
    phaseLabel: string;
    allPhases: string;
    playJourney: string;
    pauseJourney: string;
    resetView: string;
    zoomIn: string;
    zoomOut: string;
    stopProgress: (current: number, total: number) => string;
    aliasLabel: string;
    countryLabel: string;
    coordinatesLabel: string;
    historicalNameLabel: string;
    jumpToCluster: string;
    linkedPlatesHeading: (count: number) => string;
    noLinkedPlates: string;
    prevStop: string;
    nextStop: string;
    dragHint: string;
    offlineBadge: string;
    stopsListHeading: string;
  };
  drawer: {
    ariaLabel: (title: string) => string;
    strainOf: (index: string, total: number) => string;
    closeAria: string;
    sheets: string;
    datedCount: (n: number) => string;
    peakYear: string;
    primarySurge: string;
    inYear: (year: number) => string;
    activeIndex: string;
    taxonomyDivergence: string;
    archivePrefix: string;
    machinePrefix: string;
    strainPersistence: (start: number, end: number) => string;
    selectYear: string;
    jumpToYearAria: (year: number, pct: number) => string;
    documentedPlates: (count: number) => string;
    selectToInspect: string;
    noPlatesYet: string;
    connectedStrains: string;
    noConnectionsYet: string;
    sheetsCount: (n: number) => string;
  };
  lightbox: {
    ariaLabel: (title?: string) => string;
    plateOf: (idx: number, total: number) => string;
    prevAria: string;
    nextAria: string;
    closeAria: string;
    undatedYear: (year: number) => string;
    inscribedSlogan: string;
    archivalNote: string;
    medium: string;
    dimensions: string;
    archivalReference: string;
    rightsLabel: string;
    edtfLabel: string;
    jsonLdLink: string;
    originBacklinkLabel: string;
    openOriginAsset: string;
    strainCluster: string;
  };
  indexModal: {
    ariaLabel: (siteTitle: string) => string;
    title: (siteTitle: string) => string;
    subtitle: (total: string, dated: string, undated: string, featured: number) => string;
    closeAria: string;
    searchSr: string;
    searchPlaceholder: string;
    eraFilterAria: string;
    allYears: string;
    clusterFilterSr: string;
    allStrains: (count: number) => string;
    noMatches: string;
    resetFilters: string;
    inspectPlateAria: (title: string) => string;
    locateIn3d: string;
    openOriginAsset: string;
  };
  about: {
    ariaLabel: (siteTitle: string) => string;
    kicker: string;
    closeAria: string;
    summaryCounts: (start: number, end: number, sheets: string, clusters: number) => string;
    section1Title: string;
    section1Before: string;
    section1Between: string;
    section1After: string;
    section2Title: string;
    metricClusters: string;
    metricPlates: string;
    metricSheets: string;
    metricSpan: string;
    section3Title: string;
    creatorLabel: string;
    buildLabel: string;
    buildBody: (curatorName: string) => string;
    navGuideLabel: string;
    navGuideBody: (start: number, end: number) => string;
    browseIndex: string;
    return3d: string;
  };
  admin: {
    ariaLabel: string;
    title: string;
    signedInSubtitle: (user: string) => string;
    unclaimedSubtitle: string;
    signInSubtitle: string;
    signOut: string;
    closeAria: string;
    checkingStatus: string;
    unclaimedIntroBefore: string;
    unclaimedIntroAfter: string;
    envManagedNotice: string;
    username: string;
    password: string;
    passwordPlaceholderNew: string;
    passwordPlaceholderCurrent: string;
    confirmPassword: string;
    confirmPasswordPlaceholder: string;
    passwordsMismatch: string;
    authFailed: string;
    verifying: string;
    createCredentialBtn: string;
    signInBtn: string;
    claimedMessage: (user: string) => string;
    signedInMessage: (user: string) => string;
    sectionsAria: string;
    platesTab: (count: number) => string;
    clustersTab: (count: number) => string;
    settingsTab: string;
    newPlate: string;
    newCluster: string;
    addPlateHeading: string;
    editPlateHeading: (code: string) => string;
    addClusterHeading: string;
    editClusterHeading: (label: string) => string;
    cancel: string;
    catalogCode: string;
    strainCluster: string;
    plateTitle: string;
    plateTitlePlaceholder: string;
    sloganId: string;
    sloganEn: string;
    year: string;
    yearPlaceholder: string;
    monthLabel: string;
    monthUnspecified: string;
    yearMonthOptionalHint: string;
    openCalendarPicker: string;
    closeCalendarPicker: string;
    calendarPickerTitle: string;
    clearYear: string;
    clearMonth: string;
    prevYear: string;
    nextYear: string;
    datedSheet: string;
    cityOrigin: string;
    collectiveCreator: string;
    medium: string;
    dimensions: string;
    repositoryRef: string;
    rightsPresetLabel: string;
    rightsCustomOption: string;
    rightsUriLabel: string;
    rightsUriPlaceholder: string;
    verifyRightsLink: string;
    edtfPreviewLabel: string;
    sourceUrlLabel: string;
    sourceUrlPlaceholder: string;
    sourceUrlHint: string;
    openOriginAsset: string;
    artworkMediaHeading: string;
    uploadImageBtn: string;
    uploadingImage: string;
    uploadReadyHint: string;
    uploadedGalleryLabel: string;
    uploadedNoneOption: string;
    customImageUrlLabel: string;
    customImageUrlPlaceholder: string;
    clearImageBtn: string;
    imagePreviewLabel: string;
    uploadSuccessMsg: (filename: string) => string;
    uploadError: string;
    avifPreset: string;
    avifNoneOption: string;
    woodcutMotif: string;
    accentInk: string;
    archivalNoteContext: string;
    saving: string;
    savePlateSqlite: string;
    updatePlate: string;
    addedPlateMsg: (code: string) => string;
    updatedPlateMsg: (code: string) => string;
    savePlateErr: string;
    deletedPlateMsg: string;
    deletedUploadMsg: (filename: string) => string;
    deletePlateErr: string;
    updatedClusterMsg: (label: string) => string;
    createdClusterMsg: (label: string) => string;
    deletedClusterMsg: (label: string) => string;
    updateClusterErr: string;
    deleteClusterBtn: string;
    confirmDeleteClusterBtn: string;
    filterPlatesSr: string;
    filterPlatesPlaceholder: string;
    filterClusterSr: string;
    allStrains: (count: number) => string;
    edit: string;
    confirm: string;
    deleteAria: (title: string) => string;
    sheetsCount: (n: number) => string;
    archiveLabelHud: string;
    machineLabelHud: string;
    fullArchivalTitle: string;
    originCityRegion: string;
    peakYear: string;
    clusterWorkCount: string;
    clusterScale: string;
    clusterConnections: string;
    strainSummary: string;
    taxonomyDivergenceNote: string;
    updating: string;
    createClusterBtn: string;
    saveStrainMetadata: string;
    emptyClustersHint: string;
    archiveIdentityHeading: string;
    siteTitleLabel: string;
    curatorNameLabel: string;
    subtitleEnLabel: string;
    subtitleIdLabel: string;
    sourceCreditEnLabel: string;
    sourceCreditIdLabel: string;
    aboutLeadEnLabel: string;
    aboutLeadIdLabel: string;
    aboutBodyEnLabel: string;
    aboutBodyIdLabel: string;
    timelineSpanHeading: string;
    spanStartLabel: string;
    spanEndLabel: string;
    defaultYearLabel: string;
    milestonesHeading: string;
    addMilestoneBtn: string;
    removeMilestoneBtn: string;
    milestoneYear: string;
    milestoneLabelEn: string;
    milestoneLabelId: string;
    milestoneContextEn: string;
    milestoneContextId: string;
    saveSettingsBtn: string;
    savedSettingsMsg: string;
    saveSettingsErr: string;
    collectionToolsHeading: string;
    exportArchiveBtn: string;
    importArchiveBtn: string;
    exportOkfBtn: string;
    importOkfBtn: string;
    exportDublinCoreBtn: string;
    exportDublinCoreXmlBtn: string;
    dublinCoreExportErrorMsg: string;
    okfBundleHint: string;
    okfExportErrorMsg: string;
    okfImportSuccessMsg: (clustersCount: number, platesCount: number) => string;
    okfImportErrorMsg: string;
    importSuccessMsg: (clustersCount: number, platesCount: number) => string;
    importErrorMsg: string;
    blankStarterHeading: string;
    blankStarterDesc: string;
    blankStarterTitlePlaceholder: string;
    blankStarterBtn: string;
    confirmBlankStarter: string;
    backupBeforeResetBtn: string;
    resetShowcaseBtn: string;
    confirmResetShowcase: string;
    blankStarterDoneMsg: string;
    resetShowcaseDoneMsg: string;
    collectionStats: (
      clustersCount: number,
      platesCount: number,
      spanStart: number,
      spanEnd: number
    ) => string;
    motifs: Record<ProceduralMotif, string>;
    inks: Record<ArchivePlate['accentInk'], string>;
    emptyDefaults: {
      collective: string;
      medium: string;
      repositorySuffix: string;
      clusterOriginCity: string;
      previewTitle: string;
      previewSlogan: string;
      previewDesc: string;
      milestoneLabel: (year: number) => string;
      milestoneContext: string;
      blankArchiveTitle: string;
    };
  };
  calendar: {
    ariaLabel: (siteTitle: string) => string;
    title: (siteTitle: string) => string;
    subtitle: (fullDated: number, partialOrUndated: number) => string;
    closeAria: string;
    searchSr: string;
    searchPlaceholder: string;
    clusterFilterSr: string;
    allSeries: (count: number) => string;
    allYears: string;
    yearCol: string;
    specialShelfLabel: string;
    yearOnlyCol: string;
    monthOnlyRow: string;
    undatedRow: string;
    cellAria: (label: string, count: number) => string;
    selectedOutput: (label: string, count: number) => string;
    worksCount: (count: number) => string;
    emptySelection: string;
    resetFilters: string;
    locateIn3d: string;
    openInGraph: string;
    openOriginAsset: string;
  };
  graph: {
    ariaLabel: (siteTitle: string) => string;
    title: (siteTitle: string) => string;
    subtitle: (nodes: number, edges: number) => string;
    closeAria: string;
    searchSr: string;
    searchPlaceholder: string;
    layersLabel: string;
    layerFilaments: string;
    layerArtworks: string;
    layerCollectives: string;
    layerCities: string;
    layerDates: string;
    zoomInAria: string;
    zoomOutAria: string;
    resetView: string;
    relayout: string;
    clearFocus: string;
    nodeTypes: {
      cluster: string;
      plate: string;
      collective: string;
      city: string;
      date: string;
    };
    edgeLabels: {
      filament: string;
      belongsTo: string;
      createdBy: string;
      locatedIn: string;
      publishedIn: string;
    };
    inspectorHint: string;
    connectionsCount: (count: number) => string;
    connectedNodesHeading: string;
    inspectArtwork: string;
    openOriginAsset: string;
    focusIn3d: string;
    viewInCalendar: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    pageTitle: 'SPORA MALAKA — Tan Malaka 1897–1963 Archive & Exile Map',
    languageSwitchAria: 'Switch application language',
    header: {
      clustersSubtitle: (count, subtitleText) => `${count} clusters · ${subtitleText}`,
      sheetsSummary: (total, dated, undated) =>
        `${total} works · ${dated} dated · ${undated} undated`,
      liveAnnounce: (modeLabel, year, clusterTitle) =>
        `Layout mode: ${modeLabel}. Active year: ${year}.${
          clusterTitle ? ` Inspecting ${clusterTitle}.` : ''
        }`,
    },
    viewport: {
      clusterLabelsAria: 'Cluster spatial labels',
      machinePrefix: 'machine:',
      archivePrefix: 'archive:',
      contextLostTitle: 'WebGL Viewport Paused',
      contextLostBody:
        'The graphics context was interrupted. Reload the view or browse the cataloged artworks directly through the Archive Index below.',
      clickTileHint: 'Click tile to inspect artwork',
      undatedShort: 'Undated',
    },
    dock: {
      regionAria: 'Archive viewport controls',
      toggleControlsTitle: 'Toggle controls (H)',
      showControls: 'Show Controls',
      hideControls: 'Hide Controls',
      taxonomy: 'Taxonomy',
      layoutModeAria: 'Cluster layout mode',
      layouts: {
        archive: 'Archive',
        machine: 'Machine',
        timeline: 'Timeline',
      },
      renderStyleLabel: 'View',
      renderStyleAria: '3D cluster visualization style',
      renderStyles: {
        spatial: 'Spheres',
        particles: 'Particles',
      },
      pauseTimelineAria: 'Pause timeline sweep',
      playTimelineAria: 'Play timeline sweep',
      persistenceYearAria: 'Series persistence year',
      toggleLabelsTitle: 'Toggle 3D taxonomy annotations',
      labels: 'Labels',
      resetTitle: 'Reset camera overview',
      reset: 'Reset',
      mapTitle: 'Journey & Exile Map (1897–1963)',
      map: 'Map',
      aboutTitle: (siteTitle) => `About ${siteTitle}`,
      about: 'About',
      calendarTitle: 'Publication Calendar (Year & Month Matrix)',
      calendar: 'Calendar',
      graphTitle: 'Knowledge Graph of Connected Entities',
      graph: 'Graph',
      adminTitle: 'Admin Archive & Curation Manager',
      admin: 'Admin',
      archiveIndex: 'Archive Index',
    },
    map: {
      ariaLabel: 'Tan Malaka Journey and Exile Map',
      title: 'SPORA MALAKA — Journey & Exile Map',
      subtitle: (stops, plates) =>
        `${stops} chronological stops (1897–1963) · ${plates} cataloged plates linked by geography`,
      closeAria: 'Close journey map',
      regionLabel: 'Region',
      phaseLabel: 'Phase',
      allPhases: 'All Phases',
      playJourney: 'Play Route',
      pauseJourney: 'Pause',
      resetView: 'Reset Map',
      zoomIn: 'Zoom in map',
      zoomOut: 'Zoom out map',
      stopProgress: (current, total) => `Stop ${current} / ${total}`,
      aliasLabel: 'Alias Used',
      countryLabel: 'Territory / State',
      coordinatesLabel: 'Coordinates',
      historicalNameLabel: 'Historical Name',
      jumpToCluster: 'Jump to 3D Cluster',
      linkedPlatesHeading: (count) => `Linked Archive Plates (${count})`,
      noLinkedPlates: 'No archive plates currently mapped to this stop.',
      prevStop: 'Previous Stop',
      nextStop: 'Next Stop',
      dragHint: 'Drag map to pan · Scroll to zoom · Click any marker',
      offlineBadge: 'Offline Natural Earth Cartography',
      stopsListHeading: 'Chronological Route',
    },
    drawer: {
      ariaLabel: (title) => `Cluster details: ${title}`,
      strainOf: (index, total) => `Series ${index} / ${total}`,
      closeAria: 'Close series inspector',
      sheets: 'Works',
      datedCount: (n) => `${n} dated`,
      peakYear: 'Peak Year',
      primarySurge: 'Primary surge',
      inYear: (year) => `In ${year}`,
      activeIndex: 'Active index',
      taxonomyDivergence: 'Taxonomy Divergence',
      archivePrefix: 'archive:',
      machinePrefix: 'machine:',
      strainPersistence: (start, end) => `Series Persistence (${start}–${end})`,
      selectYear: 'Select year',
      jumpToYearAria: (year, pct) => `Jump to ${year}, persistence ${pct} percent`,
      documentedPlates: (count) => `Documented Works (${count})`,
      selectToInspect: 'Select to inspect',
      noPlatesYet: 'No cataloged works in this series yet. Add artworks via Admin.',
      connectedStrains: 'Connected Visual Series',
      noConnectionsYet: 'No connected series linked yet.',
      sheetsCount: (n) => `${n} works`,
    },
    lightbox: {
      ariaLabel: (title) => (title ? `Archival work: ${title}` : 'Artwork viewer'),
      plateOf: (idx, total) => `Work ${idx} / ${total}`,
      prevAria: 'Previous work',
      nextAria: 'Next work',
      closeAria: 'Close artwork lightbox',
      undatedYear: (year) => `c. ${year} (undated)`,
      inscribedSlogan: 'Inscription / Title Variant (Original / Translation)',
      archivalNote: 'Curatorial Note',
      medium: 'Medium',
      dimensions: 'Dimensions',
      archivalReference: 'Repository / Source',
      rightsLabel: 'Rights / License',
      edtfLabel: 'EDTF Date',
      jsonLdLink: 'JSON-LD Record',
      originBacklinkLabel: 'Origin Asset Backlink',
      openOriginAsset: 'Open Original Source',
      strainCluster: 'Series Cluster',
    },
    indexModal: {
      ariaLabel: (siteTitle) => `${siteTitle} Archive Index`,
      title: (siteTitle) => `${siteTitle} — Catalog Index`,
      subtitle: (total, dated, undated, featured) =>
        `${total} cataloged works · ${dated} dated · ${undated} undated · ${featured} featured study plates`,
      closeAria: 'Close archive index',
      searchSr: 'Search cataloged artworks',
      searchPlaceholder: 'Search titles, aliases, slogans, cities, catalog codes...',
      eraFilterAria: 'Filter by year span',
      allYears: 'All Years',
      clusterFilterSr: 'Filter by series cluster',
      allStrains: (count) => `All ${count} Series`,
      noMatches: 'No artworks match your current search criteria.',
      resetFilters: 'Reset Filters',
      inspectPlateAria: (title) => `Inspect work ${title}`,
      locateIn3d: 'Locate in 3D',
      openOriginAsset: 'Origin',
    },
    about: {
      ariaLabel: (siteTitle) => `About ${siteTitle}`,
      kicker: 'About · Archival Colophon',
      closeAria: 'Close about page',
      summaryCounts: (start, end, sheets, clusters) =>
        `Spanning ${start} to ${end}, this living collection maps ${sheets} cataloged works across ${clusters} thematic series in an interactive 3D spatial archive.`,
      section1Title: '01. Curatorial vs. Machine Taxonomy',
      section1Before: 'Each 3D cluster pairs two readings: human curatorial classification (',
      section1Between: ') against automated visual labeling (',
      section1After:
        '). Switching layout modes in the bottom dock morphs the constellation between archival lineage, computer-vision similarity, and chronological drift.',
      section2Title: '02. Provenance & Visual Lineage',
      metricClusters: 'Series Clusters',
      metricPlates: 'Study Plates',
      metricSheets: 'Cataloged Works',
      metricSpan: 'Time Span',
      section3Title: '03. Credits & Navigation',
      creatorLabel: 'Conceived & Curated by',
      buildLabel: 'Platform & Curation Engine',
      buildBody: (curatorName) =>
        `Conceived by ${curatorName} and built with the help of Google AI Studio on a reusable 3D archival platform with SQLite persistence, custom image uploads, offline historical cartography, and portable JSON collections.`,
      navGuideLabel: 'Navigation Guide',
      navGuideBody: (start, end) =>
        `Drag to orbit · Scroll to zoom · Click any sphere to inspect works · Open Map for the 1897–1963 exile route · Scrub years ${start}–${end} · Press H to hide controls`,
      browseIndex: 'Browse Archive Index',
      return3d: 'Return to 3D Archive',
    },
    admin: {
      ariaLabel: 'Admin Archive & Curation Manager',
      title: 'Archive Admin',
      signedInSubtitle: (user) => `Signed in as ${user} · SQLite live catalog`,
      unclaimedSubtitle: 'First-run setup · Claim administrator credential',
      signInSubtitle: 'Sign in to manage artworks, series, and archive settings',
      signOut: 'Sign Out',
      closeAria: 'Close admin panel',
      checkingStatus: 'Checking admin status…',
      unclaimedIntroBefore:
        'No admin password is set yet. Choose your administrator username and password below to initialize and lock the archive manager in SQLite. You can also override this anytime via ',
      unclaimedIntroAfter: ' in server secrets.',
      envManagedNotice: 'Admin authentication is managed by server environment credentials.',
      username: 'Username',
      password: 'Password',
      passwordPlaceholderNew: 'Minimum 8 characters',
      passwordPlaceholderCurrent: 'Enter password',
      confirmPassword: 'Confirm Password',
      confirmPasswordPlaceholder: 'Re-enter password',
      passwordsMismatch: 'Passwords do not match.',
      authFailed: 'Authentication failed.',
      verifying: 'Verifying…',
      createCredentialBtn: 'Create Admin Credential',
      signInBtn: 'Sign In',
      claimedMessage: (user) => `Admin account "${user}" claimed and signed in.`,
      signedInMessage: (user) => `Signed in as ${user}.`,
      sectionsAria: 'Admin sections',
      platesTab: (count) => `Artworks (${count})`,
      clustersTab: (count) => `Series (${count})`,
      settingsTab: 'Settings & Collection',
      newPlate: 'New Artwork',
      newCluster: 'New Series',
      addPlateHeading: 'Add Artwork to Archive',
      editPlateHeading: (code) => `Edit Artwork · ${code}`,
      addClusterHeading: 'Create New Visual Series',
      editClusterHeading: (label) => `Edit Series · ${label}`,
      cancel: 'Cancel',
      catalogCode: 'Catalog Code',
      strainCluster: 'Series Cluster',
      plateTitle: 'Title',
      plateTitlePlaceholder: 'e.g. Naar de Republiek Indonesia — Pamphlet Scan',
      sloganId: 'Subtitle / Primary Inscription',
      sloganEn: 'English Gloss / Translation',
      year: 'Year (optional)',
      yearPlaceholder: 'e.g. 1925 or leave blank',
      monthLabel: 'Month (optional)',
      monthUnspecified: '— Unspecified —',
      yearMonthOptionalHint: 'Year, month, or both are optional.',
      openCalendarPicker: 'Calendar',
      closeCalendarPicker: 'Hide',
      calendarPickerTitle: 'Publish Date Calendar Picker (Year / Month)',
      clearYear: 'Clear Year',
      clearMonth: 'Clear Month',
      prevYear: 'Previous year',
      nextYear: 'Next year',
      datedSheet: 'Dated work',
      cityOrigin: 'City / Origin',
      collectiveCreator: 'Author / Alias / Collective',
      medium: 'Medium',
      dimensions: 'Dimensions',
      repositoryRef: 'Repository / Collection Source',
      rightsPresetLabel: 'Rights / License Preset',
      rightsCustomOption: 'Custom Rights URI…',
      rightsUriLabel: 'Rights Statement URI (dcterms:rights)',
      rightsUriPlaceholder: 'https://creativecommons.org/publicdomain/mark/1.0/',
      verifyRightsLink: 'Verify',
      edtfPreviewLabel: 'EDTF:',
      sourceUrlLabel: 'Origin Asset URL / Weblink (optional)',
      sourceUrlPlaceholder: 'https://commons.wikimedia.org/wiki/File:...',
      sourceUrlHint: 'Backlink to original institutional record or source page (https:// or http://).',
      openOriginAsset: 'Origin',
      artworkMediaHeading: 'Artwork Image (Upload or External URL)',
      uploadImageBtn: 'Upload Image File',
      uploadingImage: 'Uploading…',
      uploadReadyHint: 'Supports AVIF, WebP, PNG, JPEG, GIF up to 5 MB. Stored locally in data/uploads/.',
      uploadedGalleryLabel: 'Previously Uploaded Files',
      uploadedNoneOption: 'Select from uploaded images…',
      customImageUrlLabel: 'Active Image URL or Path',
      customImageUrlPlaceholder: '/uploads/my-art.webp or https://example.com/art.jpg',
      clearImageBtn: 'Clear Image',
      imagePreviewLabel: 'Live Artwork Preview',
      uploadSuccessMsg: (filename) => `Uploaded "${filename}" and attached to this artwork.`,
      uploadError: 'Could not upload artwork image.',
      avifPreset: 'Starter Showcase Scan (optional)',
      avifNoneOption: 'None (Catalog reference only)',
      woodcutMotif: 'Archival Tag Motif',
      accentInk: 'Accent Ink',
      archivalNoteContext: 'Curatorial Note / Context',
      saving: 'Saving…',
      savePlateSqlite: 'Save Artwork to SQLite',
      updatePlate: 'Update Artwork',
      addedPlateMsg: (code) => `Added artwork ${code} to SQLite archive.`,
      updatedPlateMsg: (code) => `Updated artwork ${code}.`,
      savePlateErr: 'Could not save artwork.',
      deletedPlateMsg: 'Artwork deleted from SQLite archive.',
      deletedUploadMsg: (filename) => `Removed uploaded file "${filename}".`,
      deletePlateErr: 'Could not delete artwork.',
      updatedClusterMsg: (label) => `Updated series "${label}".`,
      createdClusterMsg: (label) => `Created new 3D series "${label}".`,
      deletedClusterMsg: (label) => `Deleted series "${label}" and its artworks.`,
      updateClusterErr: 'Could not save series.',
      deleteClusterBtn: 'Delete Series',
      confirmDeleteClusterBtn: 'Confirm Delete Series',
      filterPlatesSr: 'Filter artworks',
      filterPlatesPlaceholder: 'Filter artworks by code, title, alias, or inscription…',
      filterClusterSr: 'Filter artworks by series',
      allStrains: (count) => `All ${count} Series`,
      edit: 'Edit',
      confirm: 'Confirm',
      deleteAria: (title) => `Delete ${title}`,
      sheetsCount: (n) => `${n} works`,
      archiveLabelHud: 'Archive Label (3D HUD)',
      machineLabelHud: 'Machine Vision Label (3D HUD)',
      fullArchivalTitle: 'Full Series Title',
      originCityRegion: 'Origin City / Region',
      peakYear: 'Peak Year',
      clusterWorkCount: 'Cataloged Works Count',
      clusterScale: '3D Sphere Scale (1.0–2.4)',
      clusterConnections: 'Connected Visual Series',
      strainSummary: 'Series Summary',
      taxonomyDivergenceNote: 'Taxonomy Divergence Note (Curator vs. Machine)',
      updating: 'Saving…',
      createClusterBtn: 'Create 3D Series',
      saveStrainMetadata: 'Save Series Changes',
      emptyClustersHint: 'Create your first series before adding individual artworks.',
      archiveIdentityHeading: 'Archive Identity & Curatorial Copy',
      siteTitleLabel: 'Archive Brand Title',
      curatorNameLabel: 'Curator / Owner Name',
      subtitleEnLabel: 'Subtitle (English)',
      subtitleIdLabel: 'Subtitle (Indonesian)',
      sourceCreditEnLabel: 'Footer Attribution (English)',
      sourceCreditIdLabel: 'Footer Attribution (Indonesian)',
      aboutLeadEnLabel: 'About Lead Paragraph (English)',
      aboutLeadIdLabel: 'About Lead Paragraph (Indonesian)',
      aboutBodyEnLabel: 'About Provenance / Collection Body (English)',
      aboutBodyIdLabel: 'About Provenance / Collection Body (Indonesian)',
      timelineSpanHeading: 'Timeline Span & Milestones',
      spanStartLabel: 'Start Year',
      spanEndLabel: 'End Year',
      defaultYearLabel: 'Initial Focus Year',
      milestonesHeading: 'Timeline Milestones',
      addMilestoneBtn: 'Add Milestone',
      removeMilestoneBtn: 'Remove',
      milestoneYear: 'Year',
      milestoneLabelEn: 'Milestone Label (EN)',
      milestoneLabelId: 'Milestone Label (ID)',
      milestoneContextEn: 'Historical Context (EN)',
      milestoneContextId: 'Historical Context (ID)',
      saveSettingsBtn: 'Save Archive Settings',
      savedSettingsMsg: 'Archive branding, timeline, and settings saved.',
      saveSettingsErr: 'Could not save archive settings.',
      collectionToolsHeading: 'Collection Portability & Starter Templates',
      exportArchiveBtn: 'Export JSON',
      importArchiveBtn: 'Import JSON',
      exportOkfBtn: 'Export OKF v0.3 (.zip)',
      importOkfBtn: 'Import OKF v0.3 (.zip / .md)',
      exportDublinCoreBtn: 'Export Dublin Core (JSON-LD)',
      exportDublinCoreXmlBtn: 'Dublin Core (RDF/XML)',
      dublinCoreExportErrorMsg: 'Could not export Dublin Core / Schema.org metadata.',
      okfBundleHint:
        'Open Knowledge Format v0.3 exports an asset-complete Markdown + YAML knowledge base (index.md, log.md, series/*.md, artworks/*.md, assets/index.md, and bundled image files in assets/), alongside Dublin Core + Schema.org JSON-LD / RDF-XML exports for GLAM catalogs.',
      okfExportErrorMsg: 'Could not export OKF v0.3 bundle.',
      okfImportSuccessMsg: (clustersCount, platesCount) =>
        `Imported OKF v0.3 bundle (${clustersCount} series, ${platesCount} artworks).`,
      okfImportErrorMsg: 'Invalid OKF v0.3 bundle (.zip or Markdown files).',
      importSuccessMsg: (clustersCount, platesCount) =>
        `Imported collection (${clustersCount} series, ${platesCount} artworks).`,
      importErrorMsg: 'Invalid archive JSON file.',
      blankStarterHeading: 'Start Blank Archive (8-Cluster Scaffold)',
      blankStarterDesc:
        'Resets the catalog to a clean 8-cluster SPORA MALAKA scaffold (zero sample plates) so you can upload and curate your own research archive from scratch. Export a JSON backup first if you want to keep current edits.',
      blankStarterTitlePlaceholder: 'New Archive Title (optional, defaults to SPORA MALAKA)',
      blankStarterBtn: 'Start Blank Archive',
      confirmBlankStarter: 'Confirm Blank Reset',
      backupBeforeResetBtn: 'Export JSON Backup',
      resetShowcaseBtn: 'Restore SPORA MALAKA',
      confirmResetShowcase: 'Confirm Restore',
      blankStarterDoneMsg: 'Initialized clean 8-cluster SPORA MALAKA blank scaffold.',
      resetShowcaseDoneMsg: 'Restored default SPORA MALAKA (1897–1963) archive.',
      collectionStats: (clustersCount, platesCount, spanStart, spanEnd) =>
        `${clustersCount} clusters · ${platesCount} works · ${spanStart}–${spanEnd}`,
      motifs: {
        barricade: 'Barricade',
        wayang: 'Wayang Shadow Puppet',
        fist: 'Raised Fist',
        dome: 'Civic Dome',
        candle: 'Vigil Candle',
        banner: 'Proclamation Banner',
        stencil: 'Wall Stencil',
        rice: 'Rice Harvest Sheaf',
        megaphone: 'Street Megaphone',
        type: 'Letterpress Type',
        puppet: 'Satire Figure',
        umbrella: 'State Umbrella',
      },
      inks: {
        crimson: 'Crimson Red',
        vermilion: 'Vermilion Ink',
        ochre: 'Archival Ochre',
        charcoal: 'Charcoal Black',
      },
      emptyDefaults: {
        collective: 'Research Collective',
        medium: 'Archival scan / document',
        repositorySuffix: 'Collection',
        clusterOriginCity: 'Archive',
        previewTitle: 'Plate Preview',
        previewSlogan: 'STUDY PREVIEW',
        previewDesc: 'Preview',
        milestoneLabel: (year) => `${year} Milestone`,
        milestoneContext: 'Key biographical or historical turning point.',
        blankArchiveTitle: 'SPORA MALAKA',
      },
    },
    calendar: {
      ariaLabel: (siteTitle) => `${siteTitle} Publication Calendar`,
      title: (siteTitle) => `${siteTitle} — Archive Calendar`,
      subtitle: (fullDated, partialOrUndated) =>
        `${fullDated} month-dated works · ${partialOrUndated} year-only, month-only, or undated works`,
      closeAria: 'Close publication calendar',
      searchSr: 'Filter calendar works',
      searchPlaceholder: 'Filter artworks by title, alias, city, or catalog code…',
      clusterFilterSr: 'Filter calendar by series',
      allSeries: (count) => `All ${count} Series`,
      allYears: 'All Years',
      yearCol: 'Year',
      specialShelfLabel: 'Partial / Undated',
      yearOnlyCol: 'Year only',
      monthOnlyRow: 'Month only (no year)',
      undatedRow: 'Undated (no month/year)',
      cellAria: (label, count) => `${label}: ${count} artworks`,
      selectedOutput: (label, count) => `${label} — ${count} works shown`,
      worksCount: (count) => `${count} ${count === 1 ? 'work' : 'works'}`,
      emptySelection: 'No artworks match the selected month, year, or filter.',
      resetFilters: 'Show All Periods',
      locateIn3d: 'Locate in 3D',
      openInGraph: 'View in Graph',
      openOriginAsset: 'Origin',
    },
    graph: {
      ariaLabel: (siteTitle) => `${siteTitle} Knowledge Graph`,
      title: (siteTitle) => `${siteTitle} — Knowledge Graph`,
      subtitle: (nodes, edges) =>
        `${nodes} interconnected nodes · ${edges} relationships across series, works, aliases, places & dates`,
      closeAria: 'Close knowledge graph',
      searchSr: 'Search nodes in knowledge graph',
      searchPlaceholder: 'Jump to series, artwork, alias, city, or date…',
      layersLabel: 'Graph Layers',
      layerFilaments: 'Series Links',
      layerArtworks: 'Artworks',
      layerCollectives: 'Authors / Aliases',
      layerCities: 'Cities',
      layerDates: 'Dates',
      zoomInAria: 'Zoom in graph',
      zoomOutAria: 'Zoom out graph',
      resetView: 'Fit View',
      relayout: 'Re-balance',
      clearFocus: 'Clear Focus',
      nodeTypes: {
        cluster: 'Series Cluster',
        plate: 'Archival Plate',
        collective: 'Author / Alias',
        city: 'City / Origin',
        date: 'Publish Period',
      },
      edgeLabels: {
        filament: 'Linked Series',
        belongsTo: 'In Series',
        createdBy: 'Creator',
        locatedIn: 'Origin',
        publishedIn: 'Published',
      },
      inspectorHint:
        'Click any node to spotlight its connected neighborhood across series, aliases, origins, and dates. Drag nodes to rearrange or use mouse wheel to zoom.',
      connectionsCount: (count) => `${count} direct connections`,
      connectedNodesHeading: 'Connected Nodes',
      inspectArtwork: 'Inspect Artwork',
      openOriginAsset: 'Open Origin Link',
      focusIn3d: 'Focus in 3D Scene',
      viewInCalendar: 'View in Calendar',
    },
  },
  id: {
    pageTitle: 'SPORA MALAKA — Arsip & Peta Pengasingan Tan Malaka 1897–1963',
    languageSwitchAria: 'Ganti bahasa aplikasi',
    header: {
      clustersSubtitle: (count, subtitleText) => `${count} klaster · ${subtitleText}`,
      sheetsSummary: (total, dated, undated) =>
        `${total} karya · ${dated} bertanggal · ${undated} tanpa tanggal`,
      liveAnnounce: (modeLabel, year, clusterTitle) =>
        `Mode tata letak: ${modeLabel}. Tahun aktif: ${year}.${
          clusterTitle ? ` Memeriksa ${clusterTitle}.` : ''
        }`,
    },
    viewport: {
      clusterLabelsAria: 'Label spasial klaster',
      machinePrefix: 'mesin:',
      archivePrefix: 'arsip:',
      contextLostTitle: 'Tampilan WebGL Dijeda',
      contextLostBody:
        'Konteks grafis terputus. Muat ulang tampilan atau telusuri langsung karya terkatalog melalui Indeks Arsip di bawah.',
      clickTileHint: 'Klik ubin untuk melihat karya',
      undatedShort: 'Tanpa tanggal',
    },
    dock: {
      regionAria: 'Kontrol tampilan arsip',
      toggleControlsTitle: 'Sembunyikan/tampilkan kontrol (H)',
      showControls: 'Tampilkan Kontrol',
      hideControls: 'Sembunyikan Kontrol',
      taxonomy: 'Taksonomi',
      layoutModeAria: 'Mode tata letak klaster',
      layouts: {
        archive: 'Arsip',
        machine: 'Mesin',
        timeline: 'Linimasa',
      },
      renderStyleLabel: 'Tampilan',
      renderStyleAria: 'Gaya visualisasi klaster 3D',
      renderStyles: {
        spatial: 'Bola',
        particles: 'Partikel',
      },
      pauseTimelineAria: 'Jeda putaran linimasa',
      playTimelineAria: 'Putar linimasa',
      persistenceYearAria: 'Tahun keberlangsungan seri',
      toggleLabelsTitle: 'Tampilkan/sembunyikan anotasi taksonomi 3D',
      labels: 'Label',
      resetTitle: 'Atur ulang sudut kamera',
      reset: 'Atur Ulang',
      mapTitle: 'Peta Perjalanan & Pengasingan (1897–1963)',
      map: 'Peta',
      aboutTitle: (siteTitle) => `Tentang ${siteTitle}`,
      about: 'Tentang',
      calendarTitle: 'Kalender Publikasi (Matriks Tahun & Bulan)',
      calendar: 'Kalender',
      graphTitle: 'Graf Pengetahuan Entitas Terhubung',
      graph: 'Graf',
      adminTitle: 'Pengelola Arsip & Kurasi Admin',
      admin: 'Admin',
      archiveIndex: 'Indeks Arsip',
    },
    map: {
      ariaLabel: 'Peta Perjalanan dan Pengasingan Tan Malaka',
      title: 'SPORA MALAKA — Peta Perjalanan & Pengasingan',
      subtitle: (stops, plates) =>
        `${stops} titik kronologis (1897–1963) · ${plates} karya arsip tertaut secara geografis`,
      closeAria: 'Tutup peta perjalanan',
      regionLabel: 'Wilayah',
      phaseLabel: 'Fase',
      allPhases: 'Semua Fase',
      playJourney: 'Putar Rute',
      pauseJourney: 'Jeda',
      resetView: 'Atur Ulang',
      zoomIn: 'Perbesar peta',
      zoomOut: 'Perkecil peta',
      stopProgress: (current, total) => `Titik ${current} / ${total}`,
      aliasLabel: 'Nama Samaran',
      countryLabel: 'Wilayah / Negara',
      coordinatesLabel: 'Koordinat',
      historicalNameLabel: 'Nama Historis',
      jumpToCluster: 'Buka Klaster 3D',
      linkedPlatesHeading: (count) => `Karya Arsip Terkait (${count})`,
      noLinkedPlates: 'Belum ada karya arsip yang ditautkan langsung ke titik ini.',
      prevStop: 'Titik Sebelumnya',
      nextStop: 'Titik Berikutnya',
      dragHint: 'Seret peta untuk menggeser · Gulir untuk zoom · Klik penanda',
      offlineBadge: 'Kartografi Natural Earth Luring',
      stopsListHeading: 'Rute Kronologis',
    },
    drawer: {
      ariaLabel: (title) => `Detail klaster: ${title}`,
      strainOf: (index, total) => `Seri ${index} / ${total}`,
      closeAria: 'Tutup inspektor seri',
      sheets: 'Karya',
      datedCount: (n) => `${n} bertanggal`,
      peakYear: 'Tahun Puncak',
      primarySurge: 'Puncak utama',
      inYear: (year) => `Pada ${year}`,
      activeIndex: 'Indeks aktif',
      taxonomyDivergence: 'Divergensi Taksonomi',
      archivePrefix: 'arsip:',
      machinePrefix: 'mesin:',
      strainPersistence: (start, end) => `Keberlangsungan Seri (${start}–${end})`,
      selectYear: 'Pilih tahun',
      jumpToYearAria: (year, pct) => `Lompat ke ${year}, keberlangsungan ${pct} persen`,
      documentedPlates: (count) => `Karya yang Terdokumentasi (${count})`,
      selectToInspect: 'Pilih untuk melihat',
      noPlatesYet: 'Belum ada karya terkatalog di seri ini. Tambahkan melalui Admin.',
      connectedStrains: 'Seri Visual Terkait',
      noConnectionsYet: 'Belum ada seri terhubung.',
      sheetsCount: (n) => `${n} karya`,
    },
    lightbox: {
      ariaLabel: (title) => (title ? `Karya arsip: ${title}` : 'Penampil karya'),
      plateOf: (idx, total) => `Karya ${idx} / ${total}`,
      prevAria: 'Karya sebelumnya',
      nextAria: 'Karya berikutnya',
      closeAria: 'Tutup penampil karya',
      undatedYear: (year) => `sekitar ${year} (tanpa tanggal)`,
      inscribedSlogan: 'Inskripsi / Varian Judul (Asli / Terjemahan)',
      archivalNote: 'Catatan Kuratorial',
      medium: 'Medium',
      dimensions: 'Dimensi',
      archivalReference: 'Repositori / Sumber',
      rightsLabel: 'Pernyataan Hak / Lisensi',
      edtfLabel: 'Tanggal EDTF',
      jsonLdLink: 'Data JSON-LD',
      originBacklinkLabel: 'Tautan ke Aset Sumber',
      openOriginAsset: 'Buka Sumber Asli',
      strainCluster: 'Klaster Seri',
    },
    indexModal: {
      ariaLabel: (siteTitle) => `Indeks Arsip ${siteTitle}`,
      title: (siteTitle) => `${siteTitle} — Indeks Katalog`,
      subtitle: (total, dated, undated, featured) =>
        `${total} karya terkatalog · ${dated} bertanggal · ${undated} tanpa tanggal · ${featured} karya kajian pilihan`,
      closeAria: 'Tutup indeks arsip',
      searchSr: 'Cari karya arsip',
      searchPlaceholder: 'Cari judul, nama samaran, slogan, kota, atau kode katalog...',
      eraFilterAria: 'Saring menurut rentang tahun',
      allYears: 'Semua Tahun',
      clusterFilterSr: 'Saring menurut klaster seri',
      allStrains: (count) => `Semua ${count} Seri`,
      noMatches: 'Tidak ada karya yang cocok dengan kriteria pencarian Anda.',
      resetFilters: 'Atur Ulang Filter',
      inspectPlateAria: (title) => `Lihat karya ${title}`,
      locateIn3d: 'Temukan di 3D',
      openOriginAsset: 'Asal',
    },
    about: {
      ariaLabel: (siteTitle) => `Tentang ${siteTitle}`,
      kicker: 'Tentang · Kolofon Arsip',
      closeAria: 'Tutup halaman tentang',
      summaryCounts: (start, end, sheets, clusters) =>
        `Membentang dari ${start} hingga ${end}, koleksi ini memetakan ${sheets} karya terkatalog ke dalam ${clusters} seri tematik pada arsip spasial 3D interaktif.`,
      section1Title: '01. Taksonomi Kuratorial vs. Mesin',
      section1Before: 'Setiap klaster 3D memasangkan dua pembacaan: klasifikasi kurator manusia (',
      section1Between: ') berhadapan dengan pelabelan visual otomatis (',
      section1After:
        '). Mengganti mode tata letak di bilah bawah mengubah susunan konstelasi antara silsilah arsip, kemiripan menurut visi komputer, dan pergeseran kronologis.',
      section2Title: '02. Provenansi & Silsilah Visual',
      metricClusters: 'Klaster Seri',
      metricPlates: 'Karya Kajian',
      metricSheets: 'Karya Terkatalog',
      metricSpan: 'Rentang Waktu',
      section3Title: '03. Kredit & Panduan',
      creatorLabel: 'Digagas & Dikurasi oleh',
      buildLabel: 'Platform & Mesin Kurasi',
      buildBody: (curatorName) =>
        `Digagas oleh ${curatorName} dan dibangun dengan bantuan Google AI Studio di atas platform arsip 3D yang dapat digunakan kembali, dengan penyimpanan SQLite, unggahan gambar, peta sejarah luring, dan koleksi JSON portabel.`,
      navGuideLabel: 'Panduan Navigasi',
      navGuideBody: (start, end) =>
        `Seret untuk memutar tampilan · Gulir untuk memperbesar · Klik bola untuk melihat karya · Buka Peta untuk rute pengasingan 1897–1963 · Geser tahun ${start}–${end} · Tekan H untuk menyembunyikan kontrol`,
      browseIndex: 'Jelajahi Indeks Arsip',
      return3d: 'Kembali ke Arsip 3D',
    },
    admin: {
      ariaLabel: 'Pengelola Arsip & Kurasi Admin',
      title: 'Admin Arsip',
      signedInSubtitle: (user) => `Masuk sebagai ${user} · Katalog SQLite langsung`,
      unclaimedSubtitle: 'Pengaturan awal · Klaim kredensial administrator',
      signInSubtitle: 'Masuk untuk mengelola karya seni, seri, dan pengaturan arsip',
      signOut: 'Keluar',
      closeAria: 'Tutup panel admin',
      checkingStatus: 'Memeriksa status admin…',
      unclaimedIntroBefore:
        'Belum ada kata sandi admin yang ditetapkan. Pilih nama pengguna dan kata sandi administrator di bawah untuk menginisialisasi dan mengunci pengelola arsip di SQLite. Anda juga dapat menimpanya kapan saja melalui ',
      unclaimedIntroAfter: ' di konfigurasi rahasia server.',
      envManagedNotice:
        'Autentikasi admin dikelola melalui kredensial yang ditetapkan di variabel lingkungan server.',
      username: 'Nama Pengguna',
      password: 'Kata Sandi',
      passwordPlaceholderNew: 'Minimal 8 karakter',
      passwordPlaceholderCurrent: 'Masukkan kata sandi',
      confirmPassword: 'Konfirmasi Kata Sandi',
      confirmPasswordPlaceholder: 'Masukkan ulang kata sandi',
      passwordsMismatch: 'Kata sandi tidak cocok.',
      authFailed: 'Autentikasi gagal.',
      verifying: 'Memverifikasi…',
      createCredentialBtn: 'Buat Kredensial Admin',
      signInBtn: 'Masuk',
      claimedMessage: (user) => `Akun admin "${user}" berhasil diklaim dan masuk.`,
      signedInMessage: (user) => `Berhasil masuk sebagai ${user}.`,
      sectionsAria: 'Bagian admin',
      platesTab: (count) => `Karya (${count})`,
      clustersTab: (count) => `Seri (${count})`,
      settingsTab: 'Pengaturan & Koleksi',
      newPlate: 'Karya Baru',
      newCluster: 'Seri Baru',
      addPlateHeading: 'Tambah Karya ke Arsip',
      editPlateHeading: (code) => `Sunting Karya · ${code}`,
      addClusterHeading: 'Buat Seri Visual Baru',
      editClusterHeading: (label) => `Sunting Seri · ${label}`,
      cancel: 'Batal',
      catalogCode: 'Kode Katalog',
      strainCluster: 'Klaster Seri',
      plateTitle: 'Judul Karya',
      plateTitlePlaceholder: 'mis. Naar de Republiek Indonesia — Pindaian Pamflet',
      sloganId: 'Subjudul / Inskripsi Utama',
      sloganEn: 'Padanan / Terjemahan Bahasa Inggris',
      year: 'Tahun (opsional)',
      yearPlaceholder: 'mis. 1925 atau kosongkan',
      monthLabel: 'Bulan (opsional)',
      monthUnspecified: '— Tidak ditentukan —',
      yearMonthOptionalHint: 'Tahun, bulan, atau keduanya boleh dikosongkan.',
      openCalendarPicker: 'Kalender',
      closeCalendarPicker: 'Tutup',
      calendarPickerTitle: 'Pemilih Kalender Terbit (Tahun / Bulan)',
      clearYear: 'Hapus Tahun',
      clearMonth: 'Hapus Bulan',
      prevYear: 'Tahun sebelumnya',
      nextYear: 'Tahun berikutnya',
      datedSheet: 'Karya arsip bertanggal',
      cityOrigin: 'Kota / Asal',
      collectiveCreator: 'Pencipta / Alias / Kolektif',
      medium: 'Medium',
      dimensions: 'Dimensi',
      repositoryRef: 'Repositori / Sumber Koleksi',
      rightsPresetLabel: 'Preset Pernyataan Hak / Lisensi',
      rightsCustomOption: 'URI Pernyataan Hak Lain…',
      rightsUriLabel: 'URI Pernyataan Hak (dcterms:rights)',
      rightsUriPlaceholder: 'https://creativecommons.org/publicdomain/mark/1.0/',
      verifyRightsLink: 'Periksa',
      edtfPreviewLabel: 'EDTF:',
      sourceUrlLabel: 'URL / Tautan Web Aset Asal (opsional)',
      sourceUrlPlaceholder: 'https://commons.wikimedia.org/wiki/File:...',
      sourceUrlHint: 'Tautan ke halaman institusi pemilik atau sumber katalog (https:// atau http://).',
      openOriginAsset: 'Asal',
      artworkMediaHeading: 'Gambar Karya (Unggah atau URL Eksternal)',
      uploadImageBtn: 'Unggah Berkas Gambar',
      uploadingImage: 'Mengunggah…',
      uploadReadyHint: 'Mendukung AVIF, WebP, PNG, JPEG, dan GIF hingga 5 MB. Berkas disimpan secara lokal di data/uploads/.',
      uploadedGalleryLabel: 'Galeri Unggahan',
      uploadedNoneOption: 'Pilih dari gambar terunggah…',
      customImageUrlLabel: 'URL atau Jalur Gambar Aktif',
      customImageUrlPlaceholder: '/uploads/karya-saya.webp atau https://contoh.com/karya.jpg',
      clearImageBtn: 'Hapus Gambar',
      imagePreviewLabel: 'Pratinjau Karya',
      uploadSuccessMsg: (filename) => `"${filename}" berhasil diunggah dan ditautkan ke karya ini.`,
      uploadError: 'Gagal mengunggah gambar karya.',
      avifPreset: 'Preset Pindaian Bawaan (opsional)',
      avifNoneOption: 'Tidak ada (Referensi katalog saja)',
      woodcutMotif: 'Tag Motif Arsip',
      accentInk: 'Tinta Aksen',
      archivalNoteContext: 'Catatan Kuratorial / Konteks',
      saving: 'Menyimpan…',
      savePlateSqlite: 'Simpan Karya ke SQLite',
      updatePlate: 'Perbarui Karya',
      addedPlateMsg: (code) => `Karya ${code} ditambahkan ke arsip SQLite.`,
      updatedPlateMsg: (code) => `Karya ${code} diperbarui.`,
      savePlateErr: 'Gagal menyimpan karya.',
      deletedPlateMsg: 'Karya dihapus dari arsip SQLite.',
      deletedUploadMsg: (filename) => `Berkas unggahan "${filename}" dihapus.`,
      deletePlateErr: 'Gagal menghapus karya.',
      updatedClusterMsg: (label) => `Seri "${label}" diperbarui.`,
      createdClusterMsg: (label) => `Seri 3D baru "${label}" dibuat.`,
      deletedClusterMsg: (label) => `Seri "${label}" dan seluruh karyanya dihapus.`,
      updateClusterErr: 'Gagal menyimpan seri.',
      deleteClusterBtn: 'Hapus Seri',
      confirmDeleteClusterBtn: 'Konfirmasi Hapus Seri',
      filterPlatesSr: 'Saring karya',
      filterPlatesPlaceholder: 'Saring karya menurut kode, judul, alias, atau inskripsi…',
      filterClusterSr: 'Saring karya menurut seri',
      allStrains: (count) => `Semua ${count} Seri`,
      edit: 'Sunting',
      confirm: 'Konfirmasi',
      deleteAria: (title) => `Hapus ${title}`,
      sheetsCount: (n) => `${n} karya`,
      archiveLabelHud: 'Label Arsip (HUD 3D)',
      machineLabelHud: 'Label Visi Mesin (HUD 3D)',
      fullArchivalTitle: 'Judul Lengkap Seri',
      originCityRegion: 'Kota / Wilayah Asal',
      peakYear: 'Tahun Puncak',
      clusterWorkCount: 'Jumlah Karya Terkatalog',
      clusterScale: 'Skala Bola 3D (1.0–2.4)',
      clusterConnections: 'Seri Visual Terhubung',
      strainSummary: 'Ringkasan Seri',
      taxonomyDivergenceNote: 'Catatan Divergensi Taksonomi (Kurator vs. Mesin)',
      updating: 'Menyimpan…',
      createClusterBtn: 'Buat Seri 3D',
      saveStrainMetadata: 'Simpan Perubahan Seri',
      emptyClustersHint: 'Buat seri pertama sebelum menambahkan karya.',
      archiveIdentityHeading: 'Identitas Arsip & Naskah Kuratorial',
      siteTitleLabel: 'Nama Merek Arsip',
      curatorNameLabel: 'Nama Kurator / Pemilik',
      subtitleEnLabel: 'Subjudul (Inggris)',
      subtitleIdLabel: 'Subjudul (Indonesia)',
      sourceCreditEnLabel: 'Atribusi Footer (Inggris)',
      sourceCreditIdLabel: 'Atribusi Footer (Indonesia)',
      aboutLeadEnLabel: 'Paragraf Pembuka Tentang (Inggris)',
      aboutLeadIdLabel: 'Paragraf Pembuka Halaman Tentang (Indonesia)',
      aboutBodyEnLabel: 'Penjelasan Provenansi / Koleksi (Inggris)',
      aboutBodyIdLabel: 'Penjelasan Asal-Usul / Koleksi (Indonesia)',
      timelineSpanHeading: 'Rentang Linimasa & Tonggak Sejarah',
      spanStartLabel: 'Tahun Awal',
      spanEndLabel: 'Tahun Akhir',
      defaultYearLabel: 'Tahun Fokus Awal',
      milestonesHeading: 'Tonggak Tahun Linimasa',
      addMilestoneBtn: 'Tambah Tonggak',
      removeMilestoneBtn: 'Hapus',
      milestoneYear: 'Tahun',
      milestoneLabelEn: 'Label Tonggak (EN)',
      milestoneLabelId: 'Label Tonggak (ID)',
      milestoneContextEn: 'Konteks Sejarah (EN)',
      milestoneContextId: 'Konteks Sejarah (ID)',
      saveSettingsBtn: 'Simpan Pengaturan Arsip',
      savedSettingsMsg: 'Identitas, linimasa, dan pengaturan arsip tersimpan.',
      saveSettingsErr: 'Gagal menyimpan pengaturan arsip.',
      collectionToolsHeading: 'Portabilitas Koleksi & Templat Awal',
      exportArchiveBtn: 'Ekspor JSON',
      importArchiveBtn: 'Impor JSON',
      exportOkfBtn: 'Ekspor OKF v0.3 (.zip)',
      importOkfBtn: 'Impor OKF v0.3 (.zip / .md)',
      exportDublinCoreBtn: 'Ekspor Dublin Core (JSON-LD)',
      exportDublinCoreXmlBtn: 'Dublin Core (RDF/XML)',
      dublinCoreExportErrorMsg: 'Gagal mengekspor metadata Dublin Core / Schema.org.',
      okfBundleHint:
        'Open Knowledge Format v0.3 mengekspor basis pengetahuan Markdown + YAML lengkap beserta aset gambar (index.md, log.md, series/*.md, artworks/*.md, assets/index.md, dan berkas gambar di assets/), berdampingan dengan ekspor Dublin Core + Schema.org JSON-LD / RDF-XML untuk katalog GLAM.',
      okfExportErrorMsg: 'Gagal mengekspor bundel OKF v0.3.',
      okfImportSuccessMsg: (clustersCount, platesCount) =>
        `Bundel OKF v0.3 diimpor (${clustersCount} seri, ${platesCount} karya).`,
      okfImportErrorMsg: 'Bundel OKF v0.3 tidak valid (.zip atau berkas Markdown).',
      importSuccessMsg: (clustersCount, platesCount) =>
        `Koleksi diimpor (${clustersCount} seri, ${platesCount} karya).`,
      importErrorMsg: 'Berkas JSON koleksi tidak valid.',
      blankStarterHeading: 'Mulai Arsip Kosong (Kerangka 8 Klaster)',
      blankStarterDesc:
        'Mereset katalog ke kerangka dasar 8 klaster SPORA MALAKA tanpa karya contoh agar Anda dapat mengunggah dan mengkurasi arsip riset dari awal. Ekspor cadangan JSON terlebih dahulu jika ingin menyimpan perubahan saat ini.',
      blankStarterTitlePlaceholder: 'Judul Arsip Baru (opsional, bawaan SPORA MALAKA)',
      blankStarterBtn: 'Mulai Arsip Kosong',
      confirmBlankStarter: 'Konfirmasi Reset Kosong',
      backupBeforeResetBtn: 'Ekspor Cadangan JSON',
      resetShowcaseBtn: 'Pulihkan SPORA MALAKA',
      confirmResetShowcase: 'Konfirmasi Pulihkan',
      blankStarterDoneMsg: 'Kerangka kosong 8 klaster SPORA MALAKA berhasil diinisialisasi.',
      resetShowcaseDoneMsg: 'Arsip bawaan SPORA MALAKA (1897–1963) berhasil dipulihkan.',
      collectionStats: (clustersCount, platesCount, spanStart, spanEnd) =>
        `${clustersCount} klaster · ${platesCount} karya · ${spanStart}–${spanEnd}`,
      motifs: {
        barricade: 'Barikade',
        wayang: 'Wayang Kulit',
        fist: 'Kepalan Tangan',
        dome: 'Kubah Gedung Publik',
        candle: 'Lilin Peringatan',
        banner: 'Spanduk Proklamasi',
        stencil: 'Stensil Dinding',
        rice: 'Ikatan Padi',
        megaphone: 'Pengeras Suara',
        type: 'Huruf Cetak Timah',
        puppet: 'Figur Satire',
        umbrella: 'Payung Kenegaraan',
      },
      inks: {
        crimson: 'Merah Marun',
        vermilion: 'Tinta Merah Terang',
        ochre: 'Oker Arsip',
        charcoal: 'Hitam Arang',
      },
      emptyDefaults: {
        collective: 'Kolektif Riset',
        medium: 'Pindaian / dokumen arsip',
        repositorySuffix: 'Koleksi',
        clusterOriginCity: 'Arsip',
        previewTitle: 'Pratinjau Karya',
        previewSlogan: 'PRATINJAU KAJIAN',
        previewDesc: 'Pratinjau',
        milestoneLabel: (year) => `Tonggak ${year}`,
        milestoneContext: 'Titik balik biografis atau sejarah penting.',
        blankArchiveTitle: 'SPORA MALAKA',
      },
    },
    calendar: {
      ariaLabel: (siteTitle) => `Kalender Publikasi ${siteTitle}`,
      title: (siteTitle) => `${siteTitle} — Kalender Arsip`,
      subtitle: (fullDated, partialOrUndated) =>
        `${fullDated} karya bertanggal bulan · ${partialOrUndated} karya tahun-saja, bulan-saja, atau tanpa tanggal`,
      closeAria: 'Tutup kalender publikasi',
      searchSr: 'Saring karya di kalender',
      searchPlaceholder: 'Saring karya menurut judul, alias, kota, atau kode katalog…',
      clusterFilterSr: 'Saring kalender menurut seri',
      allSeries: (count) => `Semua ${count} Seri`,
      allYears: 'Semua Tahun',
      yearCol: 'Tahun',
      specialShelfLabel: 'Tanggal Sebagian / Tanpa Tanggal',
      yearOnlyCol: 'Tahun saja',
      monthOnlyRow: 'Bulan saja (tanpa tahun)',
      undatedRow: 'Tanpa tanggal',
      cellAria: (label, count) => `${label}: ${count} karya`,
      selectedOutput: (label, count) => `${label} — ${count} karya ditampilkan`,
      worksCount: (count) => `${count} karya`,
      emptySelection: 'Tidak ada karya yang cocok dengan bulan, tahun, atau filter terpilih.',
      resetFilters: 'Tampilkan Semua Periode',
      locateIn3d: 'Temukan di 3D',
      openInGraph: 'Lihat di Graf',
      openOriginAsset: 'Asal',
    },
    graph: {
      ariaLabel: (siteTitle) => `Graf Pengetahuan ${siteTitle}`,
      title: (siteTitle) => `${siteTitle} — Graf Pengetahuan`,
      subtitle: (nodes, edges) =>
        `${nodes} node saling terhubung · ${edges} relasi lintas seri, karya, alias, lokasi & tanggal`,
      closeAria: 'Tutup graf pengetahuan',
      searchSr: 'Cari node di graf pengetahuan',
      searchPlaceholder: 'Lompat ke seri, karya, alias, kota, atau tanggal…',
      layersLabel: 'Lapisan Graf',
      layerFilaments: 'Tautan Seri',
      layerArtworks: 'Karya',
      layerCollectives: 'Penulis / Alias',
      layerCities: 'Kota Asal',
      layerDates: 'Tanggal',
      zoomInAria: 'Perbesar graf',
      zoomOutAria: 'Perkecil graf',
      resetView: 'Paskan Layar',
      relayout: 'Seimbangkan',
      clearFocus: 'Hapus Fokus',
      nodeTypes: {
        cluster: 'Klaster Seri',
        plate: 'Karya Arsip',
        collective: 'Pencipta / Alias',
        city: 'Kota / Asal',
        date: 'Periode Terbit',
      },
      edgeLabels: {
        filament: 'Seri Terhubung',
        belongsTo: 'Bagian Seri',
        createdBy: 'Pencipta',
        locatedIn: 'Berlokasi di',
        publishedIn: 'Diterbitkan pada',
      },
      inspectorHint:
        'Klik node mana pun untuk menyorot jejaring keterhubungannya lintas seri, alias, kota asal, dan tanggal. Seret node atau gulir untuk memperbesar.',
      connectionsCount: (count) => `${count} koneksi langsung`,
      connectedNodesHeading: 'Node Terhubung',
      inspectArtwork: 'Periksa Karya',
      openOriginAsset: 'Buka Tautan Sumber',
      focusIn3d: 'Fokus di Ruang 3D',
      viewInCalendar: 'Lihat di Kalender',
    },
  },
};
