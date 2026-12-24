import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  FileText,
  FlaskConical,
  Microscope,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useAcademy } from '../context/AcademyContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const SUBJECT_ICON_MAP: Record<string, React.ReactNode> = {
  mathematics: <Calculator className="h-7 w-7" />,
  physics: <Atom className="h-7 w-7" />,
  chemistry: <FlaskConical className="h-7 w-7" />,
  'combined-science': <Microscope className="h-7 w-7" />,
  'general-science': <Microscope className="h-7 w-7" />,
};

export const SubjectDetailPage: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { subjects, content } = useAcademy();
  const subject = subjects.find((s) => s.slug === subjectId);

  if (!subject) {
    return <Navigate to="/subjects" replace />;
  }

  return (
    <section className="min-h-[75vh] bg-slate-50 pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="w-full px-4 sm:px-6">
        <Link
          to="/subjects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-500"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Subjects</span>
        </Link>

        {/* Main Subject Header Card */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy-950/5">
          <div className="bg-navy-950 px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/30">
                  {SUBJECT_ICON_MAP[subject.slug] || <BookOpen className="h-7 w-7" />}
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                    Syllabus &amp; Exam Overview
                  </p>
                  <h1 className="mt-1 font-display text-3xl font-bold text-blue-300 sm:text-4xl">
                    {subject.name}
                  </h1>
                  <p className="mt-1 text-sm text-slate-300 sm:text-base">
                    {subject.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {subject.price && (
                  <span className="rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-bold text-cyan-200">
                    {subject.price}
                  </span>
                )}
                <span className="rounded-lg border border-white/15 bg-navy-900 px-3 py-1.5 font-mono text-xs font-semibold text-gold-300">
                  {subject.formulaLabel}
                </span>
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {subject.description}
            </p>

            {/* Exam Code Pills */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {subject.examCodes.map((ec) => (
                <span
                  key={`${ec.code}-${ec.level}`}
                  className="rounded-lg border border-cyan-400/30 bg-navy-900 px-3.5 py-1.5 font-mono text-xs font-semibold text-gold-300"
                >
                  {ec.code} – {ec.level}
                </span>
              ))}
            </div>
          </div>

          {/* Body Content */}
          <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-12">
            {/* Core Topics Covered */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 lg:col-span-7">
              <h2 className="font-display text-xl font-bold text-blue-700">
                Core Topics Covered
              </h2>
              <ul className="mt-4 space-y-3">
                {subject.keyTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 text-sm text-slate-700 sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Examination Focus & Syllabus Codes */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-gold-400/30 bg-amber-50/60 p-6">
                <div className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <h2 className="font-display text-lg font-bold text-blue-700">
                      Examination Focus
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {subject.examFocus}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-blue-700">
                  Supported Syllabuses
                </h3>
                <ul className="mt-3 space-y-2">
                  {subject.examCodes.map((ec) => (
                    <li
                      key={`detail-${ec.code}`}
                      className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs"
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
          </div>

          {/* Action Footer */}
          <div
            className={`flex flex-col items-start gap-4 border-t border-slate-200 bg-slate-50/60 px-6 py-6 sm:flex-row sm:items-center sm:px-10 ${
              subject.price ? 'justify-between' : 'justify-end'
            }`}
          >
            {subject.price && (
              <p className="text-sm font-semibold text-slate-700">
                Fee:{' '}
                <span className="font-mono font-bold text-navy-950">
                  {subject.price}
                </span>
              </p>
            )}
            <a
              href={buildWhatsAppUrl(
                content?.contactInfo.whatsappNumber,
                `Hello Science Gallery Hub! I would like to enquire about ${subject.name} tutoring.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-white px-6 py-3 text-sm font-bold text-navy-950 shadow-xs transition hover:bg-cyan-50 sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp About {subject.name}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
