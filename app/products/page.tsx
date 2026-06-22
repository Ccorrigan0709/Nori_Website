import { Button, FinalCta, PageHero, SiteHeader } from "../components";
import { products } from "../site-data";

export default function ProductsPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Products"
        title="Product categories for business and retail use."
        copy="Each product category can be considered by usage, target customer, format, key features, possible applications, and business requirements."
        image="/images/nori-01.jpg"
      />

      <section className="page-section">
        <div className="product-grid product-grid--full">
          {products.map(([title, text, image]) => (
            <article className="product-card" key={title}>
              <img src={image} alt="" />
              <div>
                <p className="eyebrow">Product Category</p>
                <h3>{title}</h3>
                <p>{text}</p>
                <Button href="/contact" variant="ghost">
                  Discuss Business Use
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
