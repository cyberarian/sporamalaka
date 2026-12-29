import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  ExternalLink,
  ScrollText,
  X,
} from 'lucide-react';
import type { ArchivePlate, StrainCluster } from '../data/reformasiArchive';
import {
  DOSSIER_INTRO,
  EVIDENCE_STRENGTH_META,
  GAP_YEARS_CHAPTERS,
  GAP_YEARS_SOURCES,
  GapYearChapter,
} from '../data/gapYearsDossier';
import { useLanguage } from '../i18n/LanguageContext';
import { NativeDialog } from './NativeDialog';

interface GapYearsModalProps {
  open: boolean;
  plates: ArchivePlate[];
  clusters: StrainCluster[];
  onClose: () => void;
  onSelectCluster: (clusterId: string) => void;
  onJumpYear: (year: number) => void;
  onOpenBooks?: () => void;
}

export const GapYearsModal: React.FC<GapYearsModalProps> = ({
  open,
  plates,
  clusters,
  onClose,
  onSelectCluster,
  onJumpYear,
  onOpenBooks,
}) => {
  const { locale } = useLanguage();
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [highlightedSourceId, setHighlightedSourceId] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  // Compute live plate counts per year from the archive dataset
  const { countsByYear, totalGapCount } = useMemo(() => {
    const map = new Map<number, number>();
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of plates) {
      if (typeof p.year === 'number' && Number.isFinite(p.year)) {
        map.set(p.year, (map.get(p.year) ?? 0) + 1);
        if (p.year < minY) minY = p.year;
        if (p.year > maxY) maxY = p.year;
      }
    }
    let gaps = 0;
    if (minY !== Infinity && maxY !== -Infinity) {
      for (let y = minY; y <= maxY; y++) {
        if ((map.get(y) ?? 0) === 0) gaps++;
      }
    }
    return { countsByYear: map, totalGapCount: gaps };
  }, [plates]);

  // 1926–1952 active-era visual gap bar
  const eraYears = useMemo(
    () => Array.from({ length: 1952 - 1926 + 1 }, (_, i) => 1926 + i),
    []
  );
  const maxEraCount = useMemo(
    () => Math.max(1, ...eraYears.map((y) => countsByYear.get(y) ?? 0)),
    [eraYears, countsByYear]
  );

  const visibleChapters: GapYearChapter[] = useMemo(() => {
    if (selectedChapterId === 'all') return GAP_YEARS_CHAPTERS;
    return GAP_YEARS_CHAPTERS.filter((c) => c.id === selectedChapterId);
  }, [selectedChapterId]);

  const scrollToSource = (sourceId: number) => {
    const el = document.getElementById(`dossier-source-${sourceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setHighlightedSourceId(sourceId);
    if (highlightTimerRef.current) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedSourceId(null);
    }, 2400);
  };

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getClusterTitle = (clusterId: string) => {
    const found = clusters.find((c) => c.id === clusterId);
    return found ? found.archiveTitle : clusterId;
  };

  const categoryLabel = (cat: 'memoir' | 'monograph' | 'article' | 'archive') => {
    if (locale === 'id') {
      if (cat === 'memoir') return 'Memoar';
      if (cat === 'monograph') return 'Monograf';
      if (cat === 'article') return 'Artikel';
      return 'Arsip';
    }
    if (cat === 'memoir') return 'Memoir';
    if (cat === 'monograph') return 'Monograph';
    if (cat === 'article') return 'Journal';
    return 'Repository';
  };

  return (
    <NativeDialog
      open={open}
      onClose={onClose}
      ariaLabel={DOSSIER_INTRO.title[locale]}
    >
      <div className="w-full max-w-6xl max-h-[94dvh] sm:max-h-[90dvh] bg-[#0c0c11] border border-white/15 flex flex-col overflow-hidden">
        {/* Top Editorial Header */}
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-white/10 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 border border-[#dc2626]/50 bg-[#dc2626]/12 flex items-center justify-center shrink-0">
              <ScrollText className="w-5 h-5 text-[#f87171]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-wider text-[#f87171]">
                {DOSSIER_INTRO.kicker[locale]}
              </p>
              <h2 className="mt-0.5 font-display text-2xl sm:text-4xl font-bold leading-none tracking-wide text-[#f2f0eb]">
                {DOSSIER_INTRO.title[locale]}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#b5b2aa] max-w-3xl leading-relaxed">
                {DOSSIER_INTRO.subtitle[locale]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'id' ? 'Tutup Dossier' : 'Close Dossier'}
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-[#d4d1c8] hover:text-white hover:border-[#dc2626] transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Era Plate-Density Strip (1926–1952) highlighting zero-plate gap years */}
        <div className="px-4 sm:px-7 py-3 border-b border-white/10 bg-[#09090d] shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#9b98a1]">
              {locale === 'id'
                ? 'Kepadatan pelat 1926–1952 (kotak merah = 0 pelat)'
                : 'Plate density 1926–1952 (crimson outline = 0 plates)'}
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] text-[#d4d1c8] tabular-nums">
              {locale === 'id'
                ? `${totalGapCount} tahun tanpa pelat di seluruh rentang`
                : `${totalGapCount} zero-plate years across full span`}
            </span>
          </div>
          <div className="flex items-end gap-[3px] sm:gap-1 h-9 overflow-x-auto no-scrollbar">
            {eraYears.map((yr) => {
              const count = countsByYear.get(yr) ?? 0;
              const isGap = count === 0;
              const matchChapter = GAP_YEARS_CHAPTERS.find((c) =>
                c.gapYears.includes(yr)
              );
              const isSelected =
                matchChapter &&
                (selectedChapterId === 'all' ||
                  selectedChapterId === matchChapter.id);
              const heightPct = isGap
                ? 100
                : Math.max(18, Math.round((count / maxEraCount) * 100));

              return (
                <button
                  key={yr}
                  type="button"
                  title={
                    locale === 'id'
                      ? `${yr}: ${count} pelat`
                      : `${yr}: ${count} plate${count === 1 ? '' : 's'}`
                  }
                  onClick={() => {
                    if (matchChapter) {
                      handleSelectChapter(matchChapter.id);
                    } else {
                      onClose();
                      onJumpYear(yr);
                    }
                  }}
                  className="group flex-1 min-w-[14px] h-full flex flex-col justify-end items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
                >
                  <span
                    className={`w-full transition-colors ${
                      isGap
                        ? isSelected
                          ? 'bg-[#dc2626]/22 border border-dashed border-[#dc2626]/75 group-hover:bg-[#dc2626]/40'
                          : 'bg-[#dc2626]/8 border border-dashed border-[#dc2626]/35'
                        : 'bg-[#f2f0eb]/55 group-hover:bg-[#f2f0eb]'
                    }`}
                    style={{ height: `${isGap ? 42 : heightPct}%` }}
                  />
                  <span
                    className={`mt-0.5 font-mono text-[8px] sm:text-[9px] tabular-nums leading-none ${
                      isGap ? 'text-[#f87171]' : 'text-[#817f87]'
                    }`}
                  >
                    {yr % 2 === 0 ? String(yr).slice(2) : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid: Left Chapter Nav + Right Long-Form Reader */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[264px_1fr]">
          {/* Chapter Navigation (horizontal strip on mobile, sticky rail on desktop) */}
          <aside className="border-b lg:border-b-0 lg:border-r border-white/10 bg-[#09090d]/70 p-3 sm:p-4 overflow-x-auto lg:overflow-y-auto archival-scroll no-scrollbar lg:no-scrollbar-none">
            <div className="flex lg:flex-col gap-2 min-w-max lg:min-w-0">
              <button
                type="button"
                aria-pressed={selectedChapterId === 'all'}
                onClick={() => handleSelectChapter('all')}
                className={`text-left px-3 py-2.5 min-h-[40px] border transition-colors whitespace-nowrap lg:whitespace-normal shrink-0 ${
                  selectedChapterId === 'all'
                    ? 'bg-[#dc2626] border-[#dc2626] text-white'
                    : 'bg-[#0c0c11] border-white/12 text-[#d4d1c8] hover:border-white/30 hover:text-white'
                }`}
              >
                <span className="block font-mono text-[11px] font-medium">
                  {locale === 'id' ? 'Semua Bab (4)' : 'All Chapters (4)'}
                </span>
                <span
                  className={`hidden lg:block mt-0.5 font-mono text-[10px] ${
                    selectedChapterId === 'all' ? 'text-white/85' : 'text-[#9b98a1]'
                  }`}
                >
                  {locale === 'id'
                    ? 'Bacaan penuh + 8 rujukan'
                    : 'Full dossier + 8 citations'}
                </span>
              </button>

              {GAP_YEARS_CHAPTERS.map((chapter) => {
                const active = selectedChapterId === chapter.id;
                const ev = EVIDENCE_STRENGTH_META[chapter.evidenceStrength];
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectChapter(chapter.id)}
                    className={`text-left px-3 py-2.5 min-h-[40px] border transition-colors whitespace-nowrap lg:whitespace-normal shrink-0 ${
                      active
                        ? 'bg-[#1a1416] border-[#dc2626] text-[#f2f0eb]'
                        : 'bg-[#0c0c11] border-white/12 text-[#d4d1c8] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#f87171] tabular-nums">
                        {String(chapter.order).padStart(2, '0')} · {chapter.spanLabel}
                      </span>
                    </div>
                    <span className="hidden lg:block mt-1 text-xs font-medium text-[#f2f0eb] leading-snug">
                      {chapter.title[locale]}
                    </span>
                    <div className="hidden lg:flex items-center gap-1.5 mt-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: ev.dotColor }}
                      />
                      <span className="font-mono text-[10px] text-[#9b98a1]">
                        {locale === 'id' ? ev.labelId : ev.labelEn}
                      </span>
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('dossier-sources-section');
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="text-left px-3 py-2.5 min-h-[40px] border border-white/12 bg-[#0c0c11] text-[#b5b2aa] hover:text-white hover:border-white/30 transition-colors whitespace-nowrap lg:whitespace-normal shrink-0 lg:mt-3"
              >
                <span className="font-mono text-[11px]">
                  {locale === 'id'
                    ? `Daftar Pustaka (${GAP_YEARS_SOURCES.length})`
                    : `Sources & Citations (${GAP_YEARS_SOURCES.length})`}
                </span>
              </button>
            </div>
          </aside>

          {/* Right Scrollable Long-Form Essay Reader */}
          <div
            ref={scrollContainerRef}
            className="overflow-y-auto archival-scroll px-4 sm:px-8 lg:px-10 py-6 sm:py-8 space-y-10"
          >
            {/* Brief contextual note on student/childhood gap years */}
            <div className="max-w-[70ch] border-l-2 border-[#dc2626]/60 bg-white/[0.025] px-4 py-3 text-xs leading-relaxed text-[#b5b2aa]">
              {DOSSIER_INTRO.earlyGapNote[locale]}
            </div>

            {/* Chapters */}
            {visibleChapters.map((chapter) => {
              const ev = EVIDENCE_STRENGTH_META[chapter.evidenceStrength];
              return (
                <article
                  key={chapter.id}
                  id={`dossier-chapter-${chapter.id}`}
                  className="max-w-[70ch] pb-10 border-b border-white/10 last:border-b-0"
                >
                  {/* Chapter Meta Strip */}
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="px-2 py-0.5 border border-[#dc2626]/45 bg-[#dc2626]/12 text-[#fca5a5] tabular-nums">
                      {String(chapter.order).padStart(2, '0')} / {chapter.spanLabel}
                    </span>
                    <span
                      className={`px-2 py-0.5 border ${ev.badgeClass}`}
                    >
                      {locale === 'id' ? ev.labelId : ev.labelEn}
                    </span>
                    <span className="text-[#9b98a1]">
                      {chapter.locationLabel[locale]}
                    </span>
                  </div>

                  {/* Chapter Title & Subtitle */}
                  <h3 className="mt-3 font-display text-2xl sm:text-4xl font-bold leading-[1.06] text-[#f2f0eb]">
                    {chapter.title[locale]}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-[#b5b2aa]">
                    {chapter.subtitle[locale]}
                  </p>

                  {/* Aliases Row */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#9b98a1]">
                    <span>
                      {locale === 'id' ? 'Nama samaran / label:' : 'Aliases / labels:'}
                    </span>
                    <span className="text-[#e7e4dc]">
                      {chapter.aliases.join(' · ')}
                    </span>
                  </div>

                  {/* Lead Paragraph */}
                  <p className="mt-5 text-[15px] sm:text-base leading-[1.72] text-[#f2f0eb] font-medium">
                    {chapter.lead[locale]}
                  </p>

                  {/* Long-Form Body Paragraphs with Interactive Superscript Citations */}
                  <div className="mt-5 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.82] text-[#d4d1c8]">
                    {chapter.paragraphs.map((para, idx) => (
                      <p key={idx}>
                        {para.text[locale]}{' '}
                        <span className="inline-flex flex-wrap items-baseline gap-1 align-super text-[10.5px] font-mono">
                          {para.citations.map((cid) => (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => scrollToSource(cid)}
                              aria-label={
                                locale === 'id'
                                  ? `Lihat sumber [${cid}]`
                                  : `Jump to citation [${cid}]`
                              }
                              className="px-1 py-[1px] border border-white/20 bg-white/[0.04] text-[#f87171] hover:bg-[#dc2626] hover:border-[#dc2626] hover:text-white transition-colors tabular-nums"
                            >
                              {cid}
                            </button>
                          ))}
                        </span>
                      </p>
                    ))}
                  </div>

                  {/* Evidence Assessment Callout */}
                  <div className="mt-6 border border-white/12 bg-[#09090d] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#f87171]">
                        {locale === 'id'
                          ? 'Penilaian Bukti Historis'
                          : 'Historical Evidence Assessment'}
                      </span>
                      <span className="font-mono text-[11px] text-[#9b98a1]">
                        {chapter.evidenceLabel[locale]}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#c4c1b8]">
                      {chapter.evidenceAssessment[locale]}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/8">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectCluster(chapter.clusterId);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 border border-white/18 bg-[#12121a] text-xs font-mono text-[#f2f0eb] hover:border-[#dc2626] hover:text-white transition-colors"
                      >
                        <Compass className="w-3.5 h-3.5 text-[#f87171]" aria-hidden="true" />
                        <span>
                          {locale === 'id'
                            ? `Buka klaster: ${getClusterTitle(chapter.clusterId)}`
                            : `Inspect cluster: ${getClusterTitle(chapter.clusterId)}`}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpYear(chapter.anchorYear);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 border border-white/18 text-xs font-mono text-[#d4d1c8] hover:border-white/40 hover:text-white transition-colors tabular-nums"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {locale === 'id'
                            ? `Lompat ke ${chapter.anchorYear}`
                            : `Jump to ${chapter.anchorYear}`}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Master Citations & Primary Repositories Section */}
            <section
              id="dossier-sources-section"
              className="max-w-[76ch] pt-8 border-t border-white/15 space-y-5"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#f87171]">
                  {locale === 'id'
                    ? 'Sumber Primer & Sekunder'
                    : 'Primary & Secondary Sources'}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#f2f0eb]">
                  {locale === 'id'
                    ? 'Daftar Pustaka & Repositori Bukti'
                    : 'Citations & Archival Repositories'}
                </h3>
              </div>

              <ol className="space-y-3">
                {GAP_YEARS_SOURCES.map((source) => {
                  const isHighlighted = highlightedSourceId === source.id;
                  return (
                    <li
                      key={source.id}
                      id={`dossier-source-${source.id}`}
                      className={`border p-4 transition-colors duration-300 ${
                        isHighlighted
                          ? 'border-[#dc2626] bg-[#dc2626]/12'
                          : 'border-white/12 bg-[#09090d]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="px-1.5 py-0.5 bg-[#dc2626] text-white font-semibold tabular-nums">
                            [{source.id}]
                          </span>
                          <span className="px-2 py-0.5 border border-white/15 text-[#b5b2aa]">
                            {categoryLabel(source.category)}
                          </span>
                          {source.callNumbers && (
                            <span className="text-[#9b98a1]">{source.callNumbers}</span>
                          )}
                        </div>
                        {source.url && (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#f87171] hover:text-white underline underline-offset-2 transition-colors"
                          >
                            <span>
                              {locale === 'id' ? 'Buka repositori' : 'Open repository'}
                            </span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-[#f2f0eb] leading-snug">
                        <span className="font-semibold">{source.author}</span>.{' '}
                        <em className="text-[#e7e4dc]">{source.title}</em>.
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#9b98a1]">
                        {source.publication}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#c4c1b8]">
                        {source.note[locale]}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-7 py-3 border-t border-white/10 bg-[#09090d] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="font-mono text-[11px] text-[#9b98a1]">
            {locale === 'id'
              ? 'SPORA MALAKA · Dosir Tahun-Tahun Kosong (1928–2021)'
              : 'SPORA MALAKA · Gap Years Dossier (1928–2021)'}
          </span>
          <div className="flex items-center gap-2">
            {onOpenBooks && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBooks();
                }}
                className="min-h-[40px] px-4 py-2 text-xs font-medium text-[#e7e4dc] border border-white/18 hover:border-[#dc2626] hover:text-white transition-colors shrink-0"
              >
                {locale === 'id' ? 'Pustaka Buku' : 'Books Library'}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-4 py-2 text-xs font-medium text-[#09090b] bg-[#f2f0eb] hover:bg-white transition-colors shrink-0"
            >
              {locale === 'id' ? 'Kembali ke ruang 3D' : 'Return to 3D archive'}
            </button>
          </div>
        </div>
      </div>
    </NativeDialog>
  );
};
