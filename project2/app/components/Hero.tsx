// app/components/Hero.tsx
import React from 'react';

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-left">
        <h1 id="hero-title" className="h1">Hi, I'm DarrelYoseph — a GameDeveloper</h1>
        <p className="lead">Halo — saya Darrel Yoseph, Game Developer yang ahli dalam gameplay programming, prototyping, dan sistem permainan. Berpengalaman menggunakan Unity (C#), saya membangun mekanik yang solid, mengoptimalkan performa, dan menyempurnakan feel lewat banyak playtest. Saya senang mengerjakan game 2D/3D, sistem AI sederhana, dan gameplay networking dasar. Lihat proyek saya untuk demo playable, video, dan kode sumber.</p>
        <div className="cta">
          <a href="#projects" className="btn btn-primary">See my work</a>
          <a href="#contact" className="btn btn-outline">Contact me</a>
        </div>
      </div>

      <div className="profile-photo" aria-hidden="true">
        <img src="/profile.jpg" alt="DY" />
      </div>
    </section>
  );
}
