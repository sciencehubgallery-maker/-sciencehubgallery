import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { useInView } from '../hooks/useInView';

interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  initials: string;
  role: string;
  highlight: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Science Gallery Hub transformed my son’s confidence in Cambridge AS Level Physics and Chemistry. The HD live practical demonstrations made Paper 3 effortless even from home, and his term marks jumped from 58% to 84%.',
    name: 'Thandiwe Moyo',
    initials: 'TM',
    role: 'Parent • Cambridge AS Level',
    highlight: '58% → 84% in AS Level',
  },
  {
    id: 't2',
    quote:
      'Having an engineer explain complex mechanics, stoichiometry, and calculus step by step on the digital whiteboard changed everything for me. Past paper walkthroughs gave me the exact exam technique I needed for IGCSE.',
    name: 'Kieran Naidoo',
    initials: 'KN',
    role: 'IGCSE Student • Mathematics (0580) & Science',
    highlight: 'A* in IGCSE Maths & Science',
  },
  {
    id: 't3',
    quote:
      'Our daughter joined the small group classes for Grade 11 and Matric CAPS Mathematics & Physical Science. With only 5 learners in the group, she asked questions freely and stayed motivated every week.',
    name: 'Nomsa Dlamini',
    initials: 'ND',
    role: 'Parent • Grade 12 CAPS',
    highlight: 'Small Group Success',
  },
  {
    id: 't4',
    quote:
      'I struggled with organic chemistry mechanisms and electricity circuits before joining Science Gallery Hub. We solved full past papers across all variants until every question felt familiar on exam day.',
    name: 'Zainab Patel',
    initials: 'ZP',
    role: 'A Level Candidate • Science (9701 / 9702)',
    highlight: 'University Engineering Offer',
  },
  {
    id: 't5',
    quote:
      'Booking in-person revision sessions in Cape Town ahead of finals alongside weekly online lessons gave my twins structured accountability. Mufaro made scheduling and communication effortless from day one.',
    name: 'Graham Hendricks',
    initials: 'GH',
    role: 'Parent • Grade 10 & O Level',
    highlight: 'Cape Town & Online Hybrid',
  },
  {
    id: 't6',
    quote:
      'Combined Science (0653) used to overwhelm me because there were three disciplines to juggle. The visual summaries and formula drills helped me raise my mock grade by two full symbols in one term.',
    name: 'Amahle Khumalo',
    initials: 'AK',
    role: 'IGCSE Student • Combined Science (0653)',
    highlight: '+2 Grade Jump in One Term',
  },
];

export const Testimonials: React.FC = () => {
  const { ref, isVisible } = useInView();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  // Duplicate items so the single-line horizontal track loops seamlessly
  const marqueeItems = useMemo(
    () => [
      ...TESTIMONIALS.map((item) => ({ ...item, loopKey: `a-${item.id}` })),
      ...TESTIMONIALS.map((item) => ({ ...item, loopKey: `b-${item.id}` })),
    ],
    []
  );

  useEffect(() => {
    if (isPausedByHover) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 48;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = trackRef.current;
      if (el) {
        carry += speedPxPerSec * dt;
        const step = Math.floor(carry);
        if (step >= 1) {
          carry -= step;
          el.scrollLeft += step;
          const halfWidth = el.scrollWidth / 2;
          if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPausedByHover]);

  return (
    <section
      id="testimonials"
      className="overflow-hidden border-t border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div
        ref={ref}
        className={`w-full px-4 transition-all duration-700 sm:px-6 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-blue-700 sm:text-4xl">
            What Parents And Students Say
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Real stories from families who turned frustration into confidence.
          </p>
        </div>

        {/* Single-Line Auto-Scrolling Horizontal Track */}
        <div
          className="relative mt-10"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onTouchStart={() => setIsPausedByHover(true)}
          onTouchEnd={() => setIsPausedByHover(false)}
        >
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-12 bg-gradient-to-r from-white to-transparent sm:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-white to-transparent sm:block"
          />

          <div
            ref={trackRef}
            className="no-scrollbar flex flex-nowrap gap-6 overflow-x-auto py-2"
            aria-label="Parent and student testimonials track"
          >
            {marqueeItems.map((item) => (
              <article
                key={item.loopKey}
                className="flex w-[310px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-lg sm:w-[372px] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-gold-400 text-gold-400"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-700">
                      {item.highlight}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-950/10 font-display text-xs font-bold text-navy-950">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm font-bold text-blue-700">
                      {item.name}
                    </h3>
                    <p className="truncate text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
