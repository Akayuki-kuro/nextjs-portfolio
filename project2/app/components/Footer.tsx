// app/components/Footer.tsx
import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">© {new Date().getFullYear()} DarrelYoseph — Built with Next.js</div>
    </footer>
  );
}
