import { useCallback, useEffect, useState } from 'react';
import {
  BookMarked,
  Calendar as CalendarIcon,
  Info,
  Library,
  ScrollText,
  Share2,
  Shield,
} from 'lucide-react';
import { AboutModal } from './components/AboutModal';
import { AdminModal } from './components/AdminModal';
import { ArchiveIndexModal } from './components/ArchiveIndexModal';
import { BooksLibraryModal } from './components/BooksLibraryModal';
import { BottomDock } from './components/BottomDock';
import { CalendarModal, CalendarSelectionFocus } from './components/CalendarModal';
import { ClusterDrawer } from './components/ClusterDrawer';
import { GapYearsModal } from './components/GapYearsModal';
import { JourneyMapModal } from './components/JourneyMapModal';
import { KnowledgeGraphModal } from './components/KnowledgeGraphModal';
import { PlateLightbox } from './components/PlateLightbox';
import { SporaViewport } from './components/SporaViewport';
import {
  ARCHIVE_PLATES,
  ARCHIVE_SUMMARY,
  ArchivePlate,
  ArchiveProfile,
  DEFAULT_ARCHIVE_PROFILE,
  LayoutMode,
  RenderStyle,
  STRAIN_CLUSTERS,
  StrainCluster,
} from './data/reformasiArchive';
import { ArchiveSummaryData, fetchArchive, fetchBooks } from './services/archiveApi';
import { BookRecord, TAN_MALAKA_BOOKS } from './data/tanMalakaBooks';
import { useLanguage } from './i18n/LanguageContext';
import { getLocalizedClusterField } from './i18n/translations';

const RENDER_STYLE_STORAGE_KEY = 'spora-render-style';

