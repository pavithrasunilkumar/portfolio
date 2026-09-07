import React from 'react';

export default function Pillars() {
  return (
    <section className="section" id="pillars">
      <div className="section-inner">
        <p className="eyebrow mono">WHAT I DO</p>
        <h2 className="section-title">
          Three disciplines, <em>one way of thinking.</em>
        </h2>
        <p className="section-lede">
          I enjoy working where AI, data science, and full-stack development come together with strong DSA and OOP
          fundamentals, to create interactive, scalable, and intuitive user experiences.
        </p>

        <div className="pillars-grid">
          <div className="glass-card pillar-card">
            <div className="pillar-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a4 4 0 00-4 4v1a3 3 0 00-2 2.8V15a3 3 0 003 3h.5" />
                <path d="M12 2a4 4 0 014 4v1a3 3 0 012 2.8V15a3 3 0 01-3 3h-.5" />
                <path d="M9 18v1a3 3 0 003 3 3 3 0 003-3v-1" />
                <path d="M12 12v6" />
              </svg>
            </div>
            <h3>Artificial Intelligence &amp; ML</h3>
            <p>
              I don't build models to win benchmarks, I build them to solve a real user problem, from
              RAG-powered recommendation engines to agentic pipelines that reason before they act.
            </p>
          </div>
          <div className="glass-card pillar-card">
            <div className="pillar-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="8" ry="3" />
                <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
                <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
              </svg>
            </div>
            <h3>Data Engineering &amp; Analytics</h3>
            <p>
              Every dataset has a decision hiding inside it. I build the pipelines and dashboards that surface
              it, clean ETL, sharp visualisation, and insight a stakeholder can actually act on.
            </p>
          </div>
          <div className="glass-card pillar-card">
            <div className="pillar-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3L3 12l5 9M16 3l5 9-5 9M13 3l-2 18" />
              </svg>
            </div>
            <h3>Full-Stack Development</h3>
            <p>
              Code is only as good as the experience it delivers. I ship full-stack products, React front to
              Node/FastAPI back, built to be used daily, not demoed once.
            </p>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-num">8.07</span>
            <span className="stat-label">CGPA · 7th Semester</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">20+</span>
            <span className="stat-label">Projects Built</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">4</span>
            <span className="stat-label">Flagship AI Products</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">12+</span>
            <span className="stat-label">Certifications</span>
          </div>
        </div>
      </div>
    </section>
  );
}
