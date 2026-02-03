import React from "react";
import { useNavigate } from "react-router-dom";
import { productCategories } from "../data/vivifyContent.js";

const Products = () => {
  const navigate = useNavigate();

  return (
    <div className="page products">
      <section className="page-hero">
        <p className="eyebrow">Products & Solutions</p>
        <h1>Immersive, Product-Led Experiences</h1>
        <p>
          Each environment adapts to the product context. Hover to activate
          reactive motion cues and click for detailed narratives.
        </p>
      </section>
      <div className="product-panels">
        {productCategories.map((product) => (
          <article
            key={product.slug}
            className={`product-panel theme-${product.theme}`}
            onClick={() => navigate(`/products/${product.slug}`)}
          >
            <div>
              <h2>{product.name}</h2>
              <p>{product.summary}</p>
              <ul>
                {product.offerings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <button className="ghost">Explore {product.name}</button>
            </div>
            <div className="panel-visual">
              <div className="signal-core" />
              <div className="signal-wave" />
              <div className="signal-wave wave-two" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Products;
