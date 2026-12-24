import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, Maximize2, Minimize2, X } from 'lucide-react';
import type { SourceDocument } from '../data/slides';

interface DocumentLightboxProps {
  doc: SourceDocument | null;
  allDocs: SourceDocument[];
  onClose: () => void;
  onSelect: (doc: SourceDocument) => void;
}

export function DocumentLightbox({
  doc,
  allDocs,
  onClose,
  onSelect,
}: DocumentLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setZoomed(false);
    setHasError(false);
  }, [doc?.id]);

  useEffect(() => {
    if (!doc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        const idx = allDocs.findIndex((d) => d.id === doc.id);
        onSelect(allDocs[(idx + 1) % allDocs.length]);
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        const idx = allDocs.findIndex((d) => d.id === doc.id);
        onSelect(allDocs[(idx - 1 + allDocs.length) % allDocs.length]);
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [doc, allDocs, onClose, onSelect]);

  if (!doc) return null;

  const currentIdx = allDocs.findIndex((d) => d.id === doc.id);
  const prevDoc = allDocs[(currentIdx - 1 + allDocs.length) % allDocs.length];
  const nextDoc = allDocs[(currentIdx + 1) % allDocs.length];

  return (
    <div
      className="anim-fade fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/78 p-3 backdrop-blur-[3px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
    >
      <div
        className="anim-dialog relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[6px] border border-[var(--color-rule-strong)] bg-[var(--color-sheet)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--color-rule)] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-[12px] text-[var(--color-ink-muted)]">
              {doc.plateNumber} · Kaynak Belge ({currentIdx + 1} / {allDocs.length})
            </p>
            <h2 className="truncate font-display text-lg font-semibold text-[var(--color-ink)] sm:text-xl">
              {doc.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-rule-strong)] hover:bg-[var(--color-linen)] whitespace-nowrap shrink-0"
              aria-label={zoomed ? 'Normal boyuta dön' : 'Belgeyi yakınlaştır'}
            >
              {zoomed ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span className="hidden sm:inline">Sığdır</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span className="hidden sm:inline">Yakınlaştır</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-linen)] shrink-0"
              aria-label="Belge görüntüleyiciyi kapat"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[1fr_290px]">
          <div className="relative flex max-h-[60vh] items-center justify-center overflow-auto bg-[var(--color-linen)] p-4 lg:max-h-[calc(92vh-120px)]">
            {!hasError ? (
              <img
                src={doc.src}
                alt={doc.alt}
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                onClick={() => setZoomed((z) => !z)}
                className={`rounded-[3px] border border-[var(--color-rule)] bg-white shadow-sm transition-transform duration-200 ${
                  zoomed
                    ? 'w-[155%] max-w-none cursor-zoom-out'
                    : 'max-h-[54vh] w-auto cursor-zoom-in object-contain lg:max-h-[calc(92vh-160px)]'
                }`}
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-[var(--color-ink-muted)]">
                <FileText className="h-10 w-10" strokeWidth={1.5} />
                <p className="text-sm">Belge görseli yüklenemedi.</p>
              </div>
            )}
          </div>

          <aside className="flex flex-col justify-between gap-6 border-t border-[var(--color-rule)] bg-[var(--color-sheet)] p-5 lg:border-t-0 lg:border-l">
            <div className="space-y-4">
              <div>
                <p className="text-[11.5px] font-medium text-[var(--color-forest)]">
                  Belge Açıklaması
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
                  {doc.subtitle}
                </p>
              </div>
              <div className="border-t border-[var(--color-rule)] pt-4">
                <p className="text-[11.5px] font-medium text-[var(--color-ink-muted)]">
                  Sunuma Katkısı
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--color-ink)]">
                  {doc.summary}
                </p>
              </div>
              <p className="border-t border-[var(--color-rule)] pt-4 text-[12px] italic text-[var(--color-ink-muted)]">
                {doc.caption}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[var(--color-rule)] pt-4">
              <button
                type="button"
                onClick={() => onSelect(prevDoc)}
                className="inline-flex h-9 items-center gap-1 rounded-[4px] border border-[var(--color-rule)] px-3 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-linen)] whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Önceki</span>
              </button>
              <button
                type="button"
                onClick={() => onSelect(nextDoc)}
                className="inline-flex h-9 items-center gap-1 rounded-[4px] border border-[var(--color-rule)] px-3 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-linen)] whitespace-nowrap shrink-0"
              >
                <span>Sonraki</span>
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
