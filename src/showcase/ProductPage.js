import { Link } from "react-router-dom";

export default function ProductPage({ product }) {
  const inquiry = encodeURIComponent(`Hi, I’m interested in ${product.contact}. Is it compatible with my setup, and what is the current price?`);
  const inquiryUrl = `https://wa.me/919834163593?text=${inquiry}`;

  return (
      <article className="showcase-container showcase-product">
        <Link className="showcase-back" to="/#products"><span aria-hidden="true">←</span> All products</Link>
        <div className="showcase-product-hero">
          <div>
            <p className="showcase-category">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="showcase-product-intro">{product.headline}</p>
            <div className="showcase-product-links">
              <Link className="showcase-button" to={`${product.path}#compatibility`}>Check compatibility</Link>
              <Link className="showcase-text-link" to={`/#scene-${product.id}`}>See it in the room <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <figure className={`showcase-product-image showcase-product-image--${product.id}`}>
            <img src={product.photo} alt={product.photoAlt} />
          </figure>
        </div>
        <div className="showcase-product-details" id="specs-tabs">
          <section id="compatibility">
            <h2>Compatibility</h2>
            <p>{product.compatibility}</p>
          </section>
          <section id="installation">
            <h2>Installation</h2>
            <div>
              <p>{product.installation}</p>
              {product.installationPhoto && <img className="showcase-installation-image" src={product.installationPhoto} alt={product.installationAlt} loading="lazy" />}
            </div>
          </section>
          <section id="in-the-box">
            <h2>What’s in the box</h2>
            <ul>{product.box.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section id="price">
            <h2>Price</h2>
            <div>
              <p className="showcase-price">{product.price} <span>listed MRP</span></p>
              <p>Ask us to confirm the current price, availability, and fit for your home.</p>
              <a className="showcase-button" href={inquiryUrl}>Ask on WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </section>
        </div>
      </article>
  );
}
