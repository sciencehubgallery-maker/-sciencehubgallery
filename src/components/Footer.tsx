import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const { content, subjects } = useAcademy();
  const contactInfo = content?.contactInfo;
  const tuitionPlans = content?.tuitionPlans ?? [];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-cyan-400/15 bg-navy-950 text-slate-300">
      <div className="w-full px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Physics, Chemistry, and Mathematics tutoring for Cambridge IGCSE, AS &amp; A
              Levels, and the CAPS curriculum — online worldwide and in-person at 30 Bax
              Street, Ndabeni.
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
              {subjects.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/subjects/${s.slug}`}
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
            <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs text-slate-400">
              {tuitionPlans.map((p) => (
                <div key={p.id}>
                  <Link to="/tuition" className="block transition hover:text-cyan-300">
                    <span className="font-semibold text-white">{p.title}:</span>
                    {p.price && (
                      <>
                        {' '}
                        {p.price} {p.unit}
                      </>
                    )}
                    {p.additionalPrices && p.additionalPrices.length > 0 && (
                      <span className="mt-0.5 block pl-2 text-slate-400">
                        {p.additionalPrices
                          .map((ap) => `${ap.price} ${ap.unit}`)
                          .join(' or ')}
                      </span>
                    )}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & WhatsApp */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-blue-300">
              Contact Details
            </h3>
            {contactInfo && (
              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <span className="block text-xs uppercase tracking-wider text-slate-400">
                    {contactInfo.adminRole}
                  </span>
                  <span className="font-semibold text-white">{contactInfo.adminName}</span>
                </p>
                <a
                  href={`tel:${contactInfo.phoneTel}`}
                  className="inline-flex items-center gap-2 font-mono font-semibold text-cyan-300 transition hover:text-cyan-200"
                >
                  <Phone className="h-4 w-4 text-gold-400" />
                  <span>{contactInfo.phoneDisplay}</span>
                </a>
                {contactInfo.address && (
                  <p className="flex items-start gap-2 text-xs text-slate-300">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{contactInfo.address}</span>
                  </p>
                )}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={buildWhatsAppUrl(contactInfo.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-navy-950 transition hover:bg-cyan-300"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Us</span>
                  </a>
                  {contactInfo.facebookUrl && (
                    <a
                      href={contactInfo.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit Science Gallery Hub on Facebook"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1877F2] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#166fe5]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {contactInfo?.brandName}. All rights reserved.
          </p>
          <p className="font-medium text-gold-300">{contactInfo?.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
