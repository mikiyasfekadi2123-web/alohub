import React, { useState } from "react";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return currentPage === "about" ? (
    <AboutPage onNavigateHome={() => setCurrentPage("home")} />
  ) : (
    <HomePage onNavigateAbout={() => setCurrentPage("about")} />
  );
}
