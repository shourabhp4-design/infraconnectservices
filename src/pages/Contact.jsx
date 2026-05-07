import { useMemo, useState } from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { FiClock, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import Button from '../components/ui/Button.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import SEO from '../components/ui/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { company } from '../data/siteData.js';

const socials = [
  { label: 'Facebook', href: 'https://facebook.com/', icon: FaFacebookF },
  { label: 'Instagram', href: 'https://instagram.com/', icon: FaInstagram },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: FaLinkedinIn },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    business: '',
    phone: '',
    service: 'Dumper Trip Accounting',
    message: '',
  });
  const [status, setStatus] = useState('');
  const whatsappHref = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(company.whatsappText)}`;

  const mailtoHref = useMemo(() => {
    const subject = `Infraconnect enquiry from ${form.name || 'business owner'}`;
    const body = [
      `Name: ${form.name}`,
      `Business: ${form.business}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      '',
      form.message,
    ].join('\n');
    return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [form]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      setStatus('Please enter your name, phone number, and a short message.');
      return;
    }
    setStatus('Your email app is opening with the enquiry details.');
    window.location.href = mailtoHref;
  };

  return (
    <>
      <SEO
        title="Contact - Infraconnect Accounting Help"
        description="Contact Infraconnect for WhatsApp, call, and email enquiries about accounting and billing support for transport, dumper, construction, sand, gravel, and infrastructure businesses."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-orange-radial py-20 sm:py-28">
        <div className="absolute inset-0 bg-hero-grid subtle-grid opacity-60" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us how your trips, diesel, billing, and payments are managed today"
            description="We will review your current record flow and recommend a clean accounting setup for your office, vehicles, parties, and reporting needs."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4">
            <GlassCard className="p-6">
              <FiPhone className="text-2xl text-saffron" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-black text-white">Call</h2>
              <p className="mt-2 leading-7 text-zinc-400">Speak directly about vehicle count, billing volume, and monthly accounting needs.</p>
              <a className="mt-4 inline-block font-black text-saffron" href={company.phoneHref}>
                {company.phone}
              </a>
            </GlassCard>

            <GlassCard className="p-6">
              <FaWhatsapp className="text-2xl text-[#25D366]" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-black text-white">WhatsApp</h2>
              <p className="mt-2 leading-7 text-zinc-400">Send trip samples, diesel slip photos, or current billing sheets for a quick review.</p>
              <Button href={whatsappHref} target="_blank" rel="noreferrer" className="mt-4" icon={false}>
                Message on WhatsApp
              </Button>
            </GlassCard>

            <GlassCard className="p-6">
              <FiMail className="text-2xl text-saffron" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-black text-white">Email</h2>
              <p className="mt-2 leading-7 text-zinc-400">Share monthly sheets, report requirements, or Vyapar support details.</p>
              <a className="mt-4 inline-block font-black text-saffron" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </GlassCard>
          </div>

          <GlassCard className="p-6 sm:p-8" hover={false}>
            <h2 className="text-2xl font-black text-white">Send an enquiry</h2>
            <p className="mt-3 leading-7 text-zinc-400">
              The form prepares a structured email with your requirements so we can respond with the right setup.
            </p>
            <form className="mt-7 grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-zinc-300">
                  Your name
                  <input
                    className="focus-ring rounded-lg border border-white/10 bg-black/[0.35] px-4 py-3 text-white placeholder:text-zinc-600"
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Business owner name"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold text-zinc-300">
                  Phone number
                  <input
                    className="focus-ring rounded-lg border border-white/10 bg-black/[0.35] px-4 py-3 text-white placeholder:text-zinc-600"
                    name="phone"
                    value={form.phone}
                    onChange={updateField}
                    placeholder="+91 mobile number"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-bold text-zinc-300">
                Business type
                <input
                  className="focus-ring rounded-lg border border-white/10 bg-black/[0.35] px-4 py-3 text-white placeholder:text-zinc-600"
                  name="business"
                  value={form.business}
                  onChange={updateField}
                  placeholder="Dumper fleet, construction contractor, sand supplier"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-zinc-300">
                Service needed
                <select
                  className="focus-ring rounded-lg border border-white/10 bg-black/[0.35] px-4 py-3 text-white"
                  name="service"
                  value={form.service}
                  onChange={updateField}
                >
                  <option>Dumper Trip Accounting</option>
                  <option>Diesel Expense Tracking</option>
                  <option>Billing Management</option>
                  <option>Profit/Loss Reports</option>
                  <option>Vyapar Software Management</option>
                  <option>Complete Transport Business Accounting</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold text-zinc-300">
                Message
                <textarea
                  className="focus-ring min-h-36 rounded-lg border border-white/10 bg-black/[0.35] px-4 py-3 text-white placeholder:text-zinc-600"
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell us vehicle count, billing frequency, software used, and where records are currently stored."
                />
              </label>
              {status && <p className="rounded-lg border border-saffron/20 bg-saffron/10 px-4 py-3 text-sm font-semibold text-saffron">{status}</p>}
              <button
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-saffron to-ember px-5 py-3 font-black text-carbon shadow-soft-orange transition hover:-translate-y-0.5"
                type="submit"
              >
                <FiSend aria-hidden="true" />
                Send Email Enquiry
              </button>
            </form>
          </GlassCard>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1fr]">
          <GlassCard className="p-6 sm:p-8">
            <FiMapPin className="text-2xl text-saffron" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-black text-white">Location and service area</h2>
            <p className="mt-3 leading-8 text-zinc-400">
              {company.address}. Work is handled remotely through WhatsApp, email, shared folders, Excel,
              PDF reports, and Vyapar software where required.
            </p>
          </GlassCard>
          <GlassCard className="p-6 sm:p-8">
            <FiClock className="text-2xl text-saffron" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-black text-white">Business hours</h2>
            <p className="mt-3 leading-8 text-zinc-400">
              {company.hours}. Urgent billing and payment follow-up work can be scheduled for monthly closings.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.07] text-zinc-300 transition hover:border-saffron/50 hover:text-saffron"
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
          </GlassCard>
        </div>
      </section>
    </>
  );
}
