import React from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  FlaskConical,
  MonitorPlay,
} from 'lucide-react';
import practicalsLabImg from '../assets/practicals-lab.jpg';
import { useAcademy } from '../context/AcademyContext';
import { useInView } from '../hooks/useInView';

interface PracticalsSectionProps {
  onBookPracticals: () => void;
}

export const PracticalsSection: React.FC<PracticalsSectionProps> = ({
  onBookPracticals,
}) => {
  const { content } = useAcademy();
  const practicalFeatures = content?.practicalFeatures ?? [];
  const { ref, isVisible } = useInView();

  return (
    <section
      id="practicals"
      className="relative min-h-[75vh] overflow-hidden bg-navy-950 pt-28 pb-20 text-white sm:pt-32 sm:pb-24"
    >
      <div
        ref={ref}
        className={`relative w-full px-4 transition-all duration-700 sm:px-6 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Video-style HD Lab Feed Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-navy-900 shadow-2xl shadow-cyan-950/50">
              {/* Broadcast Camera Header Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-navy-950/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse-soft" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
                    HD LAB STREAM • CAM 01
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                  <Camera className="h-3.5 w-3.5" />
                  <span>1080p60 MACRO</span>
                </div>
              </div>

              {/* Lab Image with HUD Frame */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={practicalsLabImg}
                  alt="AS Level chemistry titration and physics circuit practical setup filmed with HD broadcast camera"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />

                {/* Camera reticle corners */}
                <div className="pointer-events-none absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-cyan-400/70" />
                <div className="pointer-events-none absolute right-4 top-4 h-6 w-6 border-r-2 border-t-2 border-cyan-400/70" />
                <div className="pointer-events-none absolute bottom-16 left-4 h-6 w-6 border-b-2 border-l-2 border-cyan-400/70" />
                <div className="pointer-events-none absolute bottom-16 right-4 h-6 w-6 border-b-2 border-r-2 border-cyan-400/70" />

                {/* Bottom Overlay Info */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-navy-950/80 px-4 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <MonitorPlay className="h-4 w-4 text-gold-400" />
                    <span className="text-xs font-semibold text-white">
                      Cambridge AS Paper 3 • Physics (9702) &amp; Chemistry (9701)
                    </span>
                  </div>
                  <span className="rounded-md bg-cyan-400/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
                    On-Site &amp; Remote
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Copy & Features */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-blue-300 sm:text-4xl">
              Master Real Laboratory Practicals —{' '}
              <span className="text-cyan-300">On-Site or Remotely</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Paper 3 practical exams carry critical marks and require hands-on confidence.
              Whether you join us physically or stream from home, our dedicated HD camera
              bench ensures you see every meniscus, circuit reading, and experimental technique
              in crisp detail.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {practicalFeatures.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-navy-900/80 p-4 transition hover:border-cyan-400/35"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <div>
                      <h3 className="text-sm font-bold text-blue-300">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookPracticals}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold-500/20 transition hover:brightness-105 cursor-pointer"
              >
                <FlaskConical className="h-4 w-4" />
                <span>Book AS Practical Sessions</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