export default function App() {
  const { locale, setLocale, t } = useLanguage();
  const [clusters, setClusters] = useState<StrainCluster[]>(STRAIN_CLUSTERS);
  const [plates, setPlates] = useState<ArchivePlate[]>(ARCHIVE_PLATES);
  const [summary, setSummary] = useState<ArchiveSummaryData>(ARCHIVE_SUMMARY);
  const [profile, setProfile] = useState<ArchiveProfile>(DEFAULT_ARCHIVE_PROFILE);

  const [layoutMode, setLayoutMode] = useState<LayoutMode>('archive');
  const [renderStyle, setRenderStyle] = useState<RenderStyle>(() => {
    try {
      const saved =
        typeof window !== 'undefined'
          ? window.localStorage.getItem(RENDER_STYLE_STORAGE_KEY)
          : null;
      return saved === 'particles' ? 'particles' : 'spatial';
    } catch {
      return 'spatial';
    }
  });
  const [activeYear, setActiveYear] = useState<number>(DEFAULT_ARCHIVE_PROFILE.defaultYear);
  const [selectedClusterId, setSelectedClusterId] = useState<string | null>(null);
  const [activePlate, setActivePlate] = useState<ArchivePlate | null>(null);
  const [indexOpen, setIndexOpen] = useState<boolean>(false);
  const [mapOpen, setMapOpen] = useState<boolean>(false);
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [calendarFocus, setCalendarFocus] = useState<CalendarSelectionFocus | null>(null);
  const [graphOpen, setGraphOpen] = useState<boolean>(false);
  const [graphFocusNodeId, setGraphFocusNodeId] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState<boolean>(false);
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);
  const [booksOpen, setBooksOpen] = useState<boolean>(false);
  const [books, setBooks] = useState<BookRecord[]>(TAN_MALAKA_BOOKS);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [adminInitialTab, setAdminInitialTab] = useState<
    'plates' | 'clusters' | 'books' | 'settings' | undefined
  >(undefined);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [resetSignal, setResetSignal] = useState<number>(0);

  // Admin Bearer session stored strictly in React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<string | null>(null);

  // Hydrate live archive from node:sqlite backend on mount
  useEffect(() => {
    let cancelled = false;
    fetchArchive()
      .then((data) => {
        if (cancelled) return;
        setClusters(data.clusters);
        setPlates(data.plates);
        if (data.summary) setSummary(data.summary);
        if (data.profile) {
          setProfile(data.profile);
          setActiveYear(data.profile.defaultYear);
        }
      })
      .catch(() => {
        // Fallback smoothly to initial seeded dataset if backend is still starting
      });
    fetchBooks()
      .then((nextBooks) => {
        if (!cancelled && Array.isArray(nextBooks) && nextBooks.length > 0) {
          setBooks(nextBooks);
        }
      })
      .catch(() => {
        // Fallback to seeded books catalog
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep page <title> synchronized with customizable archive profile & active language
  useEffect(() => {
    const activeSubtitle = locale === 'id' ? profile.subtitleId : profile.subtitleEn;
    document.title = `${profile.siteTitle} — ${activeSubtitle}`;
  }, [locale, profile.siteTitle, profile.subtitleEn, profile.subtitleId]);

  const selectedCluster = selectedClusterId
    ? clusters.find((c) => c.id === selectedClusterId) ?? null
    : null;

  // Global keyboard shortcuts: H toggles bottom dock, Escape closes active modal/drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA')
      ) {
        return;
      }

      const modalOpen = Boolean(
        activePlate ||
          adminOpen ||
          aboutOpen ||
          dossierOpen ||
          booksOpen ||
          indexOpen ||
          mapOpen ||
          calendarOpen ||
          graphOpen
      );
      if (modalOpen) return;

      if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((prev) => !prev);
      } else if (e.key === 'Escape' && selectedClusterId) {
        setSelectedClusterId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activePlate,
    adminOpen,
    aboutOpen,
    dossierOpen,
    booksOpen,
    indexOpen,
    mapOpen,
    calendarOpen,
    graphOpen,
    selectedClusterId,
  ]);

  const handleResetCamera = useCallback(() => {
    setSelectedClusterId(null);
    setResetSignal((n) => n + 1);
  }, []);

  const handleChangeRenderStyle = useCallback((nextStyle: RenderStyle) => {
    setRenderStyle(nextStyle);
    try {
      window.localStorage.setItem(RENDER_STYLE_STORAGE_KEY, nextStyle);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, []);

  const handleSelectCluster = useCallback((clusterId: string | null) => {
    setSelectedClusterId(clusterId);
  }, []);

  const handleSelectPlate = useCallback((plate: ArchivePlate) => {
    setSelectedClusterId(plate.clusterId);
    setActivePlate(plate);
  }, []);

  const handleAuthChange = useCallback((token: string | null, username: string | null) => {
    setAdminToken(token);
    setAdminUser(username);
  }, []);

  const handleArchiveMutated = useCallback(
    (next: {
      clusters: StrainCluster[];
      plates: ArchivePlate[];
      summary: ArchiveSummaryData;
      profile?: ArchiveProfile;
    }) => {
      setClusters(next.clusters);
      setPlates(next.plates);
      setSummary(next.summary);
      if (next.profile) {
        const nextProfile = next.profile;
        setProfile(nextProfile);
        setActiveYear((prev) =>
          prev < nextProfile.spanStart || prev > nextProfile.spanEnd
            ? nextProfile.defaultYear
            : prev
        );
      }
      if (selectedClusterId && !next.clusters.some((c) => c.id === selectedClusterId)) {
        setSelectedClusterId(null);
      }
      if (activePlate) {
        const refreshed = next.plates.find((p) => p.id === activePlate.id) ?? null;
        setActivePlate(refreshed);
      }
    },
    [activePlate, selectedClusterId]
  );

  const selectedClusterLocalized = selectedCluster
    ? getLocalizedClusterField(
        selectedCluster,
        STRAIN_CLUSTERS.find((c) => c.id === selectedCluster.id),
        locale
      )
    : null;

  const numberLocale = locale === 'id' ? 'id-ID' : 'en-US';
  const activeSubtitle = locale === 'id' ? profile.subtitleId : profile.subtitleEn;
  const activeSourceCredit =
    locale === 'id' ? profile.sourceCreditId : profile.sourceCreditEn;

  return (
    <main className="relative w-full h-dvh overflow-hidden bg-[#070709] text-[#f2f0eb]">
      {/* Accessible Skip Link past full-viewport 3D canvas */}
      <a
        href="#spora-control-dock"
        onClick={() => {
          if (dockCollapsed) setDockCollapsed(false);
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:min-h-[40px] focus:bg-[#dc2626] focus:text-white focus:font-mono focus:text-xs focus:border focus:border-white/40"
      >
        {locale === 'id' ? 'Lewati ke kontrol arsip' : 'Skip to archive controls'}
      </a>

      {/* Accessible Live Region for Spatial Filter & Timeline Announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {t.header.liveAnnounce(
          t.dock.layouts[layoutMode],
          activeYear,
          selectedClusterLocalized?.archiveTitle
        )}
      </div>

      {/* Full-Viewport 3D Artwork Cluster Canvas */}
      <SporaViewport
        clusters={clusters}
        plates={plates}
        layoutMode={layoutMode}
        renderStyle={renderStyle}
        activeYear={activeYear}
        selectedClusterId={selectedClusterId}
        onSelectCluster={handleSelectCluster}
        onSelectPlate={handleSelectPlate}
        resetSignal={resetSignal}
        showLabels={showLabels}
      />

      {/* Top Bar: Editorial Title Block (Left) + Icon Utility Menu (Right) */}
      <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-[max(0.75rem,env(safe-area-inset-left))] right-[max(0.75rem,env(safe-area-inset-right))] sm:top-5 sm:left-6 sm:right-6 z-20 pointer-events-none flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
        <header className="select-none sm:max-w-md min-w-0">
          <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <img
                src="/spora-malaka-logo.png"
                alt={`${profile.siteTitle} logo`}
                width={512}
                height={512}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-8 h-8 sm:w-11 sm:h-11 lg:w-13 lg:h-13 object-contain shrink-0"
              />
              <h1 className="font-display text-[1.65rem] sm:text-5xl lg:text-6xl font-bold leading-[0.88] tracking-tight text-[#f2f0eb] break-words min-w-0">
                {profile.siteTitle}
              </h1>
            </div>
            <div
              className="pointer-events-auto flex items-center bg-[#0c0c11]/95 p-0.5 border border-white/15 shrink-0"
              role="group"
              aria-label={t.languageSwitchAria}
            >
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                lang="en"
                className={`min-h-[40px] min-w-[40px] sm:min-w-[44px] px-2.5 sm:px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'en'
                    ? 'bg-[#dc2626] text-white'
                    : 'text-[#d4d1c8] hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale('id')}
                aria-pressed={locale === 'id'}
                lang="id"
                className={`min-h-[40px] min-w-[40px] sm:min-w-[44px] px-2.5 sm:px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  locale === 'id'
                    ? 'bg-[#dc2626] text-white'
                    : 'text-[#d4d1c8] hover:text-white'
                }`}
              >
                ID
              </button>
            </div>
          </div>
          <p className="mt-1.5 sm:mt-2 font-mono text-[11px] sm:text-xs tracking-wider text-[#d4d1c8]">
            {t.header.clustersSubtitle(summary.clusterCount, activeSubtitle)} (
            <span className="tabular-nums">
              {summary.spanStart} / {summary.spanEnd}
            </span>
            )
          </p>
          <p className="mt-0.5 sm:mt-1 font-mono text-[10px] sm:text-[11px] text-[#9b98a1] tabular-nums">
            {t.header.sheetsSummary(
              summary.totalSheets.toLocaleString(numberLocale),
              summary.datedSheets.toLocaleString(numberLocale),
              summary.undatedSheets.toLocaleString(numberLocale)
            )}
          </p>
        </header>

        {/* Top-Right Secondary Icon Navigation: Dossier, Books, Archive Index, Calendar, Graph, About, Admin */}
        <nav
          aria-label={locale === 'id' ? 'Menu utilitas arsip' : 'Archive utility menu'}
          className="pointer-events-auto self-start flex items-center bg-[#0c0c11]/95 border border-white/15 divide-x divide-white/12 overflow-x-auto no-scrollbar max-w-full shrink-0"
        >
          <button
            type="button"
            onClick={() => setDossierOpen(true)}
            aria-label={
              locale === 'id'
                ? 'Dossier — Tahun-Tahun Kosong & Narasi Panjang'
                : 'Dossier — Gap Years & Long Narratives'
            }
            title={
              locale === 'id'
                ? 'Dossier — Tahun-Tahun Kosong & Narasi Panjang (1928–2021)'
                : 'Dossier — Gap Years & Long Narratives (1928–2021)'
            }
            className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#f87171] hover:text-white hover:bg-[#1a1416] transition-colors shrink-0"
          >
            <ScrollText className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setBooksOpen(true)}
            aria-label={
              locale === 'id'
                ? 'Pustaka Buku — Edisi Lokal & Asing'
                : 'Books — Local & Foreign Editions'
            }
            title={
              locale === 'id'
                ? 'Pustaka Buku — Aset Sampul Lokal & Asing'
                : 'Books — Local & Foreign Cover Library'
            }
            className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#d4d1c8] hover:text-white hover:bg-[#1a1a24] transition-colors shrink-0"
          >
            <BookMarked className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIndexOpen(true)}
            aria-label={t.dock.archiveIndex}
            title={t.dock.archiveIndex}
            className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center bg-[#f2f0eb] text-[#09090b] hover:bg-white transition-colors shrink-0"
          >
            <Library className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setCalendarFocus(null);
              setCalendarOpen(true);
            }}
            aria-label={t.dock.calendar}
            title={t.dock.calendarTitle}
            className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#d4d1c8] hover:text-white hover:bg-[#1a1a24] transition-colors shrink-0"
          >
            <CalendarIcon className="w-4 h-4 text-[#f87171]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setGraphFocusNodeId(selectedClusterId ? `cluster:${selectedClusterId}` : null);
              setGraphOpen(true);
            }}
            aria-label={t.dock.graph}
            title={t.dock.graphTitle}
            className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#d4d1c8] hover:text-white hover:bg-[#1a1a24] transition-colors shrink-0"
          >
            <Share2 className="w-4 h-4 text-[#f87171]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            aria-label={t.dock.about}
            title={t.dock.aboutTitle(profile.siteTitle)}
            className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#d4d1c8] hover:text-white hover:bg-[#1a1a24] transition-colors shrink-0"
          >
            <Info className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            aria-label={t.dock.admin}
            title={t.dock.adminTitle}
            className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-colors shrink-0 ${
              adminToken && adminUser
                ? 'bg-[#dc2626]/25 text-white hover:bg-[#dc2626]/40'
                : 'text-[#d4d1c8] hover:text-white hover:bg-[#1a1a24]'
            }`}
          >
            <Shield
              className={`w-4 h-4 ${
                adminToken && adminUser ? 'text-[#f87171]' : 'text-[#b5b2aa]'
              }`}
              aria-hidden="true"
            />
          </button>
        </nav>
      </div>

      {/* Subtle Bottom-Left Archival Source Attribution */}
      <div className="hidden xl:block fixed bottom-5 left-6 z-10 pointer-events-none max-w-[248px]">
        <p className="font-mono text-[11px] leading-relaxed text-[#9b98a1]">
          {activeSourceCredit}
        </p>
      </div>

      {/* On-Demand Right Series Inspector Drawer (opens only when a cluster is clicked) */}
      <ClusterDrawer
        cluster={selectedCluster}
        clusters={clusters}
        plates={plates}
        profile={profile}
        activeYear={activeYear}
        onClose={() => setSelectedClusterId(null)}
        onSelectCluster={handleSelectCluster}
        onSelectPlate={setActivePlate}
        onJumpYear={(yr) => {
          setActiveYear(yr);
        }}
      />

      {/* Unified Collapsible Primary Bottom Control Dock */}
      <BottomDock
        layoutMode={layoutMode}
        onChangeLayoutMode={setLayoutMode}
        renderStyle={renderStyle}
        onChangeRenderStyle={handleChangeRenderStyle}
        showLabels={showLabels}
        onToggleLabels={() => setShowLabels((s) => !s)}
        onOpenMap={() => setMapOpen(true)}
        onResetCamera={handleResetCamera}
        collapsed={dockCollapsed}
        onToggleCollapsed={() => setDockCollapsed((c) => !c)}
      />

      {/* About Page & Colophon Modal */}
      <AboutModal
        open={aboutOpen}
        profile={profile}
        summary={summary}
        plateCount={plates.length}
        onClose={() => setAboutOpen(false)}
        onOpenIndex={() => setIndexOpen(true)}
      />

      {/* Admin Authentication & SQLite Curation Modal */}
      <AdminModal
        open={adminOpen}
        onClose={() => {
          setAdminOpen(false);
          setAdminInitialTab(undefined);
        }}
        clusters={clusters}
        plates={plates}
        profile={profile}
        summary={summary}
        adminToken={adminToken}
        adminUser={adminUser}
        onAuthChange={handleAuthChange}
        onArchiveMutated={handleArchiveMutated}
        books={books}
        onBooksChanged={setBooks}
        initialTab={adminInitialTab}
      />

      {/* Searchable Archive Catalog Index Modal */}
      <ArchiveIndexModal
        open={indexOpen}
        profile={profile}
        clusters={clusters}
        plates={plates}
        summary={summary}
        onClose={() => setIndexOpen(false)}
        onSelectCluster={handleSelectCluster}
        onSelectPlate={setActivePlate}
      />

      {/* Archival Publication Calendar Modal */}
      <CalendarModal
        open={calendarOpen}
        profile={profile}
        clusters={clusters}
        plates={plates}
        initialFocus={calendarFocus}
        onClose={() => setCalendarOpen(false)}
        onSelectPlate={setActivePlate}
        onSelectCluster={handleSelectCluster}
        onOpenGraphForNode={(nodeId) => {
          setGraphFocusNodeId(nodeId || null);
          setGraphOpen(true);
        }}
      />

      {/* Interconnected Entity Knowledge Graph Modal */}
      <KnowledgeGraphModal
        open={graphOpen}
        profile={profile}
        clusters={clusters}
        plates={plates}
        initialFocusNodeId={graphFocusNodeId}
        onClose={() => setGraphOpen(false)}
        onSelectPlate={setActivePlate}
        onSelectCluster={handleSelectCluster}
        onOpenCalendarDate={(focus) => {
          setCalendarFocus(focus);
          setCalendarOpen(true);
        }}
      />

      {/* Offline Interactive Tan Malaka Journey & Exile Map */}
      <JourneyMapModal
        open={mapOpen}
        clusters={clusters}
        plates={plates}
        onClose={() => setMapOpen(false)}
        onSelectPlate={setActivePlate}
        onSelectCluster={handleSelectCluster}
      />

      {/* Gap Years Long-Form Narrative Dossier Modal */}
      <GapYearsModal
        open={dossierOpen}
        plates={plates}
        clusters={clusters}
        onClose={() => setDossierOpen(false)}
        onSelectCluster={handleSelectCluster}
        onJumpYear={(yr) => {
          setActiveYear(yr);
        }}
        onOpenBooks={() => setBooksOpen(true)}
      />

      {/* Local & Foreign Books Cover Asset Library */}
      <BooksLibraryModal
        open={booksOpen}
        books={books}
        clusters={clusters}
        onClose={() => setBooksOpen(false)}
        onSelectCluster={handleSelectCluster}
        onOpenAdminBooks={() => {
          setAdminInitialTab('books');
          setAdminOpen(true);
        }}
      />

      {/* Museum Artwork Lightbox */}
      <PlateLightbox
        plate={activePlate}
        clusters={clusters}
        plates={plates}
        onClose={() => setActivePlate(null)}
        onNavigate={setActivePlate}
        onJumpToCluster={handleSelectCluster}
      />
    </main>
  );
}
