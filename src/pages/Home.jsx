import { motion } from 'framer-motion';
import { FaCheckCircle, FaStar, FaWhatsapp } from 'react-icons/fa';
import { FiClipboard, FiShield, FiTrendingUp } from 'react-icons/fi';
import AnimatedCounter from '../components/ui/AnimatedCounter.jsx';
import Button from '../components/ui/Button.jsx';
import DashboardPreview from '../components/ui/DashboardPreview.jsx';
import FAQ from '../components/ui/FAQ.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import ReportMockup from '../components/ui/ReportMockup.jsx';
import SEO from '../components/ui/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ServiceIcon from '../components/ui/ServiceIcon.jsx';
import {
  company,
  demoGallery,
  faqs,
  metrics,
  pricingPlans,
  processSteps,
  services,
  testimonials,
  whyChoose,
} from '../data/siteData.js';

const iconMap = [FiClipboard, FiTrendingUp, FiShield, FaCheckCircle];

export default function Home() {
  const whatsappHref = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(company.whatsappText)}`;

  return (
    <>
      <SEO
        title="Infraconnect - Accounting and Billing for Transport Businesses"
        description="Professional trip accounting, diesel tracking, billing management, Vyapar support, and profit reports for dumper, transport, construction, sand, gravel, and infrastructure businesses."
      />

      <section className="relative overflow-hidden bg-orange-radial">
        <div className="absolute inset-0 bg-hero-grid subtle-grid opacity-70" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-carbon to-transparent" />
        <div className="container-page relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
          <div>
            <motion.div
              className="mb-5 inline-flex items-center gap-2 rounded-lg border border-saffron/25 bg-saffron/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-saffron"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              Accounting for ground businesses
            </motion.div>
            <motion.h1
              className="max-w-5xl text-balance text-4xl font-black leading-[1.04] text-white sm:text-5xl lg:text-7xl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Trip, diesel, billing and profit records for{' '}
              <span className="text-gradient">infrastructure businesses.</span>
            </motion.h1>
            <motion.p
              className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              Infraconnect helps dumper owners, transporters, construction contractors, sand and gravel
              suppliers, and project offices maintain accurate accounts without losing control of daily operations.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <Button to="/contact">Get Accounting Help</Button>
              <Button href={whatsappHref} variant="secondary" target="_blank" rel="noreferrer">
                WhatsApp Enquiry
              </Button>
            </motion.div>
            <motion.div
              className="mt-9 grid gap-3 sm:grid-cols-3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
            >
              {['Daily entry discipline', 'Owner-ready dashboards', 'Vyapar software support'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
                  <FaCheckCircle className="text-saffron" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          <DashboardPreview />
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="container-page grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <GlassCard key={metric.label} className="p-5" delay={index * 0.05}>
              <p className="text-3xl font-black text-white">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-zinc-400">{metric.label}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services"
            title="Accounting support that matches transport and site operations"
            description="Every service is designed around trip slips, challans, diesel records, party bills, driver advances, and owner reporting."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service, index) => (
              <GlassCard key={service.title} className="p-6" delay={index * 0.04}>
                <ServiceIcon name={service.icon} />
                <h3 className="mt-5 text-xl font-black text-white">{service.title}</h3>
                <p className="mt-3 leading-7 text-zinc-400">{service.short}</p>
                <Button to="/services" variant="ghost" className="mt-4 px-0" icon>
                  View service
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            align="left"
            eyebrow="Why Choose Us"
            title="Your numbers become easier to trust, faster to review, and simpler to collect."
            description="The goal is not just data entry. The goal is billing clarity, cash-flow control, and owner-level visibility."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {whyChoose.map((item, index) => {
              const Icon = iconMap[index] || FiClipboard;
              return (
                <GlassCard key={item.title} className="p-6" delay={index * 0.06}>
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-saffron/10 text-saffron">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-black text-white">{item.title}</h3>
                  <p className="mt-3 leading-7 text-zinc-400">{item.body}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Work Process"
            title="A practical accounting flow for busy site and fleet teams"
            description="Send the records as they come. We organize, reconcile, flag issues, and share the reports your business needs."
          />
          <div className="relative mt-14 grid gap-5 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-saffron/30 to-transparent lg:block" />
            {processSteps.map((item, index) => (
              <GlassCard key={item.step} className="relative p-6" delay={index * 0.08}>
                <span className="grid h-14 w-14 place-items-center rounded-lg border border-saffron/25 bg-carbon text-xl font-black text-saffron">
                  {item.step}
                </span>
                <h3 className="mt-5 text-xl font-black text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-zinc-400">{item.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Demo Reports"
            title="Accounting previews built from real business workflows"
            description="The final files can be delivered as Excel sheets, PDF summaries, Vyapar exports, or owner dashboards."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {demoGallery.map((demo) => (
              <ReportMockup key={demo.title} demo={demo} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Testimonials"
            title="Built for owners who need clean answers, not accounting confusion"
            description="Transport and construction teams use Infraconnect to reduce missing entries, billing disputes, and delayed payment follow-ups."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <GlassCard key={testimonial.name} className="p-6" delay={index * 0.08}>
                <div className="flex gap-1 text-saffron" aria-label="Five star review">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <FaStar key={starIndex} aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-5 leading-8 text-zinc-300">"{testimonial.quote}"</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-black text-white">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-zinc-500">{testimonial.role}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pricing"
            title="Plans for small offices, growing fleets, and high-volume project work"
            description="Start with daily discipline, then scale into full reporting and reconciliation as your business grows."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <GlassCard
                key={plan.name}
                className={`relative p-6 ${plan.highlight ? 'border-saffron/50 shadow-glow' : ''}`}
                delay={index * 0.08}
              >
                {plan.highlight && (
                  <span className="absolute right-4 top-4 rounded-md bg-saffron px-3 py-1 text-xs font-black text-carbon">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-black text-white">{plan.name}</h3>
                <p className="mt-3 min-h-16 leading-7 text-zinc-400">{plan.description}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-black text-gradient">{plan.price}</span>
                  <span className="pb-1 text-sm font-semibold text-zinc-500">{plan.period}</span>
                </div>
                <ul className="mt-6 grid gap-3">
                  {plan.features.slice(0, 5).map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-6 text-zinc-300">
                      <FaCheckCircle className="mt-1 shrink-0 text-saffron" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button to="/pricing" variant={plan.highlight ? 'primary' : 'secondary'} className="mt-7 w-full">
                  {plan.cta}
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions transport and construction owners ask before starting"
            description="A clear setup keeps daily reporting simple for your office team and useful for ownership."
          />
          <div className="mt-12">
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-page">
          <div className="glass-panel relative overflow-hidden rounded-lg p-8 sm:p-10 lg:p-12">
            <div className="absolute right-0 top-0 h-48 w-48 bg-saffron/20 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.24em] text-saffron">Start with this week</p>
                <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight text-white sm:text-4xl">
                  Send your trip, diesel, and billing records. Get a cleaner accounting system.
                </h2>
                <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
                  We will review your current workflow and recommend the right reporting setup for your business size.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button to="/contact">Book Consultation</Button>
                <Button href={whatsappHref} variant="secondary" target="_blank" rel="noreferrer" icon={false}>
                  <FaWhatsapp aria-hidden="true" />
                  <span>WhatsApp Now</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
