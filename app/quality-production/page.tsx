import { ShieldCheck } from "lucide-react";
import { Button, FinalCta, PageHero, SiteHeader } from "../components";
import { qualitySteps } from "../site-data";

export default function QualityProductionPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Quality & Production"
        title="From material selection to finished products."
        copy="The production system supports consistent quality, safety, and reliable supply for both retail and business-use customers."
        image="/images/factory-04.jpg"
      />

      <section className="quality-section">
        <div className="quality-copy">
          <p className="eyebrow">Production System</p>
          <h2>Quality, safety, and stable production you can rely on.</h2>
          <p>
            Sekiguchi Nori manages nori products through careful material selection, processing, manufacturing,
            inspection, storage, and shipping control.
          </p>
          <div className="quality-grid">
            {qualitySteps.map((step) => (
              <span key={step}>
                <ShieldCheck size={16} />
                {step}
              </span>
            ))}
          </div>
          <Button href="/contact" variant="ghost">
            Discuss Production Needs
          </Button>
        </div>
        <img src="/images/factory-01.jpg" alt="Sekiguchi Nori production equipment" />
      </section>

      <FinalCta />
    </main>
  );
}
