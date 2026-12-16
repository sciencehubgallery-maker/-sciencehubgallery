import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import heroLabImg from '../assets/hero-lab.jpg';
import practicalsLabImg from '../assets/practicals-lab.jpg';
import studentsLabImg from '../images/students-exploring-science-stockcake.jpg';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { Testimonials } from '../components/Testimonials';

const EXPLORE_CARDS = [
  {
    title: 'Mathematics',
    subtitle: '0580 • Grades 8–12 & CAPS',
    to: '/subjects/mathematics',
    image: studentsLabImg,
    alt: 'Students mastering mathematics problems together',
  },
  {
    title: 'Science',
    subtitle: '0653 • 0625 • 0620 • 9702 • 9701',
    to: '/subjects/science',
    image: heroLabImg,
    alt: 'Modern science laboratory apparatus',
  },
  {
    title: 'AS Level Practicals',
    subtitle: 'On-Site & HD Remote Cameras',
    to: '/practicals',
    image: practicalsLabImg,
    alt: 'AS Level practical demonstration camera setup',
  },
  {
    title: 'Why Choose Us',
    subtitle: '8+ Years • B.Eng & PGCE • Cape Town',
    to: '/why-us',
    image: practicalsLabImg,
    alt: 'Science Gallery Hub laboratory coaching',
  },
  {
    title: 'Book & Contact Desk',
    subtitle: 'Mufaro Christabel • 069 219 4843',
    to: '/contact',
    image: heroLabImg,
    alt: 'Book consultation at Science Gallery Hub',
  },
];

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />

      {/* Reference-style Clean Photo Card Grid below the Hero */}
      <section className="bg-white py-14 sm:py-16">
        <div className="w-full px-4 sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-blue-700 sm:text-3xl">
              Master Every Level.{' '}
              <span className="text-blue-500">From Grade 8 to A Level.</span>
            </h2>
            <p className="mt-2 text-sm font-semibold text-slate-500">
              Subjects, Tuition &amp; Academy Pages
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-5">
            {EXPLORE_CARDS.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-lg sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-navy-950">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 bg-slate-50/70 px-4 py-3.5">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm font-bold text-blue-700">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 truncate font-mono text-[11px] font-medium text-slate-500">
                      {card.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-cyan-600" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />
      <Testimonials />
    </>
  );
};
