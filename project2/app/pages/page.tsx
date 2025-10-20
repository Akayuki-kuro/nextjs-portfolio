// app/pages/page.tsx
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';

const projects = [
  {
    title: 'Omori to Exit',
    description: 'An rpg game that requierment the player for find a exit.',
    tech: ['C#', 'unity', 'Game Development'],
    link: 'https://youtu.be/zF0pGUJP9SQ'
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio website to showcase my projects and skills.',
    tech: ['HTML', 'Vanilla CSS', 'JavaScript','React'],
    link: 'https://github.com/Akayuki-kuro/PetStagram'
  }
];

export default function Page() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />

        <section id="projects" className="section container">
          <h2 style={{fontSize:22, fontWeight:700}}>Selected Projects</h2>
          <div className="grid" style={{marginTop:16}}>
            {projects.map(p => <ProjectCard key={p.title} {...p} />)}
          </div>
        </section>

        <section id="contact" className="section container">
          <h2 style={{fontSize:22, fontWeight:700}}>Contact</h2>
          <p style={{marginTop:12, color:'#6b7280'}}>Email: darrelYoseph1@gmail.com</p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
