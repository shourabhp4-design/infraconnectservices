import { FaCheckCircle } from 'react-icons/fa';
import Button from '../components/ui/Button.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import SEO from '../components/ui/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ServiceIcon from '../components/ui/ServiceIcon.jsx';
import { services, processSteps } from '../data/siteData.js';

export default function Services() {
  return (
    <>
      <SEO
        title="Services - Infraconnect Accounting and Billing Support"
        description="Dumper trip accounting, diesel expense tracking, billing management, profit reports, credit debit ledgers, Vyapar management, and transport business accounting."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-orange-radial py-20 sm:py-28">
        <div className="absolute inset-0 bg-hero-grid subtle-grid opacity-60" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="Services"
            title="Complete accounting operations for transport, dumper, and infrastructure businesses"
            description="Choose focused support or a complete monthly accounting system covering trips, diesel, bills, payments, ledgers, Vyapar, and owner reports."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-5 lg:grid-cols-2">
          {services.map((service, index) => (
            <GlassCard key={service.title} className="p-6 sm:p-7" delay={index * 0.04}>
              <div className="flex flex-col gap-5 sm:flex-row">
                <ServiceIcon name={service.icon} className="h-14 w-14 text-xl" />
                <div>
                  <h2 className="text-2xl font-black text-white">{service.title}</h2>
                  <p className="mt-3 leading-8 text-zinc-400">{service.details}</p>
                  <div className="mt-5 grid gap-3">
                    {service.points.map((point) => (
                      <div key={point} className="flex gap-3 text-sm font-semibold text-zinc-300">
                        <FaCheckCircle className="mt-0.5 shrink-0 text-saffron" aria-hidden="true" />
                        {point}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Included Workflow"
            title="From raw slips to owner-ready reporting"
            description="The service is built to reduce missing entries, delayed bills, and unclear outstanding amounts."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step, index) => (
              <GlassCard key={step.step} className="p-6" delay={index * 0.07}>
                <span className="text-3xl font-black text-gradient">{step.step}</span>
                <h3 className="mt-4 text-xl font-black text-white">{step.title}</h3>
                <p className="mt-3 leading-7 text-zinc-400">{step.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <div className="glass-panel rounded-lg p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="text-3xl font-black text-white sm:text-4xl">Need a custom accounting flow?</h2>
                <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
                  We can build service formats for crusher dispatch, site-wise billing, broker commission,
                  subcontractor ledgers, and vehicle-wise cost tracking.
                </p>
              </div>
              <Button to="/contact">Discuss Your Setup</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
