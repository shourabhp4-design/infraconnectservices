import { FaCheckCircle } from 'react-icons/fa';
import Button from '../components/ui/Button.jsx';
import FAQ from '../components/ui/FAQ.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import SEO from '../components/ui/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { comparisonRows, faqs, pricingPlans } from '../data/siteData.js';

export default function Pricing() {
  return (
    <>
      <SEO
        title="Pricing - Infraconnect Accounting Plans"
        description="Basic, Standard, and Premium accounting plans for transport, dumper, construction, sand, gravel, and infrastructure businesses."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-orange-radial py-20 sm:py-28">
        <div className="absolute inset-0 bg-hero-grid subtle-grid opacity-60" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple monthly plans for disciplined accounting and billing control"
            description="Choose a plan based on vehicle count, billing volume, reporting depth, and how closely you want daily operations monitored."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <GlassCard
              key={plan.name}
              className={`relative flex h-full flex-col p-6 sm:p-7 ${plan.highlight ? 'border-saffron/50 shadow-glow' : ''}`}
              delay={index * 0.07}
            >
              {plan.highlight && (
                <span className="absolute right-4 top-4 rounded-md bg-saffron px-3 py-1 text-xs font-black text-carbon">
                  Best Value
                </span>
              )}
              <h2 className="text-2xl font-black text-white">{plan.name}</h2>
              <p className="mt-3 min-h-20 leading-7 text-zinc-400">{plan.description}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-black text-gradient">{plan.price}</span>
                <span className="pb-1 text-sm font-semibold text-zinc-500">{plan.period}</span>
              </div>
              <ul className="mt-7 grid flex-1 gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-zinc-300">
                    <FaCheckCircle className="mt-1 shrink-0 text-saffron" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button to="/contact" variant={plan.highlight ? 'primary' : 'secondary'} className="mt-8 w-full">
                {plan.cta}
              </Button>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Compare"
            title="What each plan includes"
            description="Plan scope can be adjusted after reviewing your vehicle count, office process, billing cycle, and software setup."
          />
          <div className="mt-12 overflow-x-auto rounded-lg border border-white/10">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-white/[0.04] text-sm text-zinc-400">
                <tr>
                  <th className="px-5 py-4 font-black text-white">Feature</th>
                  <th className="px-5 py-4 font-black text-white">Basic</th>
                  <th className="px-5 py-4 font-black text-white">Standard</th>
                  <th className="px-5 py-4 font-black text-white">Premium</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row[0]} className="border-t border-white/10 text-sm text-zinc-300">
                    {row.map((cell, index) => (
                      <td key={`${row[0]}-${index}`} className={`px-5 py-4 ${index === 0 ? 'font-bold text-white' : ''}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Pricing FAQ"
            title="Clear answers before you start"
            description="The final quote can depend on volume, reporting frequency, and whether your office uses Vyapar or separate Excel sheets."
          />
          <div className="mt-12">
            <FAQ items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>
    </>
  );
}
