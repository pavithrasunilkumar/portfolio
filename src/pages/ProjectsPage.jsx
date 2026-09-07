import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, ALL_KEYS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsPage() {
  return (
    <>
      <header className="section page-header">
        <div className="section-inner">
          <Link to="/" className="back-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to home
          </Link>
          <div className="page-header-row">
            <div>
              <p className="eyebrow mono">ALL PROJECTS</p>
              <h1 className="section-title" style={{ marginBottom: 0 }}>
                Twenty-plus ideas, <em>shipped.</em>
              </h1>
            </div>
            <p className="section-lede" style={{ marginBottom: 0 }}>
              Every build below lives on GitHub, click through for source code, and live demos where available.
            </p>
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-inner">
          <div className="project-grid project-grid--all">
            {ALL_KEYS.map((key) => (
              <ProjectCard project={PROJECTS[key]} variant="transparent" key={key} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
