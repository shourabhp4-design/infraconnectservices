import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { FiMenu, FiPhone, FiX } from 'react-icons/fi';
import Logo from '../ui/Logo.jsx';
import { company, navLinks } from '../../data/siteData.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const whatsappHref = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(company.whatsappText)}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-saffron/10 text-saffron' : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition duration-300 ${
        scrolled ? 'border-white/10 bg-carbon/[0.82] shadow-2xl backdrop-blur-xl' : 'border-transparent bg-carbon/[0.45] backdrop-blur-md'
      }`}
    >
      <nav className="container-page flex h-20 items-center justify-between">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.07] text-white transition hover:border-saffron/50 hover:text-saffron"
            href={company.phoneHref}
            aria-label="Call Infraconnect"
          >
            <FiPhone aria-hidden="true" />
          </a>
          <a
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-black text-carbon transition hover:-translate-y-0.5"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        <button
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.07] text-white lg:hidden"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-x-0 top-20 z-50 border-b border-white/10 bg-carbon/[0.96] px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-bold text-white"
                href={company.phoneHref}
              >
                <FiPhone aria-hidden="true" />
                Call
              </a>
              <a
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-black text-carbon"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
