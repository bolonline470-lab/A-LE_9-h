import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESENTATION_META, SLIDES, SOURCE_DOCUMENTS } from '../data/slides';
import {
  clampSlideIndex,
  formatDuration,
  formatSignedRemaining,
  getCumulativeSecondsBefore,
  getProgressRatio,
  getRemainingSeconds,
  getTimerStatus,
  getTotalDurationSeconds,
  nextSlideIndex,
  parseInitialSlideParam,
  prevSlideIndex,
} from './presentation';

test('presentation slides total exactly 10 minutes (600 seconds)', () => {
  const total = getTotalDurationSeconds(SLIDES);
  assert.equal(total, PRESENTATION_META.targetDurationSeconds);
  assert.equal(total, 600);
});

test('attached source documents are kept exclusively on the final closing slide', () => {
  assert.equal(SOURCE_DOCUMENTS.length, 4);
  const nonFinalDocs = SLIDES.slice(0, -1).flatMap((s) => s.sourceDocIds);
  assert.equal(nonFinalDocs.length, 0, 'Slides 1–9 must not attach source document photos');

  const lastSlide = SLIDES[SLIDES.length - 1];
  assert.equal(lastSlide.id, 'kaynaklar');
  const finalIds = new Set(lastSlide.sourceDocIds);
  for (const doc of SOURCE_DOCUMENTS) {
    assert.ok(finalIds.has(doc.id), `Source doc ${doc.id} must be listed on the final slide`);
    assert.match(doc.src, /^\/assets\/aistudio\/image_[a-z0-9]+\.png$/);
  }
});

test('slide indices are sequential and unique', () => {
  const ids = new Set<string>();
  SLIDES.forEach((slide, i) => {
    assert.equal(slide.index, i);
    assert.ok(!ids.has(slide.id));
    ids.add(slide.id);
    assert.ok(slide.durationSeconds > 0);
    assert.ok(slide.speakerScript.length > 0);
  });
});

test('formatDuration and formatSignedRemaining handle boundaries', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(40), '0:40');
  assert.equal(formatDuration(600), '10:00');
  assert.equal(formatDuration(-15), '0:00');
  assert.equal(formatSignedRemaining(95), '1:35');
  assert.equal(formatSignedRemaining(-12), '+0:12');
});

test('cumulative timing and timer status transitions work accurately', () => {
  assert.equal(getCumulativeSecondsBefore(SLIDES, 0), 0);
  assert.equal(getCumulativeSecondsBefore(SLIDES, 1), 40);
  assert.equal(getCumulativeSecondsBefore(SLIDES, 2), 90);
  assert.equal(getCumulativeSecondsBefore(SLIDES, SLIDES.length), 600);

  assert.equal(getRemainingSeconds(600, 120), 480);
  assert.equal(getTimerStatus(480), 'ok');
  assert.equal(getTimerStatus(90), 'warning');
  assert.equal(getTimerStatus(0), 'warning');
  assert.equal(getTimerStatus(-1), 'over');
});

test('navigation clamping, progress ratio, and slide query parsing behave correctly', () => {
  assert.equal(clampSlideIndex(-3, 10), 0);
  assert.equal(clampSlideIndex(15, 10), 9);
  assert.equal(prevSlideIndex(0, 10), 0);
  assert.equal(nextSlideIndex(9, 10), 9);
  assert.equal(nextSlideIndex(2, 10), 3);
  assert.equal(getProgressRatio(0, 10), 0);
  assert.equal(getProgressRatio(9, 10), 1);
  assert.equal(parseInitialSlideParam('?slide=6', 10), 5);
  assert.equal(parseInitialSlideParam('?slide=99', 10), 9);
  assert.equal(parseInitialSlideParam('?slide=invalid', 10), 0);
  assert.equal(parseInitialSlideParam('', 10), 0);
});
