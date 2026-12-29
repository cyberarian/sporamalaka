import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Search,
  Shield,
  X,
} from 'lucide-react';
import type { StrainCluster } from '../data/reformasiArchive';
import {
  BOOK_CATEGORY_LABEL,
  BOOK_LANGUAGE_LABEL,
  BOOK_SCOPE_LABEL,
  BookCategory,
  BookCoverKind,
  BookRecord,
  BookScope,
} from '../data/tanMalakaBooks';
import { useLanguage } from '../i18n/LanguageContext';
import { NativeDialog } from './NativeDialog';

interface BooksLibraryModalProps {
  open: boolean;
  books: BookRecord[];
  clusters: StrainCluster[];
  onClose: () => void;
  onSelectCluster: (clusterId: string) => void;
  onOpenAdminBooks: () => void;
}

const COVER_KIND_LABEL: Record<BookCoverKind, { en: string; id: string; cls: string }> = {
  'archival-scan': {
    en: 'Original Scan',
    id: 'Pindaian Asli',
    cls: 'border-[#eab308]/45 bg-[#eab308]/12 text-[#fde047]',
  },
  'editorial-plate': {
    en: 'Binding Plate',
    id: 'Pelat Penjilidan',
    cls: 'border-white/20 bg-white/[0.05] text-[#d4d1c8]',
  },
  uploaded: {
    en: 'Curator Upload',
    id: 'Unggahan Kurator',
    cls: 'border-[#dc2626]/50 bg-[#dc2626]/15 text-[#fca5a5]',
  },
};

