import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, FlaskConical } from 'lucide-react';
import { SUBJECTS, type SubjectInfo } from '../data/academyData';
import { useInView } from '../hooks/useInView';

const SUBJECT_ICON_MAP: Record<SubjectInfo['id'], React.ReactNode> = {
  mathematics: <Calculator className="h-6 w-6" />,
  science: <FlaskConical className="h-6 w-6" />,
};

export const Subjects: React.FC = () => {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="subjects"
      className="relative min-h-[75vh] bg-slate-50 pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div
        ref={ref}
        className={`w-full px-4 transition-all duration-700 sm:px-6 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-blue-700 sm:text-4xl">
            Subjects &amp; Examination Codes
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Targeted instruction in Mathematics and Science aligned to Cambridge International
            syllabuses and CAPS standards across Grades 8–12, IGCSE, O Level, AS Level, and A Level.
          </p>
        </div>

        {/* 2 Clean Subject Cards linking to dedicated Subject Detail pages */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {SUBJECTS.map((subject) => (
            <article
              key={subject.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl hover:shadow-navy-900/8 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-600 text-white shadow-md shadow-cyan-600/25 transition-transform duration-300 group-hover:scale-105">
                    {SUBJECT_ICON_MAP[subject.id]}
                  </div>
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-600">
                    {subject.formulaLabel}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-blue-700">
                  {subject.name}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                  {subject.description}
                </p>

                {/* Exam Code Badges */}
                <div className="mt-6 space-y-2 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Syllabus Codes
                  </p>
                  <ul className="space-y-1.5">
                    {subject.examCodes.map((ec) => (
                      <li
                        key={`${subject.id}-${ec.code}`}
                        className="flex items-center justify-between gap-2 rounded-lg bg-navy-900/[0.04] px-3 py-1.5 text-xs"
                      >
                        <span className="font-mono font-bold text-navy-950">
                          {ec.code}
                        </span>
                        <span className="text-right font-semibold text-slate-600">
                          {ec.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  to={`/subjects/${subject.id}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-cyan-600 transition hover:text-blue-700 focus:outline-none focus-visible:underline"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
