import { FaWhatsapp } from 'react-icons/fa';
import { company } from '../../data/siteData.js';

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(company.whatsappText)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="focus-ring fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-lg bg-[#25D366] text-2xl text-carbon shadow-2xl transition hover:-translate-y-1 sm:bottom-7 sm:right-7"
      aria-label="Chat with Infraconnect on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
