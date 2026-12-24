import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ECONOMIC_FACTORS,
  MODERN_HABITS,
  PERCEPTION_FACTORS,
  PRESENTATION_META,
  ROLE_BALANCE_POINTS,
} from '../../data/slides';

interface CoverSlideProps {
  onStart: () => void;
  onJumpTo: (index: number) => void;
}

const COVER_CHAPTERS = [
  { num: 'I', label: 'Giriş ve Odak Noktası', span: '0:00 – 1:30', target: 1 },
  { num: 'II', label: 'Teşhis: Ekonomi, Hız ve Roller', span: '1:30 – 5:20', target: 2 },
  { num: 'III', label: 'Önce “Ben” ve Koruyucu Çatı', span: '5:20 – 7:30', target: 5 },
  { num: 'IV', label: 'Çözüm Önerileri ve Rapor', span: '7:30 – 10:00', target: 7 },
] as const;

export function CoverSlide({ onStart, onJumpTo }: CoverSlideProps) {
  return (
    <section
      aria-label="Kapak slaytı"
      className="flex min-h-[calc(100vh-156px)] flex-col justify-between gap-10 py-6 lg:py-8"
    >
      <div className="grid flex-1 items-center gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.85fr)] lg:gap-16">
        <div className="flex flex-col items-start">
          <p className="anim-stagger-1 text-[13px] font-medium tracking-[0.04em] text-[var(--color-forest)]">
            {PRESENTATION_META.project} · {PRESENTATION_META.school}
          </p>

          <h1 className="anim-stagger-2 headline-balance mt-5 font-display text-[clamp(2.75rem,5.4vw,4.65rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[var(--color-ink)]">
            Modern Yaşam Algıları ve Aile Krizi
          </h1>

          <p className="anim-stagger-3 mt-5 max-w-xl font-display text-[clamp(1.15rem,1.9vw,1.45rem)] italic leading-relaxed text-[var(--color-ink-soft)]">
            “{PRESENTATION_META.motto}”
          </p>

          <div className="anim-stagger-3 mt-7 h-px w-20 bg-[var(--color-rule-strong)]" />

          <p className="anim-stagger-3 mt-6 max-w-[52ch] text-[15.5px] leading-[1.72] text-[var(--color-ink-soft)]">
            Ekonomik koşulları, hız ve tüketim alışkanlıklarını, değişen aile
            rollerini ve uygulanabilir beş çözüm önerisini bir araya getiren on
            dakikalık çalıştay sunumu.
          </p>

          <div className="anim-stagger-4 mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex h-12 items-center gap-2.5 rounded-[4px] bg-[var(--color-forest)] px-7 text-[14.5px] font-medium text-[var(--color-sheet)] transition-colors duration-200 hover:bg-[#163628] whitespace-nowrap shrink-0"
            >
              <span>Sunuma Başla</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <span className="text-[13px] text-[var(--color-ink-muted)] tabular-nums">
              10 slayt · 10:00 dakika
            </span>
          </div>
        </div>

        {/* Pure typographic monograph contents block — calm, zero clutter */}
        <aside
          aria-label="Sunum planı özeti"
          className="anim-stagger-3 w-full border-t border-[var(--color-ink)] pt-5 lg:justify-self-end"
        >
          <div className="flex items-baseline justify-between gap-4 pb-4">
            <p className="text-[12.5px] font-medium text-[var(--color-ink)]">
              On Dakikalık Akış
            </p>
            <span className="font-mono text-[12px] text-[var(--color-forest)] tabular-nums">
              10:00 dk
            </span>
          </div>

          <div className="border-t border-[var(--color-rule)]">
            {COVER_CHAPTERS.map((ch) => (
              <button
                key={ch.num}
                type="button"
                onClick={() => onJumpTo(ch.target)}
                className="group flex w-full items-baseline justify-between gap-4 border-b border-[var(--color-rule)] py-4 text-left transition-colors hover:bg-[var(--color-linen)]/45"
              >
                <div className="flex min-w-0 items-baseline gap-3.5">
                  <span className="w-6 shrink-0 font-display text-[17px] font-medium text-[var(--color-brass)]">
                    {ch.num}
                  </span>
                  <span className="truncate font-display text-[17px] font-medium text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-forest)]">
                    {ch.label}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[11.5px] text-[var(--color-ink-muted)] tabular-nums">
                  {ch.span}
                </span>
              </button>
            ))}
          </div>

          <p className="pt-4 text-[12.5px] leading-relaxed text-[var(--color-ink-muted)]">
            Özgün çalıştay belgeleri sunum sonunda ek kaynak olarak yer alır.
          </p>
        </aside>
      </div>

      <div className="anim-stagger-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-rule)] pt-4 text-[13px] text-[var(--color-ink-muted)]">
        <span>
          {PRESENTATION_META.table} · Öğretmen ve Öğrenci Sunumu
        </span>
        <span className="font-mono text-[12px] tabular-nums">
          {PRESENTATION_META.date}
        </span>
      </div>
    </section>
  );
}

