import React, { useMemo, useRef, useState } from 'react';
import { ImagePlus, Pencil, Plus, Search, Trash2, Upload } from 'lucide-react';
import type { StrainCluster } from '../data/reformasiArchive';
import {
  BOOK_CATEGORY_LABEL,
  BOOK_SCOPE_LABEL,
  BookCategory,
  BookCoverKind,
  BookLanguage,
  BookRecord,
  BookScope,
  TAN_MALAKA_BOOKS,
} from '../data/tanMalakaBooks';
import {
  BookFormPayload,
  createBookApi,
  deleteBookApi,
  updateBookApi,
  uploadArtworkImage,
} from '../services/archiveApi';
import { useLanguage } from '../i18n/LanguageContext';

interface AdminBooksPanelProps {
  token: string;
  books: BookRecord[];
  clusters: StrainCluster[];
  onBooksChanged: (nextBooks: BookRecord[]) => void;
  onStatusMessage: (msg: string | null) => void;
  onErrorMessage: (msg: string | null) => void;
}

const EMPTY_BOOK_FORM: BookFormPayload = {
  title: '',
  subtitle: '',
  author: '',
  editorTranslator: '',
  publisher: '',
  city: 'Jakarta',
  country: 'Indonesia',
  scope: 'local',
  category: 'scholarship',
  language: 'id',
  year: new Date().getFullYear(),
  isbn: '',
  editionNote: '',
  volumes: '',
  coverPath: '',
  coverKind: 'editorial-plate',
  clusterId: '',
  sourceUrl: '',
  description: '',
};

const PRESET_COVERS = (() => {
  const seen = new Set<string>();
  const list: Array<{ label: string; path: string; kind: BookCoverKind }> = [];
  for (const b of TAN_MALAKA_BOOKS) {
    if (!b.coverPath || seen.has(b.coverPath)) continue;
    seen.add(b.coverPath);
    list.push({ label: b.title, path: b.coverPath, kind: b.coverKind });
  }
  return list;
})();

