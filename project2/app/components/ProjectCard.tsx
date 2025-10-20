// app/components/ProjectCard.tsx
import React from 'react';

type Props = {
  title: string;
  description: string;
  tech?: string[];
  link?: string;
}

export default function ProjectCard({ title, description, tech = [], link }: Props) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tags">
        {tech.map(t => <span className="tag" key={t}>{t}</span>)}
      </div>
      <div>
        {link ? <a href={link} target="_blank" rel="noreferrer">View project</a> : <span style={{color:'#9ca3af'}}>No link provided</span>}
      </div>
    </article>
  );
}
