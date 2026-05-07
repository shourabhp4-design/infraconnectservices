import { FaCheckCircle } from 'react-icons/fa';
import AnimatedCounter from '../components/ui/AnimatedCounter.jsx';
import Button from '../components/ui/Button.jsx';
import GlassCard from '../components/ui/GlassCard.jsx';
import SEO from '../components/ui/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { industries, metrics, whyChoose } from '../data/siteData.js';

export default function About() {
  return (
    <>
      <SEO
        title="About - Infraconnect Accounting Systems"
        description="Infraconnect helps transport, dumper, construction, sand, gravel, and infrastructure businesses organize accounting, billing, diesel expenses, and profit reporting."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-orange-radial py-20 sm:py-28">
        <div className="absolute inset-0 bg-hero-grid subtle-grid opacity-60" />
        <div className="container-page relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <SectionHeading
            align="left"
            eyebrow="About Infraconnect"
            title="We bring accounting discipline to businesses where every day moves fast."
            description="Transport and infrastructure businesses do not fail because owners lack effort. They lose money when trips, slips, bills, advances, diesel, and pending payments are not visible in one clean system."
          />
          <GlassCard className="p-6 sm:p-8" hover={false}>
            <h2 className="text-2xl font-black text-white">Our operating belief</h2>
            <p className="mt-4 leading-8 text-zinc-400">
              Accounting should support the owner, not slow the office down. Infraconnect builds daily
              records, billing registers, ledgers, and dashboards that match how fleet and site teams
              actually communicate.
            </p>
            <div className="mt-6 grid gap-3">
              {['Clear entries', 'Quick follow-ups', 'Reliable owner reports'].map((item) => (
                <div key={item} className="flex gap-3 text-sm font-semibold text-zinc-300">
                  <FaCheckCircle className="mt-0.5 text-saffron" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <GlassCard key={metric.label} className="p-6" delay={index * 0.05}>
              <p className="text-3xl font-black text-gradient">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-zinc-400">{metric.label}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Values"
            title="The standards behind our reporting work"
            description="Good accounting support is a mix of speed, consistency, confidentiality, and practical business sense."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {whyChoose.map((value, index) => (
              <GlassCard key={value.title} className="p-6" delay={index * 0.06}>
                <span className="text-3xl font-black text-gradient">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-black text-white">{value.title}</h3>
                <p className="mt-3 leading-7 text-zinc-400">{value.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            align="left"
            eyebrow="Industries"
            title="Built around transport, construction, material, and site billing realities"
            description="If your work depends on vehicles, materials, dispatch, site measurement, diesel, or contractor billing, Infraconnect can structure the accounting flow."
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {industries.map((industry) => (
              <div key={industry} className="rounded-lg border border-white/10 bg-white/[0.045] px-4 py-4 font-semibold text-zinc-300">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-page">
          <div className="glass-panel rounded-lg p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="text-3xl font-black text-white">Ready to make your accounts easier to control?</h2>
                <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
                  Share how you currently record trips, diesel, payments, and bills. We will suggest a cleaner reporting system.
                </p>
              </div>
              <Button to="/contact">Contact Infraconnect</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
