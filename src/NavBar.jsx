import React from "react";

export default function NavBar({ onNavigate }) {
  return (
    <nav className="main-navbar">
      <button onClick={() => onNavigate("/")}>Home</button>
      <button onClick={() => onNavigate("/about")}>About</button>
      <button onClick={() => onNavigate("/contact")}>Contact</button>
      {/* <button onClick={() => onNavigate("/special")}>Special User</button> */}
      <button onClick={() => onNavigate("/owner")}>Owner Portal</button>
    </nav>
  );
}
