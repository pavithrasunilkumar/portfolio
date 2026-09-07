import React from 'react';
import { useNavigate } from 'react-router-dom';

const GH_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.94 3.2 9.13 7.65 10.61.56.1.76-.24.76-.54v-1.9c-3.11.68-3.77-1.5-3.77-1.5-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.68.08-.68 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.62 1.22 3.26.94.1-.73.39-1.22.7-1.5-2.49-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 015.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.24-5.12 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.03 11.03 0 0023.02 11.5C23.02 5.24 18.27.5 12 .5z" />
  </svg>
);
const LINK_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M10 13a5 5 0 007.07 0l2.83-2.83a5 5 0 00-7.07-7.07L11.5 4.5" />
    <path d="M14 11a5 5 0 00-7.07 0L4.1 13.83a5 5 0 007.07 7.07L12.5 19.5" />
  </svg>
);
const ARROW_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
);

export default function ProjectCard({ project, variant = 'default' }) {
  const navigate = useNavigate();
  const isFeatured = project.featured;
  const cardClass = `glass-card project-card ${variant === 'transparent' ? 'project-card--transparent' : ''}`;

  const handleClick = () => {
    if (isFeatured) navigate(`/projects/${project.key}`);
    else window.open(project.github, '_blank', 'noopener');
  };

  return (
    <article className={cardClass} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className="project-thumb" data-cat={project.cat}>
        <img className="project-thumb-img" src={`/assets/thumbs/${project.key}.svg`} alt="" />
        <a
          className="project-thumb-github"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          onClick={(e) => e.stopPropagation()}
        >
          {GH_ICON}
        </a>
        {(isFeatured || project.live) && (
          <span className="project-thumb-arrow">{ARROW_ICON}</span>
        )}
      </div>
      <div className="project-card-body">
        <div className="project-card-top">
          <h3>{project.name}</h3>
          <span className="project-tag">{project.tag}</span>
        </div>
        <p className="tagline">{project.tagline}</p>
        <div className="tech-tags">
          {project.tech.map((t) => (
            <span className="tech-chip" key={t}>
              {t}
            </span>
          ))}
        </div>
        <div className="project-links">
          <span className="case-study-link">{isFeatured ? 'Case Study' : 'View on GitHub'}</span>
          {project.live && (
            <a
              className="icon-link"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              {LINK_ICON}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
