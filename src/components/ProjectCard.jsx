import React from 'react';
import { Link } from 'react-router-dom';
import './ProjectCard.css';

const ARROW_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
);

const DOC_ICON = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h8" />
  </svg>
);

/* Glass folder with the project's papers peeking out; opens on hover / focus. */
export default function ProjectCard({ project }) {
  const isFeatured = project.featured;

  // stretched link: the whole folder is clickable
  const folderLink = (children, className) =>
    isFeatured ? (
      <Link to={`/projects/${project.key}`} className={className}>{children}</Link>
    ) : (
      <a href={project.github} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
    );

  return (
    <article className="folder-card">
      <div className="folder">
        <div className="folder-back" aria-hidden="true" />
        <div className="folder-paper folder-paper--left" aria-hidden="true">
          {DOC_ICON}
          <strong>{project.cat}</strong>
        </div>
        <div className="folder-paper folder-paper--shot" aria-hidden="true">
          <span>{project.name}</span>
          <img src={`/assets/thumbs/${project.key}.svg`} alt="" />
        </div>
        <div className="folder-paper folder-paper--front" aria-hidden="true">
          {DOC_ICON}
          <strong>{project.tech.slice(0, 3).join(' · ')}</strong>
        </div>
        <div className="folder-cover">
          <h3>{project.name}</h3>
          <span className="folder-arrow">{ARROW_ICON}</span>
        </div>
        {folderLink(<span className="folder-sr">Open {project.name}</span>, 'folder-hit')}
      </div>

      <div className="folder-meta">
        <span>{project.tag}</span>
        {folderLink(<>{isFeatured ? 'Read case study' : 'View project'} {ARROW_ICON}</>, 'folder-link')}
        {project.live && (
          <a className="folder-link" href={project.live} target="_blank" rel="noopener noreferrer">
            Live demo {ARROW_ICON}
          </a>
        )}
      </div>
    </article>
  );
}
