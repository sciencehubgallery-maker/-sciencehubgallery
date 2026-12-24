import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  FlaskConical,
  Users,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { HeroFormulaBackdrop } from './ScienceDecorations';
import heroLabImg from '../assets/hero-lab.jpg';
import practicalsLabImg from '../assets/practicals-lab.jpg';
import studentsLabImg from '../images/students-exploring-science-stockcake.jpg';
import { useAcademy } from '../context/AcademyContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const HERO_SLIDES = [
  {
    id: 'students-lab',
    image: studentsLabImg,
    alt: 'Students exploring science experiments in a laboratory',
    objectClass: 'object-center',
  },
  {
    id: 'practicals-lab',
    image: practicalsLabImg,
    alt: 'AS Level chemistry and physics practical laboratory setup',
    objectClass: 'object-center',
  },
  {
    id: 'optics-lab',
    image: heroLabImg,
    alt: 'Optical prism, laser bench, and laboratory glassware',
    objectClass: 'object-[70%_60%]',
  },
];

export const Hero: React.FC = () => {
  const { content } = useAcademy();
  const heroPrograms = content?.heroPrograms ?? [];
  const whatsappNumber = content?.contactInfo.whatsappNumber;
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#e4f3fe] via-[#eef7ff] to-white pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Soft ambient sky/cyan glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl"
      />

      <HeroFormulaBackdrop />

      <div className="relative z-10 w-full px-4 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Programs & WhatsApp CTA */}
          <div className="md:col-span-6 lg:col-span-6">
            <h1 className="font-display text-4xl font-bold tracking-tight text-blue-700 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              PHYSICS, CHEMISTRY
              <span className="mt-1 block text-blue-500">
                &amp; MATHS TUTORING.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base font-semibold text-navy-900 sm:text-lg">
              Expert Tutoring for Grades 8–12 &amp; Advanced Levels — online or in person.
            </p>

            {/* Highlighted Programs */}
            <div
              className="mt-4 flex flex-wrap gap-2"
              aria-label="Highlighted academic programs"
            >
              {heroPrograms.map((program) => (
                <span
                  key={program}
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy-950/10 bg-white px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-navy-950 shadow-2xs"
                >
                  <CheckCircle2 className="h-3 w-3 text-cyan-600" />
                  {program}
                </span>
              ))}
            </div>

            {/* Primary CTA */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  'Hello Science Gallery Hub! I would like to book a free consultation for Physics, Chemistry & Maths tutoring.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-cyan-500/45 bg-white px-7 py-4 text-base font-bold text-navy-950 shadow-md transition hover:border-cyan-500 hover:bg-cyan-50 sm:min-w-[210px]"
              >
                <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  'Book a free trial (1 hour).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-base font-bold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110"
              >
                <span>Book a free trial (1 hour).</span>
              </a>
            </div>
          </div>

          {/* Right Column: Auto-Advancing Science Lab Slides */}
          <div className="md:col-span-6 lg:col-span-6">
            <div
              className="group relative overflow-hidden rounded-3xl border-4 border-white bg-navy-950 shadow-2xl shadow-navy-950/15"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
              aria-roledescription="carousel"
              aria-label="Science Gallery Hub laboratory highlights"
            >
              <div className="relative h-[300px] w-full overflow-hidden sm:h-[360px] lg:h-[400px]">
                <div
                  className="flex h-full transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                >
                  {HERO_SLIDES.map((slide) => (
                    <div
                      key={slide.id}
                      className="relative h-full w-full shrink-0"
                    >
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        className={`h-full w-full object-cover ${slide.objectClass}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Slide Indicator Dots */}
              <div className="absolute inset-x-0 bottom-3.5 z-20 flex items-center justify-center gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        isCurrent
                          ? 'w-7 bg-cyan-400'
                          : 'w-2 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Elevated White Stats Bar (exact match to reference layout) */}
        <div className="mt-10 rounded-2xl border border-slate-200/80 bg-white px-4 py-6 shadow-lg shadow-navy-950/6 sm:mt-12 sm:px-8">
          <div className="grid divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex flex-col items-center justify-center py-3 text-center sm:py-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950/10 text-navy-950">
                <Award className="h-5 w-5" />
              </div>
              <p className="mt-2.5 font-display text-xl font-bold text-navy-950">
                8+ Years
              </p>
              <p className="text-xs font-medium text-slate-500">
                B.Eng &amp; PGCE Teaching Experience
              </p>
            </div>

            <div className="flex flex-col items-center justify-center py-3 text-center sm:py-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-700">
                <Users className="h-5 w-5" />
              </div>
              <p className="mt-2.5 font-display text-xl font-bold text-navy-950">
                4–6 Students
              </p>
              <p className="text-xs font-medium text-slate-500">
                Small Group &amp; 1-on-1 Coaching
              </p>
            </div>

            <div className="flex flex-col items-center justify-center py-3 text-center sm:py-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400/20 text-gold-600">
                <FlaskConical className="h-5 w-5" />
              </div>
              <p className="mt-2.5 font-display text-xl font-bold text-navy-950">
                HD Live Lab
              </p>
              <p className="text-xs font-medium text-slate-500">
                On-Site &amp; Remote AS Practicals
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
