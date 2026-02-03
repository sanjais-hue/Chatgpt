import React from "react";
import { companyContent, timelineContent } from "../data/vivifyContent.js";

const About = () => {
  return (
    <div className="page about">
      <section className="page-hero">
        <p className="eyebrow">About us</p>
        <h1>Who We Are</h1>
        <p>{companyContent.description}</p>
      </section>
      <section className="about-grid">
        <div>
          <h2>Mission & Vision</h2>
          <p>{companyContent.mission}</p>
        </div>
        <div className="about-panel">
          <h3>Core Values</h3>
          <ul>
            {companyContent.values.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="timeline">
        <h2>Timeline</h2>
        <div className="timeline-grid">
          {timelineContent.map((item) => (
            <div key={item.year} className="timeline-card">
              <span>{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
