import React from "react";
import { companyContent } from "../data/vivifyContent.js";

const Contact = () => {
  return (
    <div className="page contact">
      <section className="page-hero">
        <p className="eyebrow">Contact us</p>
        <h1>Let’s Build the Future Together</h1>
        <p>
          Share your requirements and our solution architects will respond with
          a tailored plan.
        </p>
      </section>
      <section className="contact-grid">
        <div className="contact-info">
          <h2>Reach Us</h2>
          <p>{companyContent.contact.address}</p>
          <p>{companyContent.contact.phone}</p>
          <p>{companyContent.contact.email}</p>
          <div className="contact-orb">
            <div className="orb-core" />
          </div>
        </div>
        <form className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Work Email" required />
          </div>
          <div className="form-row">
            <input type="text" placeholder="Company" required />
            <input type="text" placeholder="Phone" required />
          </div>
          <textarea placeholder="Project Overview" rows="5" />
          <button className="primary" type="submit">
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
