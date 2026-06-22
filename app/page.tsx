import { BadgeCheck, Boxes, Building2, Factory, ShieldCheck } from "lucide-react";
import { Button, SiteHeader } from "./components";
import { products, qualitySteps, segments, stats, strengths } from "./site-data";

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <img className="hero-bg" src="/images/company-bg.jpg" alt="" />
          <div className="hero-card hero-card--top">
            <Factory size={22} />
            <span>Processing, manufacturing, wholesale supply</span>
          </div>
          <div className="hero-card hero-card--bottom">
            <span className="live-dot" />
            Approx. 500 business partners
          </div>
        </div>
        <div className="hero-content">
          <p className="eyebrow">Business-use nori supplier since 1970</p>
          <h1>Delivering quality nori to retail shelves and foodservice kitchens.</h1>
          <p className="hero-copy">
            Sekiguchi Nori provides nori products for supermarkets, food distributors, sushi restaurants, foodservice operators, corporate gifts, and business-use customers through reliable sourcing, processing, manufacturing, and wholesale supply.
          </p>
          <div className="hero-actions">
            <Button href="/contact">Discuss Business Partnership</Button>
            <Button href="/products" variant="secondary">
              View Product Categories
            </Button>
          </div>
        </div>
      </section>

      <section className="stats-band" aria-label="Company numbers">
        <div className="section-kicker">Built on experience. Trusted in the field.</div>
        <div className="stats-grid">
          {stats.map(([number, label]) => (
            <div className="stat" key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <p>
          From its beginnings with one bicycle, Sekiguchi Nori has grown into a specialized nori company serving
          retail, wholesale, foodservice, gift, and direct-to-consumer markets.
        </p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow eyebrow--homepage-serve">Who We Serve</p>
          <h2>Reliable supply and product proposals for business customers.</h2>
          <Button href="/business-wholesale" variant="ghost">
            Explore Business & Wholesale
          </Button>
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

      <section className="split-section">
        <div className="split-media">
          <img src="/images/factory-01.jpg" alt="Sekiguchi Nori production facility" />
          <img src="/images/factory-03.jpg" alt="Nori processing equipment" />
        </div>
        <div className="split-copy">
          <p className="eyebrow">Why Business Customers Choose Sekiguchi Nori</p>
          <h2>Built through trust. Chosen for quality and reliability.</h2>
          <div className="strength-list">
            {strengths.map((strength, index) => (
              <div className="strength" key={strength}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{strength}</p>
              </div>
            ))}
          </div>
          <Button href="/our-strengths" variant="ghost">
            View Our Strengths
          </Button>
        </div>
      </section>

      <section className="section products-section">
        <div className="section-heading">
          <p className="eyebrow">Product Categories</p>
          <h2>Nori products for business, retail, foodservice, and gifts.</h2>
          <Button href="/products" variant="ghost">
            View Product Categories
          </Button>
        </div>
        <div className="product-grid product-grid--preview">
          {products.slice(0, 4).map(([title, text, image]) => (
            <article className="product-card" key={title}>
              <img src={image} alt="" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="proposal-section">
        <div>
          <p className="eyebrow">Product Proposal Capability</p>
          <h2>Product proposals tailored to your sales channel and usage.</h2>
        </div>
        <p>
          We do more than supply products. We help customers design nori products that fit their target market, price
          range, usage, and sales environment.
        </p>
        <div className="proposal-tags">
          {[
            "Price range planning",
            "Sheet count",
            "Package size",
            "Product grade",
            "Origin appeal",
            "Label design",
            "Foodservice specifications",
            "Private label / OEM",
            "Seasonal promotions",
          ].map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>

      <section className="quality-section">
        <div className="quality-copy">
          <p className="eyebrow">Quality & Production</p>
          <h2>Quality, safety, and stable production you can rely on.</h2>
          <p>
            Sekiguchi Nori manages nori products through careful material selection, processing, manufacturing,
            inspection, and shipping. The production system supports both retail and business-use customers.
          </p>
          <div className="quality-grid">
            {qualitySteps.map((step) => (
              <span key={step}>
                <ShieldCheck size={16} />
                {step}
              </span>
            ))}
          </div>
          <Button href="/quality-production" variant="ghost">
            Learn About Quality & Production
          </Button>
        </div>
        <img src="/images/factory-04.jpg" alt="Sekiguchi Nori quality and production process" />
      </section>

      <section className="story-section">
        <div className="story-image">
          <img src="/images/premium-bg.jpg" alt="" />
        </div>
        <div className="story-copy">
          <p className="eyebrow">History & Philosophy</p>
          <h2>A company built through sincere relationships.</h2>
          <p>
            Sekiguchi Nori began with a single bicycle and a belief in delivering truly delicious nori directly to
            customers. As the company has grown, that original spirit has not changed.
          </p>
          <Button href="/company" variant="secondary">
            Learn About Our Company
          </Button>
        </div>
      </section>

      <section className="careers-retail">
        <article>
          <Building2 size={24} />
          <h2>Work that supports food, customers, and tradition.</h2>
          <p>
            Sales, manufacturing, packaging, shipping, retail, administration, and EC operations all help deliver the
            value of nori to the next generation.
          </p>
          <Button href="/careers" variant="ghost">
            View Careers
          </Button>
        </article>
        <article id="retail">
          <Boxes size={24} />
          <h2>For retail store and online shopping customers</h2>
          <p>
            For household nori, tea, gift products, retail store information, and online shopping, please visit the
            retail and EC website.
          </p>
          <Button href="https://sekiguchinori.shop-pro.jp/" variant="ghost">
            Visit Retail / EC Website
          </Button>
        </article>
      </section>

      <section className="contact-cta">
        <BadgeCheck size={28} />
        <h2>Looking for a reliable nori supplier?</h2>
        <p>
          Whether you are reviewing your current product lineup, looking for foodservice nori, planning a gift product,
          or considering private label products, please contact us to discuss your needs.
        </p>
        <div className="hero-actions">
          <Button href="/contact">Contact Us for Wholesale</Button>
          <Button href="/contact" variant="secondary">
            Private Label / OEM
          </Button>
        </div>
      </section>
    </main>
  );
}
