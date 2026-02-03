import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ currentPath }) => {
  return (
    <header className="nav-header">
      <div className="nav-logo">
        <span className="nav-mark" />
        <div>
          <p className="nav-brand">VIVIFY TECHNOCRATS</p>
          <p className="nav-subtitle">3D Corporate Experience</p>
        </div>
      </div>
      <nav className="nav-links">
        {[
          { to: "/", label: "Home" },
          { to: "/about", label: "About" },
          { to: "/products", label: "Products & Solutions" },
          { to: "/services", label: "Services" },
          { to: "/contact", label: "Contact" }
        ].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `nav-link ${
                isActive || currentPath === item.to ? "active" : ""
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <button className="nav-cta">Schedule a Demo</button>
    </header>
  );
};

export default Navbar;
