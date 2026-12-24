import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DISCUSSION_QUESTIONS,
  NOTEBOOK_TRANSCRIPT,
  PRESENTATION_META,
  PROTECTIVE_CHAIN,
  SOLUTIONS,
  SOURCE_DOCUMENTS,
  WORKSHOP_OUTPUTS,
  type SourceDocument,
} from '../../data/slides';
import { ArchivalImage } from '../ArchivalImage';

interface SourcesSlideProps {
  onInspectDoc: (doc: SourceDocument) => void;
}

export function NotebookSlide() {
  const [viewMode, setViewMode] = useState<'ozet' | 'tam'>('ozet');

  return (
    <section aria-label="Birey merkezli yaklaşım ve özet not" className="mx-auto max-w-4xl py-5 lg:py-8">
      <div className="flex flex-col gap-4 border-b border-[var(--color-rule)] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
            Bölüm 06 · Bireycilik · 1:10 dk
          </p>
          <h2 className="anim-stagger-1 headline-balance mt-2 font-display text-[clamp(1.95rem,3.4vw,2.8rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
            Önce “ben” yaklaşımı insanı neden yalnızlaştırır?
          </h2>
        </div>

        <div
          className="anim-stagger-2 inline-flex shrink-0 self-start rounded-[5px] border border-[var(--color-rule)] bg-[var(--color-linen)] p-1 sm:self-end"
          role="tablist"
          aria-label="Not görünümü"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'ozet'}
            onClick={() => setViewMode('ozet')}
            className={`rounded-[3px] px-3.5 py-1.5 text-[12.5px] font-medium transition-all whitespace-nowrap shrink-0 ${
              viewMode === 'ozet'
                ? 'bg-[var(--color-sheet)] text-[var(--color-ink)] shadow-sm'
                : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
            }`}
          >
            Kısa Özet
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'tam'}
            onClick={() => setViewMode('tam')}
            className={`rounded-[3px] px-3.5 py-1.5 text-[12.5px] font-medium transition-all whitespace-nowrap shrink-0 ${
              viewMode === 'tam'
                ? 'bg-[var(--color-sheet)] text-[var(--color-ink)] shadow-sm'
                : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
            }`}
          >
            Tam Defter Metni
          </button>
        </div>
      </div>

      {viewMode === 'ozet' ? (
        <div key="ozet" className="anim-fade mt-8 space-y-8">
          <blockquote className="rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] p-7 lg:p-10">
            <p className="headline-balance font-display text-[clamp(1.4rem,2.4vw,1.9rem)] italic leading-[1.48] text-[var(--color-ink)]">
              “{NOTEBOOK_TRANSCRIPT.conclusion}”
            </p>
            <footer className="mt-4 text-[12.5px] text-[var(--color-ink-muted)]">
              Çalışma notunun temel sonucu
            </footer>
          </blockquote>

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
            <div className="border-t border-[var(--color-rule-strong)] pt-5">
              <p className="font-mono text-[12px] text-[var(--color-brass)]">01</p>
              <h3 className="mt-1.5 font-display text-[22px] font-medium text-[var(--color-ink)]">
                Birey merkezli bakış
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-[var(--color-ink-soft)]">
                Kişinin kendi istek, düşünce ve çıkarlarını her şeyin önüne
                koyması, çevresindeki insanların ihtiyaçlarını görünmez kılar.
              </p>
            </div>
            <div className="border-t border-[var(--color-forest)] pt-5">
              <p className="font-mono text-[12px] text-[var(--color-forest)]">02</p>
              <h3 className="mt-1.5 font-display text-[22px] font-medium text-[var(--color-forest)]">
                Ailenin gerçek işlevi
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-[var(--color-ink-soft)]">
                İnsan sevgiye, desteğe ve dayanışmaya ihtiyaç duyar; aile bu
                güvenli bağı kurarak yalnızlığı ve savunmasızlığı önler.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <article
          key="tam"
          className="anim-fade mt-8 space-y-4 rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] p-7 lg:p-9"
        >
          <h3 className="font-display text-2xl font-medium text-[var(--color-ink)]">
            {NOTEBOOK_TRANSCRIPT.heading}
          </h3>
          {NOTEBOOK_TRANSCRIPT.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="max-w-[68ch] text-[15px] leading-[1.8] text-[var(--color-ink-soft)]"
            >
              {p}
            </p>
          ))}
          <h4 className="pt-2 font-display text-xl font-medium text-[var(--color-forest)]">
            {NOTEBOOK_TRANSCRIPT.subheading}
          </h4>
          <p className="max-w-[68ch] text-[15px] leading-[1.8] text-[var(--color-ink-soft)]">
            {NOTEBOOK_TRANSCRIPT.subParagraph}
          </p>
          <p className="border-t border-[var(--color-rule)] pt-4 font-display text-[17.5px] italic text-[var(--color-ink)]">
            {NOTEBOOK_TRANSCRIPT.conclusion}
          </p>
        </article>
      )}
    </section>
  );
}

