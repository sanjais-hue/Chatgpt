import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { productCategories } from "../data/vivifyContent.js";

const ProductShowcase = () => {
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const items = sectionRef.current.querySelectorAll(".product-card");
    gsap.fromTo(
      items,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      }
    );
  }, []);

  return (
    <section className="product-showcase" ref={sectionRef}>
      <div className="section-heading">
        <p className="eyebrow">Product-driven 3D interaction</p>
        <h2>Solutions Portfolio</h2>
        <p>
          Hover to reveal context-aware motion cues. Click any category to dive
          into a dedicated immersive experience.
        </p>
      </div>
      <div className="product-grid">
        {productCategories.map((product) => (
          <article
            key={product.slug}
            className={`product-card theme-${product.theme}`}
            onClick={() => navigate(`/products/${product.slug}`)}
          >
            <div className="product-card-header">
              <h3>{product.name}</h3>
              <span className="product-badge">Interactive 3D</span>
            </div>
            <p>{product.summary}</p>
            <ul>
              {product.offerings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="product-interaction">
              <span>Hover to activate</span>
              <div className="interaction-indicator" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProductShowcase;