export const AdminBooksPanel: React.FC<AdminBooksPanelProps> = ({
  token,
  books,
  clusters,
  onBooksChanged,
  onStatusMessage,
  onErrorMessage,
}) => {
  const { locale } = useLanguage();
  const [query, setQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'all' | BookScope>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<BookFormPayload>(EMPTY_BOOK_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      if (scopeFilter !== 'all' && b.scope !== scopeFilter) return false;
      if (!q) return true;
      return `${b.title} ${b.author} ${b.publisher} ${b.isbn ?? ''} ${b.country}`
        .toLowerCase()
        .includes(q);
    });
  }, [books, query, scopeFilter]);

  const startCreate = () => {
    setEditingId(null);
    setCreating(true);
    setForm(EMPTY_BOOK_FORM);
    onErrorMessage(null);
    onStatusMessage(null);
  };

  const startEdit = (book: BookRecord) => {
    setCreating(false);
    setEditingId(book.id);
    setForm({
      title: book.title,
      subtitle: book.subtitle ?? '',
      author: book.author,
      editorTranslator: book.editorTranslator ?? '',
      publisher: book.publisher,
      city: book.city,
      country: book.country,
      scope: book.scope,
      category: book.category,
      language: book.language,
      year: book.year,
      isbn: book.isbn ?? '',
      editionNote: book.editionNote ?? '',
      volumes: book.volumes ?? '',
      coverPath: book.coverPath ?? '',
      coverKind: book.coverKind,
      clusterId: book.clusterId ?? '',
      sourceUrl: book.sourceUrl ?? '',
      description: book.description,
    });
    onErrorMessage(null);
    onStatusMessage(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setCreating(false);
  };

  const handleUploadCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    onErrorMessage(null);
    try {
      const uploaded = await uploadArtworkImage(token, file);
      setForm((prev) => ({
        ...prev,
        coverPath: uploaded.url,
        coverKind: 'uploaded',
      }));
      onStatusMessage(
        locale === 'id'
          ? `Sampul diunggah: ${uploaded.filename}`
          : `Cover uploaded: ${uploaded.filename}`
      );
    } catch (err) {
      onErrorMessage(err instanceof Error ? err.message : 'Cover upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    onErrorMessage(null);
    onStatusMessage(null);
    try {
      if (editingId) {
        const res = await updateBookApi(token, editingId, form);
        onBooksChanged(res.books);
        onStatusMessage(
          locale === 'id' ? 'Data buku diperbarui.' : 'Book record updated.'
        );
      } else {
        const res = await createBookApi(token, form);
        onBooksChanged(res.books);
        onStatusMessage(
          locale === 'id' ? 'Buku baru ditambahkan.' : 'New book added to library.'
        );
      }
      cancelEdit();
    } catch (err) {
      onErrorMessage(err instanceof Error ? err.message : 'Failed to save book.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (book: BookRecord) => {
    if (!window.confirm(`Delete "${book.title}" from the library?`)) return;
    onErrorMessage(null);
    onStatusMessage(null);
    try {
      const res = await deleteBookApi(token, book.id);
      onBooksChanged(res.books);
      onStatusMessage(
        locale === 'id' ? `Buku dihapus: ${book.title}` : `Deleted: ${book.title}`
      );
    } catch (err) {
      onErrorMessage(err instanceof Error ? err.message : 'Failed to delete book.');
    }
  };

  if (creating || editingId) {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
          <h3 className="font-display text-2xl font-bold text-[#f2f0eb]">
            {editingId
              ? locale === 'id'
                ? 'Ubah Buku & Aset Sampul'
                : 'Edit Book & Cover Asset'
              : locale === 'id'
                ? 'Tambah Buku Baru'
                : 'Add New Book Edition'}
          </h3>
          <button
            type="button"
            onClick={cancelEdit}
            className="min-h-[36px] px-3 border border-white/15 font-mono text-xs text-[#d4d1c8] hover:text-white"
          >
            {locale === 'id' ? 'Batal' : 'Cancel'}
          </button>
        </div>

        {/* Cover Asset Upload + Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-4 p-4 border border-white/12 bg-[#09090d]">
          <div className="aspect-[3/4] bg-[#121218] border border-white/15 overflow-hidden flex items-center justify-center">
            {form.coverPath ? (
              <img
                src={form.coverPath}
                alt={form.title || 'Book cover preview'}
                className="w-full h-full object-cover"
              />
            ) : (
              <ImagePlus className="w-6 h-6 text-[#686670]" aria-hidden="true" />
            )}
          </div>
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                onChange={handleUploadCover}
                className="sr-only"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 bg-[#dc2626] hover:bg-[#b91c1c] text-white font-mono text-xs transition-colors disabled:opacity-60"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {uploading
                    ? locale === 'id'
                      ? 'Mengunggah…'
                      : 'Uploading…'
                    : locale === 'id'
                      ? 'Unggah Sampul (JPG/PNG/WebP/AVIF)'
                      : 'Upload Cover (JPG/PNG/WebP/AVIF)'}
                </span>
              </button>
              <select
                value={form.coverKind}
                onChange={(e) =>
                  setForm((p) => ({ ...p, coverKind: e.target.value as BookCoverKind }))
                }
                aria-label="Cover kind"
                className="min-h-[38px] px-2.5 bg-[#0c0c11] border border-white/15 font-mono text-xs text-[#e7e4dc]"
              >
                <option value="uploaded">Curator Upload</option>
                <option value="archival-scan">Original Scan</option>
                <option value="editorial-plate">Binding Plate</option>
              </select>
            </div>
            <input
              type="text"
              value={form.coverPath ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, coverPath: e.target.value }))}
              placeholder="/uploads/... or /src/assets/images/... or https://..."
              className="w-full min-h-[36px] px-3 bg-[#0c0c11] border border-white/15 font-mono text-xs text-[#f2f0eb] placeholder:text-[#6f6d77]"
            />
            <select
              value=""
              onChange={(e) => {
                const chosen = PRESET_COVERS.find((c) => c.path === e.target.value);
                if (chosen) {
                  setForm((p) => ({
                    ...p,
                    coverPath: chosen.path,
                    coverKind: chosen.kind,
                  }));
                }
              }}
              className="w-full min-h-[36px] px-2.5 bg-[#0c0c11] border border-white/12 font-mono text-xs text-[#b5b2aa]"
            >
              <option value="">
                {locale === 'id'
                  ? '— Pilih dari aset sampul bawaan —'
                  : '— Or choose a bundled cover asset —'}
              </option>
              {PRESET_COVERS.map((c) => (
                <option key={c.path} value={c.path}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Core Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Title *</span>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Subtitle</span>
            <input
              value={form.subtitle ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Author *</span>
            <input
              required
              value={form.author}
              onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">
              Editor / Translator
            </span>
            <input
              value={form.editorTranslator ?? ''}
              onChange={(e) =>
                setForm((p) => ({ ...p, editorTranslator: e.target.value }))
              }
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Publisher *</span>
            <input
              required
              value={form.publisher}
              onChange={(e) => setForm((p) => ({ ...p, publisher: e.target.value }))}
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#9b98a1]">City</span>
              <input
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
              />
            </label>
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Country</span>
              <input
                value={form.country}
                onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
              />
            </label>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Scope</span>
              <select
                value={form.scope}
                onChange={(e) =>
                  setForm((p) => ({ ...p, scope: e.target.value as BookScope }))
                }
                className="w-full min-h-[38px] px-2 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
              >
                <option value="local">Local</option>
                <option value="foreign">Foreign</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Type</span>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((p) => ({ ...p, category: e.target.value as BookCategory }))
                }
                className="w-full min-h-[38px] px-2 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
              >
                <option value="primary-work">Primary Work</option>
                <option value="biography">Biography</option>
                <option value="scholarship">Scholarship</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Lang</span>
              <select
                value={form.language}
                onChange={(e) =>
                  setForm((p) => ({ ...p, language: e.target.value as BookLanguage }))
                }
                className="w-full min-h-[38px] px-2 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
              >
                <option value="id">ID</option>
                <option value="en">EN</option>
                <option value="nl">NL</option>
                <option value="multi">Multi</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Year</span>
              <input
                type="number"
                value={form.year ?? ''}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    year: e.target.value ? Number(e.target.value) : null,
                  }))
                }
                className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb] tabular-nums"
              />
            </label>
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-[#9b98a1]">ISBN</span>
              <input
                value={form.isbn ?? ''}
                onChange={(e) => setForm((p) => ({ ...p, isbn: e.target.value }))}
                className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 font-mono text-[#f2f0eb]"
              />
            </label>
          </div>
          <label className="space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">Volumes</span>
            <input
              value={form.volumes ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, volumes: e.target.value }))}
              placeholder="e.g. 3 Volumes"
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
          <label className="space-y-1">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">
              Linked 3D Cluster
            </span>
            <select
              value={form.clusterId ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, clusterId: e.target.value }))}
              className="w-full min-h-[38px] px-2 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            >
              <option value="">— None —</option>
              {clusters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.archiveTitle}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">
              Publisher / Repository URL (https://)
            </span>
            <input
              value={form.sourceUrl ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, sourceUrl: e.target.value }))}
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 font-mono text-[#f2f0eb]"
            />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">
              Edition Note
            </span>
            <input
              value={form.editionNote ?? ''}
              onChange={(e) => setForm((p) => ({ ...p, editionNote: e.target.value }))}
              className="w-full min-h-[38px] px-3 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="font-mono text-[10px] uppercase text-[#9b98a1]">
              Description / Notes *
            </span>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full px-3 py-2 bg-[#09090d] border border-white/15 text-[#f2f0eb]"
            />
          </label>
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={cancelEdit}
            className="min-h-[40px] px-4 border border-white/15 text-xs font-mono text-[#d4d1c8]"
          >
            {locale === 'id' ? 'Batal' : 'Cancel'}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="min-h-[40px] px-5 bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-mono font-medium disabled:opacity-60"
          >
            {saving
              ? locale === 'id'
                ? 'Menyimpan…'
                : 'Saving…'
              : editingId
                ? locale === 'id'
                  ? 'Simpan Perubahan'
                  : 'Save Changes'
                : locale === 'id'
                  ? 'Simpan Buku'
                  : 'Create Book'}
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-[#817f87] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === 'id' ? 'Cari buku / ISBN / penerbit…' : 'Search book / ISBN / publisher…'
              }
              className="w-full min-h-[38px] pl-9 pr-3 bg-[#09090d] border border-white/15 text-xs text-[#f2f0eb]"
            />
          </div>
          <select
            value={scopeFilter}
            onChange={(e) => setScopeFilter(e.target.value as 'all' | BookScope)}
            className="min-h-[38px] px-2.5 bg-[#09090d] border border-white/15 font-mono text-xs text-[#e7e4dc]"
          >
            <option value="all">All ({books.length})</option>
            <option value="local">Local</option>
            <option value="foreign">Foreign</option>
          </select>
        </div>
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 bg-[#dc2626] hover:bg-[#b91c1c] text-white font-mono text-xs transition-colors shrink-0"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{locale === 'id' ? 'Tambah Buku' : 'Add Book'}</span>
        </button>
      </div>

      <div className="space-y-2">
        {filtered.map((book) => (
          <div
            key={book.id}
            className="flex items-center gap-3 p-2.5 bg-[#09090d] border border-white/10 hover:border-white/25 transition-colors"
          >
            <div className="w-11 h-14 bg-[#121218] border border-white/12 overflow-hidden shrink-0">
              {book.coverPath && (
                <img
                  src={book.coverPath}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                <span
                  className={
                    book.scope === 'foreign' ? 'text-[#7dd3fc]' : 'text-[#fca5a5]'
                  }
                >
                  {BOOK_SCOPE_LABEL[book.scope][locale]}
                </span>
                <span className="text-[#6f6d77]">·</span>
                <span className="text-[#9b98a1]">
                  {BOOK_CATEGORY_LABEL[book.category][locale]}
                </span>
                {book.year && (
                  <>
                    <span className="text-[#6f6d77]">·</span>
                    <span className="text-[#d4d1c8] tabular-nums">{book.year}</span>
                  </>
                )}
              </div>
              <p className="font-display text-lg font-bold text-[#f2f0eb] truncate">
                {book.title}
              </p>
              <p className="text-[11px] text-[#9b98a1] truncate">
                {book.author} — {book.publisher} ({book.country})
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(book)}
                aria-label={`Edit ${book.title}`}
                className="w-9 h-9 flex items-center justify-center border border-white/15 text-[#d4d1c8] hover:text-white hover:border-[#dc2626]"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(book)}
                aria-label={`Delete ${book.title}`}
                className="w-9 h-9 flex items-center justify-center border border-white/15 text-[#d4d1c8] hover:text-[#f87171] hover:border-[#dc2626]"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
