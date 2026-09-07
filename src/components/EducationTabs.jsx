import React, { useState } from 'react';

const CERT_ICON = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="6" />
    <path d="M8.2 13.5L6 22l6-3 6 3-2.2-8.5" />
  </svg>
);

const CERTS = [
  ['Software Product Management', 'Infosys Springboard', 'Issued Apr 2026'],
  ['Software Engineering', 'Infosys Springboard', 'Issued Apr 2026'],
  ['Software Engineering Job Simulation', 'JPMorgan Chase & Co. · via Forage', 'Issued Dec 2025 · Java, Spring Boot +6 skills'],
  ['Data Analytics Job Simulation', 'Deloitte Australia · via Forage', 'Issued Dec 2025 · Tableau, Data Science'],
  ['AI Training, Wipro Certified', 'Corizo Edutech · Wipro', 'Issued Feb 2025 · Dice ID CRZ84951'],
  ['Certified Data Science Trainee', 'Corizo Edutech · Wipro', 'Issued Feb 2025 · Dice ID CRZ84952'],
  ['Google Data Analytics', 'Google', 'Professional Certificate'],
  ['Fundamentals of Digital Marketing', 'Google', 'Issued Nov 2024'],
  ['Data Visualization & Dashboards with Excel & Cognos', 'edX', 'Issued Feb 2024'],
  ['Critical Thinking & Problem Solving', 'edX', 'Issued Feb 2024'],
  ['Teamwork & Collaboration', 'edX', 'Issued Feb 2024'],
  ['Measuring Sustainable Development', 'edX', 'Issued Feb 2024'],
];

const ACTIVITIES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.94 3.2 9.13 7.65 10.61" />
        <circle cx="12" cy="8" r="3" />
      </svg>
    ),
    title: 'Open-Source Builder',
    body: '18 public repositories and counting, from AI platforms to data-analytics tools, shared openly on GitHub for others to learn from and build on.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
    title: 'Real-World Data Research',
    body: 'Collaborated with the Bombay Natural History Society, analysing 11 years of ecological data to model climate-driven bird migration patterns.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
      </svg>
    ),
    title: 'Job & Industry Simulations',
    body: 'Completed practical job simulations with JPMorgan Chase & Co. and Deloitte Australia through Forage, applying software engineering and data analytics skills to real briefs.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 12h8M12 8v8" />
      </svg>
    ),
    title: 'Always Building',
    body: '20+ shipped projects spanning AI, data science, and full-stack apps, a habit of turning ideas into working products, not just notebooks.',
  },
];

export default function EducationTabs() {
  const [tab, setTab] = useState('education');

  return (
    <section className="section" id="education">
      <div className="section-inner">
        <p className="eyebrow mono">CREDENTIALS &amp; GROWTH</p>
        <h2 className="section-title">
          Education, certifications <em>&amp; activity.</em>
        </h2>
        <p className="section-lede">
          Formal study anchored in AI and Data Science, backed by a steady habit of picking up certifications and
          hands-on simulations along the way.
        </p>

        <div className="journey-tabs">
          <button className={`journey-tab ${tab === 'education' ? 'active' : ''}`} onClick={() => setTab('education')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 10L12 5 2 10l10 5 10-5z" />
              <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
            </svg>
            Education
          </button>
          <button className={`journey-tab ${tab === 'certs' ? 'active' : ''}`} onClick={() => setTab('certs')}>
            {CERT_ICON}
            Certifications
          </button>
          <button className={`journey-tab ${tab === 'activity' ? 'active' : ''}`} onClick={() => setTab('activity')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
            </svg>
            Activity
          </button>
        </div>

        {tab === 'education' && (
          <div className="journey-panel active">
            <div className="edu-map">
              <div className="edu-node">
                <div className="glass-card edu-card">
                  <p className="edu-stage">FINAL YEAR</p>
                  <h3>B.Tech, Computer Science Engineering, AI &amp; Data Science</h3>
                  <p className="edu-place">MIT World Peace University (MIT-WPU)</p>
                  <p className="edu-period">2023 - 2027 · Currently 7th Semester · CGPA 8.07</p>
                  <p className="edu-detail">
                    Specialising in Artificial Intelligence and Data Science, with coursework spanning machine
                    learning, deep learning, data engineering, and full-stack software development, applied
                    across 20+ personal and academic projects.
                  </p>
                </div>
              </div>
              <div className="edu-node">
                <div className="glass-card edu-card">
                  <p className="edu-stage">SCHOOL</p>
                  <h3>Higher Secondary Education</h3>
                  <p className="edu-place">Holy Trinity School, India</p>
                  <p className="edu-period">2021 · Grade: 90.4%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'certs' && (
          <div className="journey-panel active">
            <div className="certs-grid">
              {CERTS.map(([title, issuer, date]) => (
                <div className="glass-card cert-card" key={title}>
                  <div className="cert-icon">{CERT_ICON}</div>
                  <h4>{title}</h4>
                  <p className="cert-issuer">{issuer}</p>
                  <p className="cert-date">{date}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'activity' && (
          <div className="journey-panel active">
            <div className="activity-grid">
              {ACTIVITIES.map((a) => (
                <div className="glass-card activity-card" key={a.title}>
                  <div className="activity-icon">{a.icon}</div>
                  <div>
                    <h4>{a.title}</h4>
                    <p>{a.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
