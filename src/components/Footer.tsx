import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { CONTACT_INFO, SUBJECTS, TUITION_PLANS } from '../data/academyData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-cyan-400/15 bg-navy-950 text-slate-300">
      <div className="w-full px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              International Science &amp; Mathematics tutoring for Grades 8–12, IGCSE, O Level,
              AS Level, A Level, and CAPS — online worldwide and in-person in Cape Town.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-blue-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/subjects" className="transition hover:text-cyan-300">
                  Subjects
                </Link>
              </li>
              <li>
                <Link to="/tuition" className="transition hover:text-cyan-300">
                  Tuition Options
                </Link>
              </li>
              <li>
                <Link to="/practicals" className="transition hover:text-cyan-300">
                  AS Practicals
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="transition hover:text-cyan-300">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-cyan-300">
                  Contact &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Subjects & Tuition Summary */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-blue-300">
              Subjects &amp; Tuition
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {SUBJECTS.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/subjects"
                    className="flex flex-col gap-0.5 text-slate-300 transition hover:text-cyan-300"
                  >
                    <span className="font-semibold text-white">{s.name}</span>
                    <span className="font-mono text-xs text-cyan-400">
                      {s.examCodes.map((e) => e.code).join(' • ')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 border-t border-white/10 pt-3 text-xs text-slate-400">
              {TUITION_PLANS.map((p) => (
                <p key={p.id}>
                  <Link to="/tuition" className="transition hover:text-cyan-300">
                    <span className="font-semibold text-white">{p.title}:</span>{' '}
                    {p.price} {p.unit}
                  </Link>
                </p>
              ))}
            </div>
          </div>

          {/* Contact & WhatsApp */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-blue-300">
              Contact Details
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <p>
                <span className="block text-xs uppercase tracking-wider text-slate-400">
                  {CONTACT_INFO.adminRole}
                </span>
                <span className="font-semibold text-white">{CONTACT_INFO.adminName}</span>
              </p>
              <a
                href={`tel:${CONTACT_INFO.phoneTel}`}
                className="inline-flex items-center gap-2 font-mono font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <div>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-navy-950 transition hover:bg-cyan-300"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {CONTACT_INFO.brandName}. All rights reserved.
          </p>
          <p className="font-medium text-gold-300">{CONTACT_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
