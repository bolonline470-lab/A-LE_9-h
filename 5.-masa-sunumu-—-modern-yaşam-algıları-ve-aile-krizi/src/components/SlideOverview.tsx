import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { SlideMeta } from '../data/slides';
import {
  formatDuration,
  getCumulativeSecondsBefore,
  getTotalDurationSeconds,
} from '../utils/presentation';

interface SlideOverviewProps {
  open: boolean;
  onClose: () => void;
  slides: SlideMeta[];
  currentIndex: number;
  onSelect: (index: number) => void;
}

export function SlideOverview({
  open,
  onClose,
  slides,
  currentIndex,
  onSelect,
}: SlideOverviewProps) {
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

  const totalSeconds = getTotalDurationSeconds(slides);

  return (
    <div
      className="anim-fade fixed inset-0 z-40 flex items-center justify-center bg-[#141210]/45 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Slayt dizini ve 10 dakikalık akış"
      onClick={onClose}
    >
      <div
        className="anim-dialog flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[6px] border border-[var(--color-rule-strong)] bg-[var(--color-sheet)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--color-rule)] px-6 py-4">
          <div>
            <p className="text-[12px] text-[var(--color-ink-muted)] tabular-nums">
              10 Slayt · Toplam {formatDuration(totalSeconds)} Dakika
            </p>
            <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
              Sunum Dizini
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--color-rule)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-linen)]"
            aria-label="Sunum dizinini kapat"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-0 overflow-y-auto px-6 py-2 md:grid-cols-2">
          {slides.map((slide) => {
            const isActive = slide.index === currentIndex;
            const start = getCumulativeSecondsBefore(slides, slide.index);
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelect(slide.index);
                  onClose();
                }}
                className={`group flex items-baseline justify-between gap-4 border-b border-[var(--color-rule)] py-4 text-left transition-colors ${
                  isActive
                    ? 'text-[var(--color-forest)]'
                    : 'text-[var(--color-ink)] hover:text-[var(--color-forest)]'
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-3.5">
                  <span
                    className={`font-mono text-[13px] tabular-nums ${
                      isActive
                        ? 'font-medium text-[var(--color-forest)]'
                        : 'text-[var(--color-ink-muted)]'
                    }`}
                  >
                    {slide.label}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] text-[var(--color-ink-muted)]">
                      {slide.section} · Başlangıç {formatDuration(start)}
                    </p>
                    <p className="mt-0.5 truncate font-display text-[17px] font-medium leading-snug">
                      {slide.title}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[12px] text-[var(--color-ink-muted)] tabular-nums">
                  {formatDuration(slide.durationSeconds)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-rule)] bg-[var(--color-paper)] px-6 py-3 text-[12px] text-[var(--color-ink-muted)]">
          <span>Geçiş yapmak istediğiniz slayta tıklayın.</span>
          <span className="tabular-nums">5. Masa · 25 Aralık 2026</span>
        </div>
      </div>
    </div>
  );
}
