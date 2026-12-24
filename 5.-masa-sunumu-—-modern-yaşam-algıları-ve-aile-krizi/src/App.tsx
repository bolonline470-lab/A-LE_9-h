import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  PRESENTATION_META,
  SLIDES,
  SOURCE_DOCUMENTS,
  type SourceDocument,
} from './data/slides';
import {
  formatDuration,
  formatSignedRemaining,
  getCumulativeSecondsBefore,
  getProgressRatio,
  getRemainingSeconds,
  getTimerStatus,
  nextSlideIndex,
  parseInitialSlideParam,
  prevSlideIndex,
} from './utils/presentation';
import {
  CoverSlide,
  EconomyVsPerceptionSlide,
  FocusSlide,
  RolesAndBalanceSlide,
  SpeedAndConsumptionSlide,
} from './components/slides/OpeningSlides';
import {
  NotebookSlide,
  ProtectiveRoofSlide,
  SolutionsSlide,
  SourcesClosingSlide,
  WorkshopReportSlide,
} from './components/slides/ClosingSlides';
import { DocumentLightbox } from './components/DocumentLightbox';
import { PresenterDrawer } from './components/PresenterDrawer';
import { SlideOverview } from './components/SlideOverview';

const TOP_NAV_ITEMS = [
  { label: 'Giriş', targetIndex: 0, range: [0, 1] },
  { label: 'Teşhis', targetIndex: 2, range: [2, 4] },
  { label: 'Bireycilik', targetIndex: 5, range: [5, 6] },
  { label: 'Çözümler', targetIndex: 7, range: [7, 8] },
  { label: 'Kapanış', targetIndex: 9, range: [9, 9] },
] as const;

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(() =>
    parseInitialSlideParam(window.location.search, SLIDES.length)
  );
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [activeDoc, setActiveDoc] = useState<SourceDocument | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const mainRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const currentSlide = SLIDES[currentIndex];
  const progressRatio = useMemo(
    () => getProgressRatio(currentIndex, SLIDES.length),
    [currentIndex]
  );
  const remainingSeconds = getRemainingSeconds(
    PRESENTATION_META.targetDurationSeconds,
    elapsedSeconds
  );
  const timerStatus = getTimerStatus(remainingSeconds);
  const slideTargetEnd =
    getCumulativeSecondsBefore(SLIDES, currentIndex) +
    currentSlide.durationSeconds;

  const goToSlide = useCallback((target: number) => {
    setCurrentIndex((prev) => {
      const clamped = Math.max(0, Math.min(target, SLIDES.length - 1));
      if (clamped !== prev) {
        setDirection(clamped > prev ? 'forward' : 'backward');
      }
      return clamped;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = nextSlideIndex(prev, SLIDES.length);
      if (next !== prev) setDirection('forward');
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const prevIdx = prevSlideIndex(prev, SLIDES.length);
      if (prevIdx !== prev) setDirection('backward');
      return prevIdx;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStart = useCallback(() => {
    if (!timerRunning && elapsedSeconds === 0) {
      setTimerRunning(true);
    }
    goNext();
  }, [elapsedSeconds, goNext, timerRunning]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        /* Fullscreen may be restricted inside embedded frames */
      });
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeDoc || notesOpen || overviewOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ' && target?.tagName !== 'BUTTON') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setNotesOpen(true);
      } else if (e.key.toLowerCase() === 'o') {
        e.preventDefault();
        setOverviewOpen(true);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, goNext, goPrev, goToSlide, notesOpen, overviewOpen, toggleFullscreen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 70) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const renderSlide = () => {
    switch (currentSlide.id) {
      case 'kapak':
        return <CoverSlide onStart={handleStart} onJumpTo={goToSlide} />;
      case 'odak':
        return <FocusSlide onJumpTo={goToSlide} />;
      case 'ekonomi-algi':
        return <EconomyVsPerceptionSlide />;
      case 'hiz-tuketim':
        return <SpeedAndConsumptionSlide />;
      case 'roller-denge':
        return <RolesAndBalanceSlide />;
      case 'birey-defter':
        return <NotebookSlide />;
      case 'koruyucu-cati':
        return <ProtectiveRoofSlide />;
      case 'cozumler':
        return <SolutionsSlide />;
      case 'masa-raporu':
        return <WorkshopReportSlide />;
      case 'kaynaklar':
        return <SourcesClosingSlide onInspectDoc={setActiveDoc} />;
    }
  };

  return (
    <div
      className="paper-grain relative flex min-h-screen flex-col text-[var(--color-ink)]"
      data-current-slide={currentIndex + 1}
    >
      {/* Progress hairline */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 right-0 left-0 z-30 h-[2px] bg-[var(--color-rule)]/50"
      >
        <div
          className="h-full origin-left bg-[var(--color-forest)] transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${progressRatio})` }}
        />
      </div>

      {/* Top Bar: strictly 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-20 flex h-14 items-center justify-between gap-8 border-b border-[var(--color-rule)] bg-[var(--color-paper)]/94 px-4 backdrop-blur-[6px] sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => goToSlide(0)}
          className="font-display text-[19px] font-semibold tracking-[-0.01em] text-[var(--color-ink)] whitespace-nowrap shrink-0"
        >
          Kale’m Ailem
        </button>

        <nav
          aria-label="Sunum bölümleri"
          className="hidden items-center gap-6 md:flex"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const isActive =
              currentIndex >= item.range[0] && currentIndex <= item.range[1];
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => goToSlide(item.targetIndex)}
                className={`border-b py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[var(--color-forest)] text-[var(--color-forest)]'
                    : 'border-transparent text-[var(--color-ink-soft)] hover:border-[var(--color-rule-strong)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => setNotesOpen(true)}
            className="inline-flex h-9 items-center rounded-[4px] border border-[var(--color-rule-strong)] bg-[var(--color-sheet)] px-4 text-[13px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)] whitespace-nowrap shrink-0"
          >
            Konuşmacı Notları
          </button>
        </div>
      </header>

      {/* Main Slide Stage */}
      <main
        ref={mainRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-5 pb-20 pt-3 sm:px-8 lg:px-12"
      >
        <div
          key={currentSlide.id}
          className={
            direction === 'forward'
              ? 'anim-slide-forward'
              : 'anim-slide-backward'
          }
        >
          {renderSlide()}
        </div>
      </main>

      {/* Quiet Presenter Control Rail */}
      <footer className="no-print fixed right-0 bottom-0 left-0 z-20 flex h-12 items-center justify-between gap-4 border-t border-[var(--color-rule)] bg-[var(--color-paper)]/96 px-4 backdrop-blur-[6px] sm:h-14 sm:px-8 lg:px-12">
        {/* Left: Timer */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--color-forest)] shrink-0"
            aria-label={timerRunning ? 'Sayacı duraklat' : '10 dakikalık sayacı başlat'}
          >
            {timerRunning ? (
              <Pause className="h-3.5 w-3.5" strokeWidth={1.9} />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" strokeWidth={1.9} />
            )}
          </button>

          <span
            aria-live="polite"
            className={`font-mono text-[13px] font-medium tabular-nums whitespace-nowrap shrink-0 ${
              timerStatus === 'over'
                ? 'text-[#9b2c2c]'
                : timerStatus === 'warning'
                  ? 'text-[var(--color-brass)]'
                  : 'text-[var(--color-ink)]'
            }`}
          >
            {formatSignedRemaining(remainingSeconds)}
          </span>

          {elapsedSeconds > 0 && (
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setElapsedSeconds(0);
              }}
              className="hidden h-7 w-7 items-center justify-center rounded-[4px] text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-linen)] hover:text-[var(--color-ink)] sm:inline-flex"
              aria-label="Sayacı sıfırla"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          )}

          <span className="hidden pl-2 text-[12px] text-[var(--color-ink-muted)] lg:inline whitespace-nowrap">
            Hedef bitiş {formatDuration(slideTargetEnd)}
          </span>
        </div>

        {/* Center: Slide navigation */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="inline-flex h-8 items-center gap-1 rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] px-2.5 text-[12.5px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-rule-strong)] hover:bg-[var(--color-linen)] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            aria-label="Önceki slayt"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Önceki</span>
          </button>

          <span className="min-w-[56px] text-center font-mono text-[13px] text-[var(--color-ink-soft)] tabular-nums whitespace-nowrap">
            {currentSlide.label} / {String(SLIDES.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={currentIndex === SLIDES.length - 1}
            className="inline-flex h-8 items-center gap-1 rounded-[4px] bg-[var(--color-forest)] px-2.5 text-[12.5px] font-medium text-[var(--color-sheet)] transition-colors hover:bg-[#163628] disabled:cursor-not-allowed disabled:bg-[var(--color-rule-strong)] disabled:opacity-55 whitespace-nowrap shrink-0"
            aria-label="Sonraki slayt"
          >
            <span className="hidden sm:inline">Sonraki</span>
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Right: Overview & Fullscreen */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] px-2.5 text-[12.5px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-rule-strong)] hover:bg-[var(--color-linen)] whitespace-nowrap shrink-0"
            aria-label="Slayt dizinini aç"
          >
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="hidden sm:inline">Dizin</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-rule-strong)] hover:bg-[var(--color-linen)] sm:inline-flex shrink-0"
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran yap'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </footer>

      <PresenterDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        slide={currentSlide}
        allSlides={SLIDES}
        sourceDocs={SOURCE_DOCUMENTS}
        onInspectDoc={setActiveDoc}
        onJumpToSources={() => goToSlide(SLIDES.length - 1)}
      />

      <SlideOverview
        open={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        slides={SLIDES}
        currentIndex={currentIndex}
        onSelect={goToSlide}
      />

      <DocumentLightbox
        doc={activeDoc}
        allDocs={SOURCE_DOCUMENTS}
        onClose={() => setActiveDoc(null)}
        onSelect={setActiveDoc}
      />
    </div>
  );
}
