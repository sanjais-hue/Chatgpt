import React from "react";
import { companyContent } from "../data/vivifyContent.js";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h3>{companyContent.name}</h3>
        <p>{companyContent.tagline}</p>
      </div>
      <div className="footer-grid">
        <div>
          <h4>Contact</h4>
          <p>{companyContent.contact.address}</p>
          <p>{companyContent.contact.phone}</p>
          <p>{companyContent.contact.email}</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Products</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4>Innovation Notes</h4>
          <p>
            Futuristic 3D interface prototype with interactive product stories,
            ready for content replacement from vivifytech.in.
          </p>
        </div>
      </div>
      <p className="footer-bottom">
        © {new Date().getFullYear()} VIVIFY TECHNOCRATS. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
