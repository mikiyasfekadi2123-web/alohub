import React, { useState } from "react";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import SpecialUserPage from "./SpecialUserPage";
import NavBar from "./NavBar";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    if (currentPage === "about") {
      return (
        <AboutPage
          onNavigateHome={() => setCurrentPage("home")}
          onNavigateContact={() => setCurrentPage("contact")}
        />
      );
    }

    if (currentPage === "contact") {
      return (
        <ContactPage
          onNavigateHome={() => setCurrentPage("home")}
          onNavigateAbout={() => setCurrentPage("about")}
        />
      );
    }

    if (currentPage === "special") {
      return (
        <SpecialUserPage
          onNavigateHome={() => setCurrentPage("home")}
          onNavigateContact={() => setCurrentPage("contact")}
        />
      );
    }

    return (
      <HomePage
        onNavigateAbout={() => setCurrentPage("about")}
        onNavigateContact={() => setCurrentPage("contact")}
        onNavigateSpecial={() => setCurrentPage("special")}
      />
    );
  };

  return (
    <>
      <NavBar
        currentPage={currentPage}
        onNavigateHome={() => setCurrentPage("home")}
        onNavigateAbout={() => setCurrentPage("about")}
        onNavigateContact={() => setCurrentPage("contact")}
        onNavigateSpecial={() => setCurrentPage("special")}
      />
      {renderPage()}
    </>
  );
}
