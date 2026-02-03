import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import CursorGlow from "./CursorGlow.jsx";

const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="app-shell">
      <CursorGlow />
      <Navbar currentPath={location.pathname} />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
