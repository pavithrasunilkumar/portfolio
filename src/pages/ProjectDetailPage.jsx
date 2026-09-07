import React, { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

const GH_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.94 3.2 9.13 7.65 10.61.56.1.76-.24.76-.54v-1.9c-3.11.68-3.77-1.5-3.77-1.5-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.68.08-.68 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.62 1.22 3.26.94.1-.73.39-1.22.7-1.5-2.49-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 015.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.24-5.12 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.03 11.03 0 0023.02 11.5C23.02 5.24 18.27.5 12 .5z" />
  </svg>
);

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project || !project.featured) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <header className="section page-header">
      <div className="section-inner">
        <Link to="/projects" className="back-link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to projects
        </Link>

        <div className="detail-thumb project-thumb" data-cat={project.cat}>
          <img className="project-thumb-img" src={`/assets/thumbs/${project.key}.svg`} alt="" />
        </div>

        <div className="detail-header">
          <div>
            <h1 className="section-title detail-title">{project.name}</h1>
            <p className="detail-tagline">{project.detailTagline || project.tagline}</p>
          </div>
          <div className="detail-links">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {GH_ICON} Source
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Live Demo
              </a>
            )}
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-body">
            <h4>Overview</h4>
            <p>{project.overview}</p>
            <h4>The Problem</h4>
            <p>{project.problem}</p>
            <h4>What It Does</h4>
            <ul>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {project.architecture && (
              <>
                <h4>AI Architecture</h4>
                <p>{project.architecture.summary}</p>
                <ol className="arch-pipeline">
                  {project.architecture.pipeline.map((step, i) => (
                    <li key={step}>
                      <span className="arch-step-num">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
                {project.architecture.weights && (
                  <div className="arch-weights">
                    {project.architecture.weights.map((w) => (
                      <div className="arch-weight" key={w.label}>
                        <div className="arch-weight-head">
                          <span>{w.label}</span>
                          <span className="arch-weight-val">{w.value}%</span>
                        </div>
                        <div className="arch-weight-bar">
                          <span style={{ width: `${w.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {project.architecture.note && <p>{project.architecture.note}</p>}
              </>
            )}
            <h4>Tech Stack</h4>
            <div className="tech-tags">
              {(project.detailTech || project.tech).map((t) => (
                <span className="tech-chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <aside className="glass-card detail-side">
            <h4>Project Info</h4>
            <div className="detail-side-row">
              <span>Category</span>
              <span>{project.category}</span>
            </div>
            <div className="detail-side-row">
              <span>Role</span>
              <span>{project.role}</span>
            </div>
            {project.stars && (
              <div className="detail-side-row">
                <span>Stars</span>
                <span>{project.stars}</span>
              </div>
            )}
            <div className="detail-side-row">
              <span>Status</span>
              <span>{project.status}</span>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
}
