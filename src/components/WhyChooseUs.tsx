import React from 'react';
import {
  Award,
  BookOpen,
  FlaskConical,
  Globe,
  Target,
  UserCheck,
  Users,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { useInView } from '../hooks/useInView';
import type { WhyChooseItem } from '../data/academyData';

const ICON_MAP: Record<WhyChooseItem['iconName'], React.ReactNode> = {
  award: <Award className="h-5 w-5" />,
  'user-check': <UserCheck className="h-5 w-5" />,
  target: <Target className="h-5 w-5" />,
  'book-open': <BookOpen className="h-5 w-5" />,
  globe: <Globe className="h-5 w-5" />,
  flask: <FlaskConical className="h-5 w-5" />,
  users: <Users className="h-5 w-5" />,
};

export const WhyChooseUs: React.FC = () => {
  const { content } = useAcademy();
  const whyChooseItems = content?.whyChooseItems ?? [];
  const { ref, isVisible } = useInView();

  return (
    <section
      id="why-us"
      className="relative min-h-[75vh] overflow-hidden bg-navy-900 pt-28 pb-20 text-white sm:pt-32 sm:pb-24"
    >
      <div
        ref={ref}
        className={`relative w-full px-4 transition-all duration-700 sm:px-6 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-blue-300 sm:text-4xl">
            Why Choose Science Gallery Hub?
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Seven pillars that set our Physics, Chemistry &amp; Mathematics tutoring apart for students
            and parents seeking real exam confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseItems.map((item, idx) => (
            <div
              key={item.title}
              className={`group rounded-2xl border border-white/10 bg-navy-950/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 ${
                idx === whyChooseItems.length - 1
                  ? 'sm:col-span-2 lg:col-span-3 lg:mx-auto lg:max-w-lg'
                  : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-gold-400/15 text-cyan-300 ring-1 ring-cyan-400/25 transition group-hover:text-gold-300">
                  {ICON_MAP[item.iconName]}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold capitalize text-blue-300">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
