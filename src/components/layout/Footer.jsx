import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Logo from '../ui/Logo.jsx';
import { company, navLinks, services } from '../../data/siteData.js';

const socialIcons = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
};

export default function Footer() {
  const whatsappHref = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(company.whatsappText)}`;

  return (
    <footer className="border-t border-white/10 bg-[#070707]">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm leading-7 text-zinc-400">
              Professional accounting, billing, trip reporting, and expense control for transport,
              dumper, construction, sand, gravel, and infrastructure businesses.
            </p>
            <div className="mt-6 flex gap-3">
              {company.socials.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.07] text-zinc-300 transition hover:border-saffron/50 hover:text-saffron"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Pages</h3>
            <div className="mt-5 grid gap-3">
              {navLinks.map((link) => (
                <Link key={link.path} className="text-sm text-zinc-400 transition hover:text-saffron" to={link.path}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Core Work</h3>
            <div className="mt-5 grid gap-3">
              {services.slice(0, 6).map((service) => (
                <Link key={service.title} className="text-sm text-zinc-400 transition hover:text-saffron" to="/services">
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Contact</h3>
            <div className="mt-5 grid gap-4 text-sm text-zinc-400">
              <a className="flex items-start gap-3 transition hover:text-saffron" href={company.phoneHref}>
                <FiPhone className="mt-1 text-saffron" aria-hidden="true" />
                {company.phone}
              </a>
              <a className="flex items-start gap-3 transition hover:text-saffron" href={`mailto:${company.email}`}>
                <FiMail className="mt-1 text-saffron" aria-hidden="true" />
                {company.email}
              </a>
              <p className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-saffron" aria-hidden="true" />
                {company.address}
              </p>
              <a
                className="focus-ring mt-2 inline-flex w-max items-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 font-black text-carbon transition hover:-translate-y-0.5"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Infraconnect. All rights reserved.</p>
          <p>Built for disciplined billing, transparent ledgers, and confident owner decisions.</p>
        </div>
      </div>
    </footer>
  );
}
