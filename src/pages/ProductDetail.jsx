import React from "react";
import { useParams, Link } from "react-router-dom";
import { productCategories } from "../data/vivifyContent.js";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = productCategories.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="page product-detail">
        <section className="page-hero">
          <h1>Product not found</h1>
          <Link className="ghost" to="/products">
            Back to Products
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="page product-detail">
      <section className={`page-hero theme-${product.theme}`}>
        <p className="eyebrow">{product.name}</p>
        <h1>{product.name}</h1>
        <p>{product.summary}</p>
        <Link className="ghost" to="/products">
          Back to Products
        </Link>
      </section>
      <section className="detail-grid">
        <div className="detail-content">
          <h2>Product Capabilities</h2>
          <p>
            CONTENT TO BE REPLACED: Insert the detailed product capabilities and
            descriptions from vivifytech.in for {product.name}.
          </p>
          <ul>
            {product.offerings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="detail-visual">
          <div className="detail-orb" />
          <div className="detail-grid-lines" />
          <div className="detail-glow" />
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
