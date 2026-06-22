import { Button, FinalCta, SiteHeader } from "../components";
import { products } from "../site-data";
import { ProductsSlideshow } from "./products-slideshow";

export default function ProductsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="products-hero">
        <ProductsSlideshow />
        <div className="products-hero-copy">
          <p className="eyebrow">Products</p>
          <h1>Product categories for business and retail use.</h1>
        </div>
      </section>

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
