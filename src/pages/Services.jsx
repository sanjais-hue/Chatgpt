import React from "react";
import { servicesContent } from "../data/vivifyContent.js";

const Services = () => {
  return (
    <div className="page services">
      <section className="page-hero">
        <p className="eyebrow">Services</p>
        <h1>{servicesContent.headline}</h1>
        <p>{servicesContent.description}</p>
      </section>
      <section className="services-grid">
        {servicesContent.services.map((service) => (
          <article key={service.title} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.details}</p>
          </article>
        ))}
      </section>
      <section className="services-cta">
        <div>
          <h2>Operational Excellence, Delivered</h2>
          <p>
            Engage our teams for end-to-end planning, deployment, and lifecycle
            optimization of your enterprise technology ecosystem.
          </p>
        </div>
        <button className="primary">Book Service Consultation</button>
      </section>
    </div>
  );
};

export default Services;
