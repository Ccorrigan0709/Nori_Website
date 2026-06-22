import { Button, PageHero, SiteHeader } from "../components";

const profile = [
  ["Company Name", "Sekiguchi Nori Co., Ltd."],
  ["Business", "Retail store operation, manufacturing and sales of nori and tea, wholesale manufacturing of business-use and gift products"],
  ["Capital", "20 million yen"],
  ["Group Employees", "Approx. 120"],
  ["Annual Processing and Sales", "Approx. 180-250 million sheets"],
];

export default function CompanyPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Company"
        title="A company built through sincere relationships."
        copy="Sekiguchi Nori began with a single bicycle and a belief in delivering truly delicious nori directly to customers. As the company has grown, that original spirit has not changed."
        image="/images/premium-bg.jpg"
      />

      <section className="story-section">
        <div className="story-image">
          <img src="/images/company-bg.jpg" alt="" />
        </div>
        <div className="story-copy">
          <p className="eyebrow">History & Philosophy</p>
          <h2>Doing business heart to heart.</h2>
          <p>
            The company continues to value sincere relationships, reliable service, and steady quality across retail,
            wholesale, manufacturing, gift, and direct-to-consumer operations.
          </p>
          <Button href="/contact" variant="secondary">
            Contact The Company
          </Button>
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <p className="eyebrow">Company Profile</p>
          <h2>Corporate information draft.</h2>
        </div>
        <div className="profile-table">
          {profile.map(([label, value]) => (
            <div key={label}>
              <strong>{label}</strong>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
