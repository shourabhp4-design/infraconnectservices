import WorkDemoCard from '../components/ui/WorkDemoCard.jsx';
import ReportMockup from '../components/ui/ReportMockup.jsx';
import SEO from '../components/ui/SEO.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { demoGallery, workDemoCards } from '../data/siteData.js';

export default function WorkDemo() {
  return (
    <>
      <SEO
        title="Work Demo - Infraconnect Report Examples"
        description="See trip reports, accounting sheets, diesel reports, billing examples, and profit/loss calculation examples for transport and infrastructure businesses."
      />

      <section className="relative overflow-hidden border-b border-white/10 bg-orange-radial py-20 sm:py-28">
        <div className="absolute inset-0 bg-hero-grid subtle-grid opacity-60" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="Work Demo"
            title="Business reports that turn daily site records into useful decisions"
            description="These examples show the kind of reporting structure Infraconnect prepares for fleet owners, contractors, material suppliers, and project offices."
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-2">
            {workDemoCards.map((demo, index) => (
              <WorkDemoCard key={demo.title} demo={demo} delay={index * 0.05} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-16 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Report Gallery"
            title="Sample owner dashboards and accounting tables"
            description="Every business can receive its own columns, naming format, billing cycle, and review frequency."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {demoGallery.map((demo) => (
              <ReportMockup key={demo.title} demo={demo} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
