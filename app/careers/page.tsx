import { Button, PageHero, SiteHeader } from "../components";

const jobs = ["Sales", "Manufacturing", "Packaging", "Shipping", "Retail store staff", "Administration", "EC operations"];

export default function CareersPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Careers"
        title="Bring the value of nori to the next generation."
        copy="At Sekiguchi Nori, our work supports retail shelves, restaurants, gift occasions, and everyday dining tables."
        image="/images/factory-03.jpg"
      />

      <section className="page-section">
        <div className="two-column">
          <div>
            <p className="eyebrow">Why Work Here</p>
            <h2>Stable food industry, local roots, and room to grow.</h2>
          </div>
          <p>
            The company offers work across sales, manufacturing, packaging, shipping, retail, administration, and EC
            operations. It is a practical workplace for people who want to build long-term trust through food.
          </p>
        </div>
      </section>

      <section className="page-section page-section--muted">
        <div className="section-heading">
          <p className="eyebrow">Job Types</p>
          <h2>Roles across the company.</h2>
        </div>
        <div className="proposal-tags proposal-tags--light">
          {jobs.map((job) => (
            <span key={job}>{job}</span>
          ))}
        </div>
        <div className="section-actions">
          <Button href="/contact">Careers Inquiry</Button>
        </div>
      </section>
    </main>
  );
}
