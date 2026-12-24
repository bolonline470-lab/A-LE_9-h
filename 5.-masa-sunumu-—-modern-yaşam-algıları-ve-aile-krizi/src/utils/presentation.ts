import type { SlideMeta } from '../data/slides';

export type TimerStatus = 'ok' | 'warning' | 'over';

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function formatSignedRemaining(remainingSeconds: number): string {
  if (remainingSeconds < 0) {
    return `+${formatDuration(Math.abs(remainingSeconds))}`;
  }
  return formatDuration(remainingSeconds);
}

export function getTotalDurationSeconds(slides: Pick<SlideMeta, 'durationSeconds'>[]): number {
  return slides.reduce((sum, slide) => sum + slide.durationSeconds, 0);
}

export function getCumulativeSecondsBefore(
  slides: Pick<SlideMeta, 'durationSeconds'>[],
  slideIndex: number
): number {
  const limit = Math.max(0, Math.min(slideIndex, slides.length));
  let total = 0;
  for (let i = 0; i < limit; i++) {
    total += slides[i].durationSeconds;
  }
  return total;
}

export function getRemainingSeconds(totalSeconds: number, elapsedSeconds: number): number {
  return totalSeconds - elapsedSeconds;
}

export function getTimerStatus(remainingSeconds: number): TimerStatus {
  if (remainingSeconds < 0) return 'over';
  if (remainingSeconds <= 90) return 'warning';
  return 'ok';
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(index, totalSlides - 1));
}

export function nextSlideIndex(current: number, totalSlides: number): number {
  return clampSlideIndex(current + 1, totalSlides);
}

export function prevSlideIndex(current: number, totalSlides: number): number {
  return clampSlideIndex(current - 1, totalSlides);
}

export function getProgressRatio(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 1) return 1;
  return clampSlideIndex(currentIndex, totalSlides) / (totalSlides - 1);
}

export function parseInitialSlideParam(search: string, totalSlides: number): number {
  const params = new URLSearchParams(search);
  const raw = params.get('slide');
  if (!raw) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return clampSlideIndex(parsed - 1, totalSlides);
}
