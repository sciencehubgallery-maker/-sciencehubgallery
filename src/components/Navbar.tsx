import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import NavigationMenuWithActiveItem, {
  DEFAULT_NAV_ITEMS,
} from '@/components/ui/navigation-menu-05';

export const Navbar: React.FC = () => {
  const { content } = useAcademy();
  const contactInfo = content?.contactInfo;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gray-300 bg-gray-200/95 shadow-md shadow-navy-950/10 backdrop-blur-md'
          : 'border-b border-gray-300/90 bg-gray-200/95 backdrop-blur-sm'
      }`}
    >
      <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6">
        <BrandLogo variant="dark" size="sm" onNavigate={() => setMobileOpen(false)} />

        {/* Desktop shadcn NavigationMenuWithActiveItem */}
        <div className="hidden lg:flex">
          <NavigationMenuWithActiveItem items={DEFAULT_NAV_ITEMS} />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {contactInfo && (
            <>
              <a
                href={`tel:${contactInfo.phoneTel}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-blue-700 transition hover:border-blue-500 hover:text-blue-600"
                aria-label={`Call ${contactInfo.phoneDisplay}`}
              >
                <Phone className="h-3.5 w-3.5 text-gold-500" />
                <span>{contactInfo.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(contactInfo.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-navy-800"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white p-2 text-blue-700 transition hover:border-blue-500 hover:text-blue-600 lg:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet menu drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-300 bg-gray-200/98 px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {DEFAULT_NAV_ITEMS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition ${
                    isActive
                      ? 'bg-white font-bold text-blue-600 shadow-2xs'
                      : 'font-semibold text-blue-700 hover:bg-white/80 hover:text-blue-500'
                  }`
                }
              >
                <link.icon className="h-4 w-4 shrink-0" />
                <span>{link.title}</span>
              </NavLink>
            ))}
          </nav>
          {contactInfo && (
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4">
              <a
                href={`tel:${contactInfo.phoneTel}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-xs font-semibold text-blue-700"
              >
                <Phone className="h-3.5 w-3.5 text-gold-500" />
                <span>{contactInfo.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(contactInfo.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-navy-950 px-3 py-2.5 text-xs font-bold text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
