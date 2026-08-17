import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import SpecialUserPage from "./SpecialUserPage";
import OwnerPortal from "./OwnerPortal";
import NavBar from "./NavBar";

export default function App() {
  const navigate = useNavigate();

  return (
    <>
      <NavBar onNavigate={navigate} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/special" element={<SpecialUserPage />} />
        <Route path="/owner" element={<OwnerPortal />} />
        {/* Add a catch-all route for 404 or redirect to home */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
