import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, FEATURED_KEYS } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function FeaturedProjects() {
  return (
    <section className="section" id="work">
      <div className="section-inner">
        <div className="section-head-row">
          <div>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Projects with <em style={{ color: 'var(--accent)' }}>purpose.</em>
            </h2>
          </div>
        </div>

        <div className="project-grid project-grid--four">
          {FEATURED_KEYS.map((key) => (
            <ProjectCard project={PROJECTS[key]} key={key} />
          ))}
        </div>

        <div className="more-projects-toggle-wrap">
          <Link to="/projects" className="btn btn-ghost">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
