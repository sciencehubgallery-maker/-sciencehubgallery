import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { useInView } from '../hooks/useInView';

export const Testimonials: React.FC = () => {
  const { testimonials } = useAcademy();
  const { ref, isVisible } = useInView();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPausedByTouch, setIsPausedByTouch] = useState(false);

  // Duplicate items so the single-line horizontal track loops seamlessly
  const marqueeItems = useMemo(
    () => [
      ...testimonials.map((item) => ({ ...item, loopKey: `a-${item._id}` })),
      ...testimonials.map((item) => ({ ...item, loopKey: `b-${item._id}` })),
    ],
    [testimonials]
  );

  useEffect(() => {
    if (isPausedByTouch || testimonials.length === 0) return;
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
  }, [isPausedByTouch, testimonials.length]);

  if (testimonials.length === 0) {
    return null;
  }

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
          onTouchStart={() => setIsPausedByTouch(true)}
          onTouchEnd={() => setIsPausedByTouch(false)}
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
