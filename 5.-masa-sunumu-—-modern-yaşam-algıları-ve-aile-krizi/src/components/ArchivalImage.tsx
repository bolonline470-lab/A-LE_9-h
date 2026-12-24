import { useState } from 'react';
import { FileText, ZoomIn } from 'lucide-react';
import type { SourceDocument } from '../data/slides';

interface ArchivalImageProps {
  doc: SourceDocument;
  onInspect: (doc: SourceDocument) => void;
  className?: string;
  imageClassName?: string;
  showCaption?: boolean;
  compact?: boolean;
}

export function ArchivalImage({
  doc,
  onInspect,
  className = '',
  imageClassName = '',
  showCaption = true,
  compact = false,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 flex flex-col ${className}`}>
      <button
        type="button"
        onClick={() => onInspect(doc)}
        className="archival-mat group relative block w-full overflow-hidden rounded-[4px] text-left"
        aria-label={`${doc.title} belgesini büyüt`}
      >
        <div className="relative w-full overflow-hidden bg-[var(--color-linen)]">
          {!hasError ? (
            <img
              src={doc.src}
              alt={doc.alt}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`block w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02] ${imageClassName}`}
            />
          ) : (
            <div className="flex min-h-[180px] flex-col items-center justify-center gap-2 bg-[var(--color-linen)] p-6 text-center text-[var(--color-ink-muted)]">
              <FileText className="h-7 w-7 opacity-70" strokeWidth={1.5} />
              <span className="text-sm font-medium text-[var(--color-ink)]">{doc.shortTitle}</span>
              <span className="text-xs">{doc.plateNumber}</span>
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-[3px] bg-[var(--color-ink)]/82 px-2.5 py-1 text-[11px] font-medium text-[var(--color-sheet)] opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>İncele</span>
          </span>
        </div>
      </button>

      {showCaption && (
        <figcaption
          className={`flex items-baseline justify-between gap-3 text-[var(--color-ink-muted)] ${
            compact ? 'mt-2 text-[11.5px]' : 'mt-2.5 text-[12.5px]'
          }`}
        >
          <span className="truncate font-medium text-[var(--color-ink-soft)]">
            {doc.plateNumber} · {doc.shortTitle}
          </span>
          {!compact && (
            <span className="shrink-0 text-[11.5px] italic font-display">
              Büyütmek için tıklayın
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
