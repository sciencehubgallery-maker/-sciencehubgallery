import React from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';

const STEPS = [
  {
    number: 1,
    title: 'Choose a Subject',
    description:
      'Tell us where you need support — Physics, Chemistry, or Mathematics for Cambridge IGCSE, AS & A Levels, and CAPS.',
    to: '/subjects',
  },
  {
    number: 2,
    title: 'Book a Session',
    description:
      'Select 1-on-1 or small group lessons and arrange an interactive online or in-person session at 30 Bax Street, Ndabeni.',
    to: '/contact',
  },
  {
    number: 3,
    title: 'Start Learning',
    description:
      'Meet your tutor, work through past papers and practicals, and receive clear feedback after every session.',
    to: '/tuition',
  },
];

export const HowItWorks: React.FC = () => {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="how-it-works"
      className="border-t border-slate-200/70 bg-slate-50 py-16 sm:py-20"
    >
      <div
        ref={ref}
        className={`w-full px-4 transition-all duration-700 sm:px-6 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-blue-700 sm:text-4xl">
            Three Simple Steps To Better Marks
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
            Getting started takes less than two minutes — no sign-up fees, no long contracts.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <Link
              key={step.number}
              to={step.to}
              className="group flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white px-6 py-8 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 font-display text-base font-bold text-white shadow-md shadow-navy-950/20 ring-4 ring-cyan-500/15 transition-transform duration-200 group-hover:scale-105 group-hover:bg-cyan-600">
                {step.number}
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-blue-700">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
