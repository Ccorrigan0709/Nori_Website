import { FinalCta, PageHero, SiteHeader } from "../components";
import { pageHighlights, strengths } from "../site-data";

export default function OurStrengthsPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Our Strengths"
        title="Why business customers choose Sekiguchi Nori."
        copy="Business customers need more than a product catalog. They need quality judgment, stable supply, practical product proposals, and a partner who understands real sales channels."
        image="/images/company-bg.jpg"
      />

      <section className="split-section">
        <div className="split-media">
          <img src="/images/factory-01.jpg" alt="" />
          <img src="/images/factory-03.jpg" alt="" />
        </div>
        <div className="split-copy">
          <p className="eyebrow">Core Advantages</p>
          <h2>Selection, production, proposal, and relationship strength.</h2>
          <div className="strength-list">
            {strengths.map((strength, index) => (
              <div className="strength" key={strength.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{strength.title}</h3>
                  <p>{strength.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="highlight-grid">
          {pageHighlights.slice(0, 4).map(({ icon: Icon, title, text }) => (
            <article className="segment-card" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
