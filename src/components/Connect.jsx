import React from 'react';
import { Link } from 'react-router-dom';

export default function Connect() {
  return (
    <section className="section" id="connect">
      <div className="section-inner connect-inner">
        <p className="eyebrow mono">GET IN TOUCH</p>
        <h2 className="section-title">
          Let's build something
          <br />
          <em>together.</em>
        </h2>
        <p className="section-lede">
          Open to opportunities, collaborations, and conversations around AI, Data Analytics, Data Engineering,
          Machine Learning, and Full-Stack Development.
        </p>

        <div className="connect-grid">
          <a href="https://github.com/pavithrasunilkumar" target="_blank" rel="noopener noreferrer" className="glass-card connect-card">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.94 3.2 9.13 7.65 10.61.56.1.76-.24.76-.54v-1.9c-3.11.68-3.77-1.5-3.77-1.5-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.68.08-.68 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.62 1.22 3.26.94.1-.73.39-1.22.7-1.5-2.49-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 015.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.24-5.12 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.03 11.03 0 0023.02 11.5C23.02 5.24 18.27.5 12 .5z" />
            </svg>
            <h3>GitHub</h3>
            <p>@pavithrasunilkumar</p>
          </a>
          <a href="https://www.linkedin.com/in/pavithra-sunilkumar68/" target="_blank" rel="noopener noreferrer" className="glass-card connect-card">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28zM5.34 7.43a2.07 2.07 0 11.02-4.14 2.07 2.07 0 01-.02 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0z" />
            </svg>
            <h3>LinkedIn</h3>
            <p>pavithra-sunilkumar68</p>
          </a>
          <a href="mailto:pavithrasunilk68@gmail.com" className="glass-card connect-card">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 6l-10 7L2 6" />
            </svg>
            <h3>Email</h3>
            <p>pavithrasunilk68@gmail.com</p>
          </a>
        </div>

        <div className="connect-ctas">
          <a href="https://calendar.app.google/CLDVwaPWSVPggDxT9" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Book a Meeting
          </a>
          <Link to="/projects" className="btn btn-ghost">
            View My Work
          </Link>
        </div>
      </div>
    </section>
  );
}
