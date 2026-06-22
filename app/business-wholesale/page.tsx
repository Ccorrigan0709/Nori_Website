import { Button, FinalCta, PageHero, SiteHeader } from "../components";
import { segments } from "../site-data";

const inquiries = [
  "We want to review our current nori product lineup.",
  "We need nori products that stand out on retail shelves.",
  "We are looking for stable foodservice nori.",
  "We want to create a gift product.",
  "We are considering private label products.",
  "We need advice on product size, quantity, and price range.",
];

export default function BusinessWholesalePage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Business & Wholesale"
        title="Nori products for wholesale, retail, foodservice, and corporate customers."
        copy="Sekiguchi Nori supports business customers with product proposals for supermarkets, food distributors, sushi restaurants, foodservice operators, gift businesses, and private label projects."
        image="/images/factory-02.jpg"
      />

      <section className="page-section">
        <div className="section-heading">
          <p className="eyebrow">Customer Types</p>
          <h2>Support for each sales channel and use case.</h2>
        </div>
        <div className="segment-grid">
          {segments.map(({ icon: Icon, title, text }) => (
            <article className="segment-card" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section page-section--muted">
        <div className="two-column">
          <div>
            <p className="eyebrow">Start A Conversation</p>
            <h2>Common business inquiries</h2>
          </div>
          <div className="check-list">
            {inquiries.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
        <div className="section-actions">
          <Button href="/contact">Discuss Wholesale Partnership</Button>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
