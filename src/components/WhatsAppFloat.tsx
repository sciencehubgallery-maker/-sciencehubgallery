import React from 'react';
import { useAcademy } from '../context/AcademyContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WhatsAppFloat: React.FC = () => {
  const { content } = useAcademy();
  const contactInfo = content?.contactInfo;

  if (!contactInfo) {
    return null;
  }

  return (
    <a
      href={buildWhatsAppUrl(
        contactInfo.whatsappNumber,
        'Hello Science Gallery Hub! I would like to enquire about tutoring.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      title={`Chat on WhatsApp • ${contactInfo.phoneDisplay}`}
      aria-label="Chat with Science Gallery Hub on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-navy-950/30 ring-4 ring-white/90 transition-transform duration-200 hover:scale-110 hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
};