export function ProtectiveRoofSlide() {
  return (
    <section aria-label="Ailenin koruyucu niteliğinin zayıflaması" className="py-6 lg:py-10">
      <div className="max-w-3xl">
        <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
          Bölüm 07 · Neden–Sonuç Zinciri · 1:00 dk
        </p>
        <h2 className="anim-stagger-1 headline-balance mt-2.5 font-display text-[clamp(2rem,3.5vw,2.95rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
          Ailenin koruyucu niteliği nasıl zayıflar?
        </h2>
        <p className="anim-stagger-2 mt-4 max-w-[62ch] text-[15.5px] leading-[1.72] text-[var(--color-ink-soft)]">
          Bireycilik tek başına bağımsızlık gibi görünse de iletişimsizlikle
          birleştiğinde dört aşamalı bir kırılma üretir.
        </p>
      </div>

      <div className="anim-stagger-3 mt-11 grid gap-8 md:grid-cols-4 md:gap-5">
        {PROTECTIVE_CHAIN.map((node, index) => (
          <div key={node.step} className="relative flex flex-col">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-rule-strong)] bg-[var(--color-sheet)] font-mono text-[13px] font-medium text-[var(--color-forest)] tabular-nums">
                {node.step}
              </span>
              {index < PROTECTIVE_CHAIN.length - 1 && (
                <div className="hidden h-px flex-1 items-center justify-end bg-[var(--color-rule-strong)] md:flex">
                  <ArrowRight
                    className="-mr-1 h-3.5 w-3.5 text-[var(--color-ink-muted)]"
                    strokeWidth={1.6}
                  />
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-[var(--color-rule)] pt-4">
              <p className="text-[11.5px] font-medium text-[var(--color-brass)]">
                {node.kind}
              </p>
              <h3 className="mt-1.5 font-display text-[21px] font-medium leading-snug text-[var(--color-ink)]">
                {node.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--color-ink-soft)]">
                {node.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="anim-stagger-4 mt-12 flex flex-col gap-4 border-t border-b border-[var(--color-rule-strong)] py-6 md:flex-row md:items-center md:justify-between">
        <p className="text-[14.5px] text-[var(--color-ink-soft)]">
          Aile bağları gevşediğinde kaybedilen şey yalnızca gelenek değildir:
        </p>
        <p className="font-display text-[19px] font-medium text-[var(--color-forest)]">
          Güven · Sevgi · Destek · Birlikte ayakta kalma gücü
        </p>
      </div>
    </section>
  );
}

export function SolutionsSlide() {
  const [selectedNum, setSelectedNum] = useState(SOLUTIONS[0].num);
  const current = SOLUTIONS.find((s) => s.num === selectedNum) ?? SOLUTIONS[0];

  return (
    <section aria-label="Sahte refah algısına karşı beş çözüm önerisi" className="py-5 lg:py-7">
      <div className="max-w-3xl">
        <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
          Bölüm 08 · Çözüm Önerileri · 1:30 dk
        </p>
        <h2 className="anim-stagger-1 headline-balance mt-2.5 font-display text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
          Sahte refah algısına karşı 5 çözüm önerisi
        </h2>
      </div>

      <div className="anim-stagger-2 mt-8 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.1fr)] lg:gap-12">
        <div className="border-t border-[var(--color-rule-strong)]" role="tablist" aria-label="Çözüm önerileri">
          {SOLUTIONS.map((item) => {
            const active = item.num === selectedNum;
            return (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedNum(item.num)}
                className={`flex w-full items-baseline gap-4 border-b border-[var(--color-rule)] py-4 text-left transition-colors ${
                  active
                    ? 'bg-[var(--color-forest-soft)]/75 px-3 text-[var(--color-forest)]'
                    : 'px-1 text-[var(--color-ink)] hover:bg-[var(--color-linen)]/55 hover:px-3'
                }`}
              >
                <span className="shrink-0 font-mono text-[12.5px] opacity-80 tabular-nums">
                  {item.num}
                </span>
                <span className="font-display text-[18.5px] font-medium leading-snug">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <article
          key={current.num}
          className="anim-fade flex flex-col justify-between rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] p-7 lg:p-9"
        >
          <div>
            <p className="font-mono text-[12px] text-[var(--color-brass)] tabular-nums">
              Öneri {current.num} / 05
            </p>
            <h3 className="mt-3 font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-medium leading-[1.2] text-[var(--color-ink)]">
              {current.title}
            </h3>
            <p className="mt-3 font-display text-[17px] italic text-[var(--color-forest)]">
              {current.summary}
            </p>
            <p className="mt-5 text-[15.5px] leading-[1.8] text-[var(--color-ink-soft)]">
              {current.detail}
            </p>
          </div>

          <div className="mt-8 flex items-baseline justify-between gap-4 border-t border-[var(--color-rule)] pt-4 text-[12.5px]">
            <span className="text-[var(--color-ink-muted)]">Sorumluluk alanı</span>
            <span className="font-medium text-[var(--color-ink)]">{current.actor}</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export function WorkshopReportSlide() {
  const [tab, setTab] = useState<'rapor' | 'sorular'>('rapor');

  return (
    <section aria-label="Masa raporu çıktıları ve tartışma soruları" className="py-5 lg:py-7">
      <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-rule)] pb-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
            Bölüm 09 · Çalıştay Çıktısı · 0:50 dk
          </p>
          <h2 className="anim-stagger-1 headline-balance mt-2.5 font-display text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
            Masa raporuna aktarılacak çıktılar
          </h2>
        </div>

        <div
          className="anim-stagger-2 inline-flex shrink-0 self-start rounded-[5px] border border-[var(--color-rule)] bg-[var(--color-linen)] p-1 lg:self-auto"
          role="tablist"
          aria-label="Rapor veya tartışma soruları"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'rapor'}
            onClick={() => setTab('rapor')}
            className={`rounded-[3px] px-3.5 py-1.5 text-[13px] font-medium transition-all whitespace-nowrap shrink-0 ${
              tab === 'rapor'
                ? 'bg-[var(--color-sheet)] text-[var(--color-ink)] shadow-sm'
                : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
            }`}
          >
            Rapor Özeti
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sorular'}
            onClick={() => setTab('sorular')}
            className={`rounded-[3px] px-3.5 py-1.5 text-[13px] font-medium transition-all whitespace-nowrap shrink-0 ${
              tab === 'sorular'
                ? 'bg-[var(--color-sheet)] text-[var(--color-ink)] shadow-sm'
                : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
            }`}
          >
            4 Tartışma Sorusu
          </button>
        </div>
      </div>

      {tab === 'rapor' ? (
        <div key="rapor" className="anim-fade mt-8 grid gap-8 md:grid-cols-3 md:gap-7">
          {WORKSHOP_OUTPUTS.map((group, idx) => (
            <div key={group.heading} className="border-t border-[var(--color-ink)] pt-5">
              <p className="font-mono text-[12px] text-[var(--color-brass)] tabular-nums">
                Çıktı 0{idx + 1}
              </p>
              <h3 className="mt-2 font-display text-[21px] font-medium leading-snug text-[var(--color-ink)]">
                {group.heading}
              </h3>
              <ul className="mt-4 space-y-3.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-[var(--color-rule)] pb-3.5 text-[14.5px] leading-[1.7] text-[var(--color-ink-soft)] last:border-b-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div key="sorular" className="anim-fade mt-8 border-t border-[var(--color-rule-strong)]">
          {DISCUSSION_QUESTIONS.map((q, i) => (
            <div
              key={q}
              className="grid grid-cols-[44px_1fr] items-baseline gap-4 border-b border-[var(--color-rule)] py-5"
            >
              <span className="font-mono text-[13px] text-[var(--color-forest)] tabular-nums">
                S{i + 1}
              </span>
              <p className="font-display text-[clamp(1.15rem,1.9vw,1.5rem)] leading-snug text-[var(--color-ink)]">
                {q}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="anim-stagger-4 mt-10 border-t border-[var(--color-rule)] pt-4 text-[13px] italic text-[var(--color-ink-muted)]">
        İlke: Tartışmalarda herkesin söz almasına, farklı görüşlerin saygıyla dinlenmesine ve önerilerin uygulanabilir olmasına dikkat edilir.
      </div>
    </section>
  );
}

export function SourcesClosingSlide({ onInspectDoc }: SourcesSlideProps) {
  return (
    <section aria-label="Kapanış ve ek belgeler" className="py-5 lg:py-6">
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--color-rule)] pb-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
            Bölüm 10 · Kapanış · 0:30 dk
          </p>
          <h2 className="anim-stagger-1 headline-balance mt-2 font-display text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
            Güçlü toplum, birbirini gözeten aileyle başlar.
          </h2>
          <p className="anim-stagger-2 mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
            Gerçek refah tüketim hızında değil; sevgi, güven ve dayanışma
            üzerine kurulan aile bağlarında saklıdır.
          </p>
        </div>
        <p className="anim-stagger-2 shrink-0 text-[14px] text-[var(--color-ink)] md:text-right">
          Dinlediğiniz için teşekkür ederiz.
          <span className="mt-0.5 block text-[12.5px] text-[var(--color-ink-muted)]">
            {PRESENTATION_META.table} · {PRESENTATION_META.school}
          </span>
        </p>
      </div>

      {/* Supplementary original documents — placed solely on the final page */}
      <div className="anim-stagger-3 mt-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[13px] font-medium text-[var(--color-ink)]">
            Ek Belgeler · Çalıştayda Yararlanılan Özgün Sayfalar
          </h3>
          <span className="text-[12px] italic text-[var(--color-ink-muted)]">
            Yakından incelemek için belgeye tıklayın
          </span>
        </div>

        <div className="grid grid-cols-2 items-start gap-5 lg:grid-cols-4 lg:gap-6">
          {SOURCE_DOCUMENTS.map((doc) => {
            const cropClass =
              doc.id === 'tablo'
                ? 'aspect-[3/4] object-[50%_20%]'
                : doc.id === 'cozum-notu'
                  ? 'aspect-[3/4] object-[50%_18%]'
                  : 'aspect-[3/4] object-top';
            return (
              <div key={doc.id} className="flex flex-col">
                <ArchivalImage
                  doc={doc}
                  onInspect={onInspectDoc}
                  imageClassName={cropClass}
                  compact
                />
                <p className="mt-1.5 text-[12px] leading-snug text-[var(--color-ink-muted)]">
                  {doc.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
