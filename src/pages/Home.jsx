import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "../components/Hero.jsx";
import ProductShowcase from "../components/ProductShowcase.jsx";
import { companyContent } from "../data/vivifyContent.js";

const Home = () => {
  const highlightRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      highlightRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: highlightRef.current,
          start: "top 75%"
        }
      }
    );
  }, []);

  return (
    <div className="page home">
      <Hero />
      <section className="highlight" ref={highlightRef}>
        <div className="highlight-content">
          <p className="eyebrow">Enterprise innovation lab</p>
          <h2>{companyContent.tagline}</h2>
          <p>{companyContent.description}</p>
          <div className="highlight-grid">
            {companyContent.values.map((value) => (
              <div key={value} className="highlight-card">
                <span>✔</span>
                <p>{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="highlight-visual">
          <div className="orbital-shell">
            <div className="orbital-core" />
            <div className="orbital-ring" />
            <div className="orbital-ring ring-two" />
          </div>
        </div>
      </section>
      <ProductShowcase />
      <section className="cta-strip">
        <div>
          <h2>Ready to engineer your intelligent infrastructure?</h2>
          <p>
            Collaborate with {companyContent.name} to deploy futuristic airport,
            security, and automation ecosystems tailored to your enterprise.
          </p>
        </div>
        <button className="primary">Start the Journey</button>
      </section>
    </div>
  );
};

export default Home;