export function FocusSlide({ onJumpTo }: Pick<CoverSlideProps, 'onJumpTo'>) {
  const acts = [
    {
      num: 'I',
      title: 'Ekonomi mi, Yaşam Algısı mı?',
      desc: 'Somut geçim koşulları ile zihniyet dönüşümünü birbirinden ayırmak.',
      time: '1:30 – 2:45',
      durationSec: 75,
      target: 2,
    },
    {
      num: 'II',
      title: 'Hız, Haz ve Değişen Roller',
      desc: 'Dopamin kültürü, kariyer öncelikleri ve iş–aile dengesizliği.',
      time: '2:45 – 5:00',
      durationSec: 135,
      target: 3,
    },
    {
      num: 'III',
      title: 'Önce “Ben” ve Koruyucu Çatı',
      desc: 'Bireyciliğin iletişime, yalnızlığa ve aile bağlarına etkisi.',
      time: '5:00 – 7:10',
      durationSec: 130,
      target: 5,
    },
    {
      num: 'IV',
      title: 'Çözüm Önerileri ve Rapor',
      desc: 'Sahte refah algısına karşı beş adım ve çalıştay çıktıları.',
      time: '7:10 – 10:00',
      durationSec: 170,
      target: 7,
    },
  ];

  const timingBars = [
    { label: 'Giriş ve Odak (Slayt 1–2)', duration: '1:30', pct: 15, tone: 'bg-[var(--color-rule-strong)]' },
    { label: 'Teşhis ve Roller (Slayt 3–5)', duration: '3:30', pct: 35, tone: 'bg-[var(--color-brass)]' },
    { label: 'Bireycilik ve Etki (Slayt 6–7)', duration: '2:10', pct: 21.7, tone: 'bg-[var(--color-ink-soft)]' },
    { label: 'Çözümler ve Kapanış (Slayt 8–10)', duration: '2:50', pct: 28.3, tone: 'bg-[var(--color-forest)]' },
  ];

  return (
    <section aria-label="Masanın odak noktası ve sunum akışı" className="py-5 lg:py-7">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.85fr)] lg:gap-16">
        <div>
          <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
            Bölüm 02 · Masanın Odak Noktası · 0:50 dk
          </p>
          <h2 className="anim-stagger-1 headline-balance mt-2.5 font-display text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
            Modern yaşam biçimleri aile kurumunu nasıl dönüştürüyor?
          </h2>

          <p className="anim-stagger-2 mt-4 max-w-[60ch] text-[15.5px] leading-[1.7] text-[var(--color-ink-soft)]">
            Çalıştay yönergemiz, modern yaşamın aile kurma, evlilik, iş yaşamı
            ve aile içi sorumluluklar üzerindeki etkilerini yargılayıcı olmayan
            bir dille ve uygulanabilir önerilerle ele almamızı bekliyor.
          </p>

          <div className="anim-stagger-3 mt-7 border-t border-[var(--color-rule-strong)]">
            {acts.map((act) => (
              <button
                key={act.num}
                type="button"
                onClick={() => onJumpTo(act.target)}
                className="group flex w-full items-baseline justify-between gap-4 border-b border-[var(--color-rule)] py-4 text-left transition-colors hover:bg-[var(--color-linen)]/45 sm:px-2"
              >
                <div className="flex min-w-0 items-baseline gap-4">
                  <span className="w-6 shrink-0 font-display text-lg font-medium text-[var(--color-brass)]">
                    {act.num}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[19px] font-medium leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-forest)]">
                      {act.title}
                    </p>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--color-ink-soft)]">
                      {act.desc}
                    </p>
                  </div>
                </div>
                <span className="hidden shrink-0 font-mono text-[12px] text-[var(--color-ink-muted)] tabular-nums sm:inline">
                  {act.time}
                </span>
              </button>
            ))}
          </div>
        </div>

        <aside className="anim-stagger-3 rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] p-6 lg:mt-14 lg:p-7">
          <div className="flex items-baseline justify-between gap-3 border-b border-[var(--color-rule)] pb-3.5">
            <h3 className="font-display text-[19px] font-medium text-[var(--color-ink)]">
              10 Dakikalık Zaman Dağılımı
            </h3>
            <span className="font-mono text-[12px] text-[var(--color-forest)] tabular-nums">
              10:00
            </span>
          </div>

          <div
            className="mt-5 flex h-2.5 w-full overflow-hidden rounded-[2px] bg-[var(--color-linen)]"
            aria-hidden="true"
          >
            {timingBars.map((bar) => (
              <div
                key={bar.label}
                className={bar.tone}
                style={{ width: `${bar.pct}%` }}
              />
            ))}
          </div>

          <ul className="mt-5 space-y-3.5">
            {timingBars.map((bar) => (
              <li
                key={bar.label}
                className="flex items-center justify-between gap-3 border-b border-[var(--color-rule)] pb-3 text-[13.5px] last:border-b-0 last:pb-0"
              >
                <span className="text-[var(--color-ink-soft)]">{bar.label}</span>
                <span className="shrink-0 font-mono text-[12px] font-medium text-[var(--color-ink)] tabular-nums">
                  {bar.duration}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-[var(--color-rule)] pt-4 text-[12.5px] leading-relaxed text-[var(--color-ink-muted)]">
            Ağırlık teşhis ve çözüm bölümlerindedir; alt çubuktaki sayaçla
            dakikaları canlı takip edebilirsiniz.
          </p>
        </aside>
      </div>
    </section>
  );
}

type LensFilter = 'tumu' | 'ekonomik' | 'algisal';

export function EconomyVsPerceptionSlide() {
  const [filter, setFilter] = useState<LensFilter>('tumu');

  const showEconomic = filter === 'tumu' || filter === 'ekonomik';
  const showPerception = filter === 'tumu' || filter === 'algisal';

  return (
    <section aria-label="Sorun ekonomik mi modern yaşam algısı mı" className="py-4 lg:py-5">
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--color-rule)] pb-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
            Bölüm 03 · Temel Soru · 1:15 dk
          </p>
          <h2 className="anim-stagger-1 headline-balance mt-2 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
            Sorun ekonomik mi, modern yaşam algısı mı?
          </h2>
          <p className="anim-stagger-2 mt-2.5 max-w-[62ch] text-[14.5px] leading-relaxed text-[var(--color-ink-soft)]">
            Ekonomik gelişmişlik arttıkça evlilik yaşının yükselmesi ve
            doğurganlığın düşmesi, tek başına gelir düzeyiyle açıklanamayan bir
            ikiliğe işaret ediyor.
          </p>
        </div>

        <div
          className="anim-stagger-2 inline-flex shrink-0 self-start rounded-[5px] border border-[var(--color-rule)] bg-[var(--color-linen)] p-1 lg:self-auto"
          role="tablist"
          aria-label="Etkenleri filtrele"
        >
          {(
            [
              { id: 'tumu', label: 'Birlikte Gör' },
              { id: 'ekonomik', label: 'Ekonomik' },
              { id: 'algisal', label: 'Algısal' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`rounded-[3px] px-3.5 py-1.5 text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-[var(--color-sheet)] text-[var(--color-ink)] shadow-sm'
                  : 'text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="anim-stagger-3 mt-6 grid gap-8 md:grid-cols-2 md:gap-0">
        <div
          className={`transition-opacity duration-200 md:pr-10 ${
            showEconomic ? 'opacity-100' : 'opacity-30'
          }`}
        >
          <div className="flex items-baseline justify-between border-b border-[var(--color-ink)] pb-2">
            <h3 className="font-display text-[22px] font-medium text-[var(--color-ink)]">
              Ekonomik Etkenler
            </h3>
            <span className="text-[12px] text-[var(--color-ink-muted)]">
              Somut koşullar
            </span>
          </div>
          <ul className="mt-1 divide-y divide-[var(--color-rule)]">
            {ECONOMIC_FACTORS.map((item, i) => (
              <li key={item.title} className="py-3.5">
                <p className="flex items-baseline gap-3 text-[15.5px] font-medium text-[var(--color-ink)]">
                  <span className="font-mono text-[12px] text-[var(--color-ink-muted)] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{item.title}</span>
                </p>
                <p className="mt-1 pl-7 text-[14px] leading-relaxed text-[var(--color-ink-soft)]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`transition-opacity duration-200 md:border-l md:border-[var(--color-rule)] md:pl-10 ${
            showPerception ? 'opacity-100' : 'opacity-30'
          }`}
        >
          <div className="flex items-baseline justify-between border-b border-[var(--color-forest)] pb-2">
            <h3 className="font-display text-[22px] font-medium text-[var(--color-forest)]">
              Modern Yaşam Algısı
            </h3>
            <span className="text-[12px] text-[var(--color-ink-muted)]">
              Sosyal ve kültürel
            </span>
          </div>
          <ul className="mt-1 divide-y divide-[var(--color-rule)]">
            {PERCEPTION_FACTORS.map((item, i) => (
              <li key={item.title} className="py-3.5">
                <p className="flex items-baseline gap-3 text-[15.5px] font-medium text-[var(--color-ink)]">
                  <span className="font-mono text-[12px] text-[var(--color-forest)] tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{item.title}</span>
                </p>
                <p className="mt-1 pl-7 text-[14px] leading-relaxed text-[var(--color-ink-soft)]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="anim-stagger-4 mt-5 border-t border-[var(--color-rule)] pt-4">
        <p className="max-w-3xl font-display text-[17px] italic text-[var(--color-ink)]">
          Kilit ayrım: Gerçek ihtiyaçlar çözülmelidir; ancak sahte refah
          beklentisi, aile kurmayı erişilemez göstermektedir.
        </p>
      </div>
    </section>
  );
}

export function SpeedAndConsumptionSlide() {
  const [activeId, setActiveId] = useState(MODERN_HABITS[0].id);
  const active = MODERN_HABITS.find((h) => h.id === activeId) ?? MODERN_HABITS[0];

  return (
    <section aria-label="Hız, haz ekonomisi ve konfor düşkünlüğü" className="py-5 lg:py-7">
      <div className="max-w-3xl">
        <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
          Bölüm 04 · Tüketim ve Alışkanlıklar · 1:10 dk
        </p>
        <h2 className="anim-stagger-1 headline-balance mt-2.5 font-display text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
          Hız, haz ekonomisi ve aile kurma motivasyonu
        </h2>
      </div>

      <div className="anim-stagger-2 mt-8 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
        <div className="border-t border-[var(--color-rule-strong)]" role="tablist" aria-label="Modern yaşam etkenleri">
          {MODERN_HABITS.map((habit) => {
            const isSelected = habit.id === activeId;
            return (
              <button
                key={habit.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(habit.id)}
                className={`flex w-full items-baseline justify-between gap-4 border-b border-[var(--color-rule)] py-4.5 text-left transition-colors ${
                  isSelected
                    ? 'bg-[var(--color-forest-soft)]/70 px-3 text-[var(--color-forest)]'
                    : 'px-1 text-[var(--color-ink)] hover:bg-[var(--color-linen)]/55 hover:px-3'
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-3.5">
                  <span className="font-mono text-[12.5px] opacity-75 tabular-nums">
                    {habit.num}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[21px] font-medium leading-snug">
                      {habit.title}
                    </p>
                    <p className="mt-1 text-[13.5px] text-[var(--color-ink-soft)]">
                      {habit.shortDesc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <article
          key={active.id}
          className="anim-fade flex flex-col justify-between rounded-[4px] border border-[var(--color-rule)] bg-[var(--color-sheet)] p-7 lg:p-9"
        >
          <div>
            <p className="font-mono text-[12px] text-[var(--color-brass)] tabular-nums">
              Kavram {active.num} / 04
            </p>
            <h3 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium leading-tight text-[var(--color-ink)]">
              {active.title}
            </h3>
            <p className="mt-5 text-[16px] leading-[1.78] text-[var(--color-ink-soft)]">
              {active.detail}
            </p>
          </div>

          <div className="mt-10 border-t border-[var(--color-rule)] pt-5">
            <p className="text-[12px] text-[var(--color-ink-muted)]">
              Günlük hayatta oluşan gerilim
            </p>
            <p className="mt-1.5 font-display text-lg italic text-[var(--color-forest)]">
              {active.tension}
            </p>
          </div>
        </article>
      </div>

      <div className="anim-stagger-3 mt-8 hidden items-center gap-6 md:flex" aria-hidden="true">
        <span className="shrink-0 text-[12.5px] font-medium text-[var(--color-brass)]">
          Anlık haz · Bireysel tüketim
        </span>
        <div className="relative h-px flex-1 bg-[var(--color-rule-strong)]">
          <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[var(--color-forest)]" />
        </div>
        <span className="shrink-0 text-[12.5px] font-medium text-[var(--color-forest)]">
          Sabır · Kalıcı aile bağı
        </span>
      </div>
    </section>
  );
}

export function RolesAndBalanceSlide() {
  return (
    <section aria-label="Değişen roller ve iş-aile dengesi" className="py-5 lg:py-7">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24">
          <p className="anim-stagger-1 text-[12.5px] font-medium text-[var(--color-forest)]">
            Bölüm 05 · Gündelik Hayat · 1:05 dk
          </p>
          <h2 className="anim-stagger-1 headline-balance mt-2.5 font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--color-ink)]">
            Değişen roller ile iş ve aile yaşamı arasındaki denge
          </h2>
          <p className="anim-stagger-2 mt-5 text-[15.5px] leading-[1.75] text-[var(--color-ink-soft)]">
            Modern çalışma koşulları kadın ve erkeğin günlük zamanını yeniden
            şekillendirdi. Sorun rollerin değişmesi değil; bu değişime karşılıklı
            anlayış ve adil iş bölümüyle eşlik edilememesidir.
          </p>
        </div>

        <div className="anim-stagger-2 border-t border-[var(--color-rule-strong)]">
          {ROLE_BALANCE_POINTS.map((point) => (
            <div
              key={point.index}
              className="grid grid-cols-[40px_1fr] gap-4 border-b border-[var(--color-rule)] py-6"
            >
              <span className="pt-1 font-mono text-[13px] text-[var(--color-brass)] tabular-nums">
                {point.index}
              </span>
              <div>
                <h3 className="font-display text-[22px] font-medium leading-snug text-[var(--color-ink)]">
                  {point.heading}
                </h3>
                <p className="mt-2 max-w-[54ch] text-[15.5px] leading-[1.72] text-[var(--color-ink-soft)]">
                  {point.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <blockquote className="anim-stagger-3 mx-auto mt-10 max-w-3xl border-t border-b border-[var(--color-rule-strong)] py-6 text-center">
        <p className="headline-balance font-display text-[clamp(1.25rem,2.2vw,1.65rem)] italic leading-relaxed text-[var(--color-ink)]">
          “Değişen yaşam koşullarında aile içi sorumluluklar nasıl adil ve
          karşılıklı anlayışla paylaşılabilir?”
        </p>
        <footer className="mt-2.5 text-[12.5px] text-[var(--color-ink-muted)]">
          5. Masa Çalıştay Yönergesi · 4. Tartışma Sorusu
        </footer>
      </blockquote>
    </section>
  );
}
