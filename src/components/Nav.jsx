import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const SECTION_LINKS = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11l9-8 9 8" />
        <path d="M5 10v10h14V10" />
      </svg>
    ),
  },
  {
    id: 'work',
    label: 'Work',
    toProjectsPage: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
      </svg>
    ),
  },
  {
    id: 'skills',
    label: 'Skills',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 21v-7M4 10V3M12 21v-11M12 6V3M20 21v-5M20 12V3" />
        <path d="M1 14h6M9 8h6M17 16h6" />
      </svg>
    ),
  },
  {
    id: 'journey',
    label: 'Journey',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
        <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
      </svg>
    ),
  },
  {
    id: 'blog',
    label: 'Blog',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
      </svg>
    ),
  },
  {
    id: 'connect',
    label: 'Connect',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 6l-10 7L2 6" />
        <rect x="2" y="4" width="20" height="16" rx="2" />
      </svg>
    ),
  },
];

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pressAnim, setPressAnim] = useState(false);
  const navLinksRef = useRef(null);

  // One-time morph-open intro on load (desktop + motion-ok only)
  useEffect(() => {
    const el = navLinksRef.current;
    if (!el) return;
    if (window.matchMedia('(max-width:720px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const openTimer = setTimeout(() => {
      el.classList.add('expanded');
      const closeTimer = setTimeout(() => el.classList.remove('expanded'), 1700);
      return () => clearTimeout(closeTimer);
    }, 700);
    return () => clearTimeout(openTimer);
  }, []);

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id === 'home') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
      }
      return;
    }
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const handleThemeToggle = () => {
    toggleTheme();
    setPressAnim(false);
    requestAnimationFrame(() => setPressAnim(true));
  };

  return (
    <nav className="nav">
      <div className="nav-bar">
        <Link
          to="/"
          className="nav-logo"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          Pavithra<span className="dot">.</span>
        </Link>

        <div className={`nav-links ${mobileOpen ? 'open' : ''}`} id="navLinks" ref={navLinksRef}>
          <span className="nav-links-peek">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </span>

          {SECTION_LINKS.map((link) => {
            const isActive =
              (link.toProjectsPage && location.pathname.startsWith('/projects')) ||
              (link.id === 'home' && location.pathname === '/');
            if (link.toProjectsPage) {
              return (
                <Link
                  key={link.id}
                  to="/projects"
                  className={`dock-item ${isActive ? 'active' : ''}`}
                  data-tour={link.id}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="dock-icon">{link.icon}</span>
                  <span className="dock-tooltip">{link.label}</span>
                  <span className="dock-label-mobile">{link.label}</span>
                </Link>
              );
            }
            return (
              <a
                key={link.id}
                href={`/#${link.id}`}
                className={`dock-item ${isActive ? 'active' : ''}`}
                data-tour={link.id}
                onClick={(e) => handleSectionClick(e, link.id)}
              >
                <span className="dock-icon">{link.icon}</span>
                <span className="dock-tooltip">{link.label}</span>
                <span className="dock-label-mobile">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <button
            className="tour-replay-btn"
            id="tourReplay"
            aria-label="Take a tour of the site"
            onClick={() => window.dispatchEvent(new Event('portfolio:start-tour'))}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
            </svg>
          </button>
          <button
            className={`theme-toggle ${pressAnim ? 'liquid-press' : ''}`}
            id="themeToggle"
            aria-label="Toggle dark and light mode"
            onClick={handleThemeToggle}
            onAnimationEnd={() => setPressAnim(false)}
          >
            <svg id="iconSun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg id="iconMoon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          </button>
          <button
            className="nav-toggle"
            id="navToggle"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
