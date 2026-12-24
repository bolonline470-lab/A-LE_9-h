import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { SlideMeta, SourceDocument } from '../data/slides';
import {
  formatDuration,
  getCumulativeSecondsBefore,
} from '../utils/presentation';

interface PresenterDrawerProps {
  open: boolean;
  onClose: () => void;
  slide: SlideMeta;
  allSlides: SlideMeta[];
  sourceDocs: SourceDocument[];
  onInspectDoc: (doc: SourceDocument) => void;
  onJumpToSources: () => void;
}

export function PresenterDrawer({
  open,
  onClose,
  slide,
  allSlides,
  sourceDocs,
  onInspectDoc,
  onJumpToSources,
}: PresenterDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [open, onClose]);

  if (!open) return null;

  const startSec = getCumulativeSecondsBefore(allSlides, slide.index);
  const endSec = startSec + slide.durationSeconds;
  const linkedDocs = sourceDocs.filter((d) => slide.sourceDocIds.includes(d.id));

  return (
    <div
      className="anim-fade fixed inset-0 z-40 flex justify-end bg-[#141210]/35 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Konuşmacı notları ve zaman planı"
      onClick={onClose}
    >
      <aside
        className="anim-slide-forward flex h-full w-full max-w-[440px] flex-col border-l border-[var(--color-rule-strong)] bg-[var(--color-sheet)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-rule)] px-6 py-5">
          <div>
            <p className="font-mono text-[12px] text-[var(--color-forest)] tabular-nums">
              Slayt {slide.label} / {String(allSlides.length).padStart(2, '0')} · {formatDuration(startSec)} – {formatDuration(endSec)}
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold leading-snug text-[var(--color-ink)]">
              Konuşmacı Metni
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--color-rule)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-linen)]"
            aria-label="Konuşmacı notlarını kapat"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div>
            <p className="text-[12px] font-medium text-[var(--color-ink-muted)]">
              Bölüm Başlığı · Önerilen Süre {formatDuration(slide.durationSeconds)}
            </p>
            <p className="mt-1 text-base font-medium text-[var(--color-ink)]">
              {slide.title}
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--color-rule)] pt-5">
            {slide.speakerScript.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15px] leading-[1.75] text-[var(--color-ink)]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-paper)] p-4">
            <p className="text-[12px] font-medium text-[var(--color-brass)]">
              Sunum İpucu
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--color-ink-soft)]">
              {slide.pacingTip}
            </p>
          </div>

          {linkedDocs.length > 0 ? (
            <div className="border-t border-[var(--color-rule)] pt-5">
              <p className="text-[12px] font-medium text-[var(--color-ink-muted)]">
                Ek Belgeler (Özgün Kaynaklar)
              </p>
              <div className="mt-3 space-y-2">
                {linkedDocs.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => onInspectDoc(doc)}
                    className="flex w-full items-center justify-between gap-3 rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-paper)] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--color-rule-strong)] hover:bg-[var(--color-linen)]"
                  >
                    <span className="truncate text-[13.5px] font-medium text-[var(--color-ink)]">
                      {doc.plateNumber} · {doc.shortTitle}
                    </span>
                    <span className="shrink-0 text-[12px] text-[var(--color-forest)]">
                      Görüntüle
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="border-t border-[var(--color-rule)] pt-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToSources();
                }}
                className="text-[13px] font-medium text-[var(--color-forest)] underline underline-offset-4 transition-colors hover:text-[var(--color-ink)]"
              >
                Ek belgelere git (Slayt 10)
              </button>
            </div>
          )}
        </div>

        <div className="border-t border-[var(--color-rule)] bg-[var(--color-paper)] px-6 py-3.5 text-[12px] text-[var(--color-ink-muted)]">
          Kısayollar: Ok tuşları geçiş · N notlar · O dizin · F tam ekran
        </div>
      </aside>
    </div>
  );
}
