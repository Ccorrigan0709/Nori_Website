import { Button, PageHero, SiteHeader } from "../components";
import { inquiryTypes } from "../site-data";

const fields = [
  "Company name",
  "Department",
  "Contact person",
  "Email",
  "Phone number",
  "Business type",
  "Product category of interest",
  "Estimated quantity",
  "Desired delivery timing",
  "Message",
];

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Contact"
        title="Discuss wholesale, foodservice, or business-use nori products."
        copy="Even if your product specifications, quantity, or price range are not yet finalized, please feel free to contact us. We will listen to your needs and propose suitable options."
        image="/images/factory-02.jpg"
      />

      <section className="page-section">
        <div className="two-column">
          <div>
            <p className="eyebrow">Inquiry Types</p>
            <h2>Route the conversation to the right team.</h2>
          </div>
          <div className="check-list">
            {inquiryTypes.map((type) => (
              <p key={type}>{type}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--muted">
        <div className="contact-form-draft">
          <div>
            <p className="eyebrow">Form Draft</p>
            <h2>Business inquiry fields</h2>
            <p>
              This is a visual draft of the form structure. The actual submission flow can be connected once the backend
              or preferred form service is chosen.
            </p>
          </div>
          <div className="field-grid">
            {fields.map((field) => (
              <label key={field}>
                <span>{field}</span>
                <input aria-label={field} />
              </label>
            ))}
            <label className="field-grid__wide">
              <span>Current distributor / trading partner</span>
              <select aria-label="Current distributor or trading partner">
                <option>We have an existing distributor / trading partner</option>
                <option>We are looking for a new distributor / trading partner</option>
                <option>Not decided yet</option>
                <option>We prefer direct transaction</option>
                <option>We would like to discuss</option>
              </select>
            </label>
            <label className="field-grid__wide">
              <span>Message</span>
              <textarea aria-label="Message" />
            </label>
          </div>
          <Button href="#">Submit Inquiry</Button>
        </div>
      </section>
    </main>
  );
}
