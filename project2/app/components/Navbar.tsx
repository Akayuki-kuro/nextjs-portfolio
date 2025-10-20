// app/components/Navbar.tsx
import React from 'react';

export default function Navbar() {
  return (
    <header className="navbar" role="banner">
      <div className="container navbar-inner">
        <div className="brand">DarrelYoseph</div>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