export const BooksLibraryModal: React.FC<BooksLibraryModalProps> = ({
  open,
  books,
  clusters,
  onClose,
  onSelectCluster,
  onOpenAdminBooks,
}) => {
  const { locale } = useLanguage();
  const [scopeFilter, setScopeFilter] = useState<'all' | BookScope>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | BookCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [copiedIsbn, setCopiedIsbn] = useState<string | null>(null);

  const stats = useMemo(() => {
    const localCount = books.filter((b) => b.scope === 'local').length;
    const foreignCount = books.filter((b) => b.scope === 'foreign').length;
    const coverCount = books.filter((b) => Boolean(b.coverPath)).length;
    return { total: books.length, localCount, foreignCount, coverCount };
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      if (scopeFilter !== 'all' && b.scope !== scopeFilter) return false;
      if (categoryFilter !== 'all' && b.category !== categoryFilter) return false;
      if (q) {
        const hay = `${b.title} ${b.subtitle ?? ''} ${b.author} ${b.editorTranslator ?? ''} ${b.publisher} ${b.city} ${b.country} ${b.isbn ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [books, scopeFilter, categoryFilter, query]);

  const selectedBook = useMemo(
    () => (selectedBookId ? books.find((b) => b.id === selectedBookId) ?? null : null),
    [books, selectedBookId]
  );

  const handleCopyIsbn = (isbn: string) => {
    navigator.clipboard?.writeText(isbn).catch(() => undefined);
    setCopiedIsbn(isbn);
    window.setTimeout(() => setCopiedIsbn(null), 1800);
  };

  const getClusterTitle = (clusterId?: string) => {
    if (!clusterId) return null;
    return clusters.find((c) => c.id === clusterId)?.archiveTitle ?? clusterId;
  };

  return (
    <NativeDialog
      open={open}
      onClose={() => {
        setSelectedBookId(null);
        onClose();
      }}
      ariaLabel={
        locale === 'id'
          ? 'Pustaka Buku Tan Malaka (Lokal & Asing)'
          : 'Tan Malaka Books & Cover Library'
      }
    >
      <div className="w-full max-w-6xl max-h-[94dvh] sm:max-h-[90dvh] bg-[#0c0c11] border border-white/15 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-white/10 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 border border-[#dc2626]/50 bg-[#dc2626]/12 flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5 text-[#f87171]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-wider text-[#f87171]">
                {locale === 'id'
                  ? 'KATALOG PUSTAKA & ASET SAMPUL'
                  : 'BIBLIOGRAPHY & COVER ASSET LIBRARY'}
              </p>
              <h2 className="mt-0.5 font-display text-2xl sm:text-4xl font-bold leading-none tracking-wide text-[#f2f0eb]">
                {locale === 'id'
                  ? 'Pustaka Buku — Lokal & Asing'
                  : 'Books — Local & Foreign Editions'}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#b5b2aa] leading-relaxed">
                {locale === 'id'
                  ? 'Karya primer dan kajian tentang Tan Malaka dari penerbit Indonesia maupun internasional, dikelola sebagai aset gambar yang dapat diunggah dan diperbarui.'
                  : 'Primary works and studies on Tan Malaka from Indonesian and international presses, managed as uploadable cover image assets.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedBookId(null);
              onClose();
            }}
            aria-label={locale === 'id' ? 'Tutup Pustaka Buku' : 'Close Books Library'}
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-[#d4d1c8] hover:text-white hover:border-[#dc2626] transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Metrics + Filter Bar */}
        {!selectedBook && (
          <div className="px-4 sm:px-7 py-3 border-b border-white/10 bg-[#09090d] flex flex-col gap-3 shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'local', 'foreign'] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    aria-pressed={scopeFilter === sc}
                    onClick={() => setScopeFilter(sc)}
                    className={`min-h-[36px] px-3 py-1 font-mono text-[11px] border transition-colors whitespace-nowrap ${
                      scopeFilter === sc
                        ? 'bg-[#dc2626] border-[#dc2626] text-white'
                        : 'bg-[#0c0c11] border-white/15 text-[#d4d1c8] hover:border-white/35'
                    }`}
                  >
                    {sc === 'all'
                      ? `${locale === 'id' ? 'Semua' : 'All'} (${stats.total})`
                      : `${BOOK_SCOPE_LABEL[sc][locale]} (${
                          sc === 'local' ? stats.localCount : stats.foreignCount
                        })`}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9b98a1] tabular-nums">
                <span>
                  {stats.coverCount}/{stats.total}{' '}
                  {locale === 'id' ? 'aset sampul' : 'cover assets'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdminBooks();
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 border border-white/15 text-[#e7e4dc] hover:border-[#dc2626] hover:text-white transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-[#f87171]" aria-hidden="true" />
                  <span>{locale === 'id' ? 'Kelola' : 'Manage'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search
                  className="w-3.5 h-3.5 text-[#817f87] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    locale === 'id'
                      ? 'Cari judul, penulis, penerbit, kota, atau ISBN…'
                      : 'Search title, author, publisher, city, or ISBN…'
                  }
                  className="w-full min-h-[38px] pl-9 pr-3 bg-[#0c0c11] border border-white/15 text-xs text-[#f2f0eb] placeholder:text-[#7c7a83] focus:outline-none focus:border-[#dc2626]"
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(['all', 'primary-work', 'biography', 'scholarship'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={categoryFilter === cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`min-h-[36px] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] border transition-colors whitespace-nowrap shrink-0 ${
                      categoryFilter === cat
                        ? 'bg-[#f2f0eb] border-[#f2f0eb] text-[#09090b] font-semibold'
                        : 'bg-[#0c0c11] border-white/12 text-[#b5b2aa] hover:text-white'
                    }`}
                  >
                    {cat === 'all'
                      ? locale === 'id'
                        ? 'Semua Jenis'
                        : 'All Types'
                      : BOOK_CATEGORY_LABEL[cat][locale]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Body: Grid View OR Selected Book Detail View */}
        <div className="flex-1 overflow-y-auto archival-scroll p-4 sm:p-7">
          {selectedBook ? (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => setSelectedBookId(null)}
                className="inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 border border-white/15 text-xs font-mono text-[#d4d1c8] hover:border-white/40 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {locale === 'id' ? 'Kembali ke daftar buku' : 'Back to library grid'}
                </span>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 sm:gap-8">
                {/* Large Cover Plate */}
                <div className="space-y-2">
                  <div className="relative aspect-[3/4] bg-[#121218] border border-white/15 overflow-hidden">
                    {selectedBook.coverPath ? (
                      <img
                        src={selectedBook.coverPath}
                        alt={selectedBook.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-between p-5 text-[#c4c1b8]">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#f87171]">
                          {BOOK_SCOPE_LABEL[selectedBook.scope][locale]}
                        </span>
                        <p className="font-display text-2xl font-bold text-[#f2f0eb]">
                          {selectedBook.title}
                        </p>
                        <span className="font-mono text-[11px]">{selectedBook.publisher}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span
                      className={`px-2 py-0.5 border ${COVER_KIND_LABEL[selectedBook.coverKind].cls}`}
                    >
                      {COVER_KIND_LABEL[selectedBook.coverKind][locale]}
                    </span>
                    <span className="text-[#9b98a1]">
                      {BOOK_LANGUAGE_LABEL[selectedBook.language]} ·{' '}
                      {selectedBook.year ?? 'n.d.'}
                    </span>
                  </div>
                </div>

                {/* Metadata & Editorial Notes */}
                <div className="space-y-5 min-w-0">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span
                        className={`px-2 py-0.5 border ${
                          selectedBook.scope === 'foreign'
                            ? 'border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#7dd3fc]'
                            : 'border-[#dc2626]/45 bg-[#dc2626]/12 text-[#fca5a5]'
                        }`}
                      >
                        {BOOK_SCOPE_LABEL[selectedBook.scope][locale]}
                      </span>
                      <span className="px-2 py-0.5 border border-white/15 text-[#d4d1c8]">
                        {BOOK_CATEGORY_LABEL[selectedBook.category][locale]}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#f2f0eb]">
                      {selectedBook.title}
                    </h3>
                    {selectedBook.subtitle && (
                      <p className="mt-1.5 text-sm sm:text-base text-[#b5b2aa]">
                        {selectedBook.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-[15px] leading-[1.78] text-[#e7e4dc]">
                    {selectedBook.description}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1]">
                        {locale === 'id' ? 'Penulis' : 'Author'}
                      </dt>
                      <dd className="mt-1 text-[#f2f0eb] font-medium">
                        {selectedBook.author}
                      </dd>
                    </div>
                    {selectedBook.editorTranslator && (
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1]">
                          {locale === 'id' ? 'Editor / Penerjemah' : 'Editor / Translator'}
                        </dt>
                        <dd className="mt-1 text-[#e7e4dc]">
                          {selectedBook.editorTranslator}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1]">
                        {locale === 'id' ? 'Penerbit' : 'Publisher'}
                      </dt>
                      <dd className="mt-1 text-[#e7e4dc]">{selectedBook.publisher}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1]">
                        {locale === 'id' ? 'Kota / Negara' : 'City / Country'}
                      </dt>
                      <dd className="mt-1 text-[#e7e4dc]">
                        {selectedBook.city}, {selectedBook.country}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1]">
                        {locale === 'id' ? 'Tahun & Volume' : 'Year & Volumes'}
                      </dt>
                      <dd className="mt-1 text-[#e7e4dc] tabular-nums">
                        {selectedBook.year ?? 'n.d.'}
                        {selectedBook.volumes ? ` · ${selectedBook.volumes}` : ''}
                      </dd>
                    </div>
                    {selectedBook.isbn && (
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1]">
                          ISBN
                        </dt>
                        <dd className="mt-1 flex items-center gap-2">
                          <span className="font-mono text-xs text-[#f2f0eb] tabular-nums">
                            {selectedBook.isbn}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyIsbn(selectedBook.isbn!)}
                            className="p-1 border border-white/15 text-[#b5b2aa] hover:text-white hover:border-white/35 transition-colors"
                            aria-label="Copy ISBN"
                          >
                            {copiedIsbn === selectedBook.isbn ? (
                              <Check className="w-3 h-3 text-[#4ade80]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </dd>
                      </div>
                    )}
                    {selectedBook.editionNote && (
                      <div className="sm:col-span-2">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-[#9b98a1]">
                          {locale === 'id' ? 'Catatan Edisi' : 'Edition Note'}
                        </dt>
                        <dd className="mt-1 font-mono text-xs text-[#b5b2aa]">
                          {selectedBook.editionNote}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
                    {selectedBook.clusterId && getClusterTitle(selectedBook.clusterId) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBookId(null);
                          onClose();
                          onSelectCluster(selectedBook.clusterId!);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border border-white/20 bg-[#12121a] font-mono text-xs text-[#f2f0eb] hover:border-[#dc2626] transition-colors"
                      >
                        <Compass className="w-3.5 h-3.5 text-[#f87171]" aria-hidden="true" />
                        <span>{getClusterTitle(selectedBook.clusterId)}</span>
                      </button>
                    )}
                    {selectedBook.sourceUrl && (
                      <a
                        href={selectedBook.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border border-white/20 font-mono text-xs text-[#d4d1c8] hover:text-white hover:border-white/40 transition-colors"
                      >
                        <span>
                          {locale === 'id' ? 'Tautan penerbit / arsip' : 'Publisher / archive link'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBookId(null);
                        onClose();
                        onOpenAdminBooks();
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 border border-[#dc2626]/50 bg-[#dc2626]/12 font-mono text-xs text-[#fca5a5] hover:bg-[#dc2626] hover:text-white transition-colors"
                    >
                      <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {locale === 'id' ? 'Ubah / unggah sampul' : 'Edit / upload cover'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="font-display text-2xl text-[#d4d1c8]">
                {locale === 'id' ? 'Tidak ada buku cocok' : 'No matching editions'}
              </p>
              <p className="font-mono text-xs text-[#817f87]">
                {locale === 'id'
                  ? 'Coba ubah filter lokal/asing atau kata kunci pencarian.'
                  : 'Try adjusting the local/foreign filter or search term.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => setSelectedBookId(book.id)}
                  className="group text-left bg-[#09090d] border border-white/12 hover:border-[#dc2626]/70 transition-colors flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#121218] overflow-hidden border-b border-white/10">
                    {book.coverPath ? (
                      <img
                        src={book.coverPath}
                        alt={book.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-between p-3 text-[#c4c1b8]">
                        <span className="font-mono text-[9px] uppercase text-[#f87171]">
                          {BOOK_SCOPE_LABEL[book.scope][locale]}
                        </span>
                        <p className="font-display text-lg font-bold text-[#f2f0eb] line-clamp-3">
                          {book.title}
                        </p>
                        <span className="font-mono text-[10px] truncate">{book.publisher}</span>
                      </div>
                    )}
                    <span
                      className={`absolute top-2 left-2 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider border backdrop-blur-xs ${
                        book.scope === 'foreign'
                          ? 'border-[#38bdf8]/50 bg-[#09090d]/85 text-[#7dd3fc]'
                          : 'border-[#dc2626]/55 bg-[#09090d]/85 text-[#fca5a5]'
                      }`}
                    >
                      {book.scope === 'foreign'
                        ? locale === 'id'
                          ? 'Asing'
                          : 'Foreign'
                        : locale === 'id'
                          ? 'Lokal'
                          : 'Local'}
                    </span>
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 font-mono text-[9px] bg-[#09090d]/85 border border-white/15 text-[#e7e4dc] tabular-nums">
                      {book.year ?? 'n.d.'}
                    </span>
                  </div>
                  <div className="p-3 flex-1 flex flex-col gap-1">
                    <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-[#f2f0eb] line-clamp-2 group-hover:text-white">
                      {book.title}
                    </h3>
                    <p className="text-[11px] text-[#b5b2aa] line-clamp-1">{book.author}</p>
                    <div className="mt-auto pt-2 flex items-center justify-between gap-2 font-mono text-[10px] text-[#817f87]">
                      <span className="truncate">{book.country}</span>
                      <span className="shrink-0 text-[#c4c1b8]">
                        {BOOK_LANGUAGE_LABEL[book.language]}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-7 py-3 border-t border-white/10 bg-[#09090d] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="font-mono text-[11px] text-[#9b98a1]">
            {locale === 'id'
              ? 'Label “Pelat Sampul” menandai ilustrasi editorial pengganti hingga pindaian asli diunggah.'
              : '“Binding Plate” marks minimalist archival placeholders until an original cover scan is uploaded.'}
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedBookId(null);
              onClose();
            }}
            className="min-h-[40px] px-4 py-2 text-xs font-medium text-[#09090b] bg-[#f2f0eb] hover:bg-white transition-colors shrink-0"
          >
            {locale === 'id' ? 'Tutup' : 'Close'}
          </button>
        </div>
      </div>
    </NativeDialog>
  );
};
