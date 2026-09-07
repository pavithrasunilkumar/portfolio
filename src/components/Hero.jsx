import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-inner--split">
        <div className="hero-col-text">
          <div className="hv2-eyebrow-row">
            <span className="hv2-eyebrow-line" />
            <span className="hv2-eyebrow-text">CSE (AI &amp; Data Science) · Final Year · MIT-WPU</span>
          </div>

          <h1 className="hv2-headline">
            Pavithra
            <br />
            <span className="hv2-accent">Sunilkumar</span>
          </h1>

          <div className="hv2-lede">
            <p>
              I build at the messy, interesting intersection of <strong>AI, data, and product</strong>, where a
              great model means very little if nobody wants to use it. I turn data into decisions, intelligence
              into products, and complicated technology into experiences that just make sense.
            </p>
            <p>
              From recommendation engines that learn what people actually do, to dashboards that make numbers
              speak, to interfaces that make complex systems feel almost obvious.
              <br />
              <strong>I like building things people don't just try once, but come back to.</strong>
            </p>
          </div>

          <div className="hv2-fact-row">
            <span className="hv2-fact-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <strong>Pune, India</strong>
            </span>
            <span className="hv2-fact-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              Open to opportunities
            </span>
            <span className="hv2-fact-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10L12 5 2 10l10 5 10-5z" />
                <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
              </svg>
              Graduating 2027
            </span>
          </div>

          <div className="hv2-cta-row">
            <Link to="/projects" className="hv2-btn hv2-btn--primary">
              View My Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </Link>
            <a
              href="https://calendar.app.google/CLDVwaPWSVPggDxT9"
              target="_blank"
              rel="noopener noreferrer"
              className="hv2-btn hv2-btn--ghost"
            >
              Book a Meeting
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </a>
          </div>

          <div className="hv2-social-row">
            <a className="social-pill" href="https://github.com/pavithrasunilkumar" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 4.94 3.2 9.13 7.65 10.61.56.1.76-.24.76-.54v-1.9c-3.11.68-3.77-1.5-3.77-1.5-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.68.08-.68 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.62 1.22 3.26.94.1-.73.39-1.22.7-1.5-2.49-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 015.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.24-5.12 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.03 11.03 0 0023.02 11.5C23.02 5.24 18.27.5 12 .5z" />
              </svg>
              GitHub
            </a>
            <a className="social-pill" href="https://www.linkedin.com/in/pavithra-sunilkumar68/" target="_blank" rel="noopener noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28zM5.34 7.43a2.07 2.07 0 11.02-4.14 2.07 2.07 0 01-.02 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0z" />
              </svg>
              LinkedIn
            </a>
            <a className="social-pill" href="mailto:pavithrasunilk68@gmail.com">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              Email
            </a>
          </div>
        </div>

        <div className="hero-col-photo">
          <div className="hv2-photo-stage">
            <div className="hv2-glow-ring" aria-hidden="true" />

            <div className="hv2-vertical-rail" aria-hidden="true">
              <span className="hv2-vertical-line" />
              <span className="hv2-vertical-text">
                AI<i>×</i>PRODUCTS<i>×</i>PEOPLE
              </span>
              <span className="hv2-vertical-line" />
            </div>

            <div className="hv2-photo-frame">
              <img src="/assets/pavithra-hero-v2.webp" alt="Pavithra Sunilkumar" draggable={false} />
            </div>
          </div>
        </div>
      </div>

      <div className="hv2-bottom-strip">
        <a
          href="#pillars"
          className="hv2-scroll"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span>SCROLL TO EXPLORE</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </a>

        <div className="hv2-tags">
          <span className="hv2-tag">[<span> AI/ML </span>]</span>
          <span className="hv2-tag">[<span> FULL STACK </span>]</span>
          <span className="hv2-tag">[<span> DATA SCIENCE </span>]</span>
          <span className="hv2-tag">[<span> PRODUCT </span>]</span>
        </div>

        <div className="hv2-philosophy">
          <span>
            CURIOSITY BUILDS
            <br />
            BETTER THINGS.
          </span>
          <span className="hv2-philosophy-dot" />
        </div>
      </div>
    </header>
  );
}
