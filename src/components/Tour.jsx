import React, { useCallback, useEffect, useRef, useState } from 'react';
import './Tour.css';

const SEEN_KEY = 'pf_tour_seen_v1';

const WELCOME_STEP = {
  id: 'welcome',
  title: 'Welcome to the portfolio 👋',
  body: "Here's a 30-second tour of how to get around, and how to use the assistant if you'd rather just ask.",
};

const DESKTOP_NAV_STEPS = [
  { id: 'home', target: '[data-tour="home"]', title: 'Home', body: 'Brings you back to the top of the page from anywhere on the site.' },
  { id: 'work', target: '[data-tour="work"]', title: 'Work', body: 'Opens the full project list, case studies included, with the AI architecture behind each build.' },
  { id: 'skills', target: '[data-tour="skills"]', title: 'Skills', body: 'Jumps to her tech stack across AI, data, and full-stack development.' },
  { id: 'journey', target: '[data-tour="journey"]', title: 'Journey', body: 'Education, certifications, and everything she has shipped so far.' },
  { id: 'blog', target: '[data-tour="blog"]', title: 'Blog', body: 'Her writing on building AI products, pulled straight from Medium.' },
  { id: 'connect', target: '[data-tour="connect"]', title: 'Connect', body: 'Email, LinkedIn, GitHub, or book a meeting directly.' },
];

const MOBILE_NAV_STEPS = [
  { id: 'menu', target: '#navToggle', title: 'Menu', body: 'Tap here to jump to Home, Work, Skills, Journey, Blog, or Connect.' },
];

const CHAT_STEP = {
  id: 'chat',
  target: '#chatFab',
  title: 'Ask the assistant',
  body: 'Stuck, or just in a hurry? This chatbot answers questions about her work and can jump you straight to the right section.',
};

const FINAL_STEP = {
  id: 'done',
  title: "That's the tour",
  body: 'Explore at your own pace, the compass icon in the nav brings this back anytime.',
};

const PADDING = 10;
const CARD_WIDTH = 304;
const EDGE_GAP = 16;

function buildSteps() {
  const isMobile = window.matchMedia('(max-width:720px)').matches;
  return [WELCOME_STEP, ...(isMobile ? MOBILE_NAV_STEPS : DESKTOP_NAV_STEPS), CHAT_STEP, FINAL_STEP];
}

export default function Tour() {
  const [open, setOpen] = useState(false);
  const [steps, setSteps] = useState([WELCOME_STEP]);
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState(null);
  const rafRef = useRef(0);

  const start = useCallback(() => {
    setSteps(buildSteps());
    setStepIndex(0);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode / storage unavailable, tour will just re-offer next visit */
    }
  }, []);

  // auto-start once, on first visit, after the page settles
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === '1';
    } catch {
      /* treat as unseen */
    }
    if (seen) return undefined;
    const t = setTimeout(start, 1100);
    return () => clearTimeout(t);
  }, [start]);

  // manual replay, triggered from the nav's compass button
  useEffect(() => {
    window.addEventListener('portfolio:start-tour', start);
    return () => window.removeEventListener('portfolio:start-tour', start);
  }, [start]);

  const step = steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  const next = useCallback(() => {
    setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  }, [steps.length]);
  const prev = useCallback(() => {
    setStepIndex((i) => Math.max(i - 1, 0));
  }, []);

  // measure + track the current target element
  useEffect(() => {
    if (!open) return undefined;

    const measure = () => {
      if (!step?.target) {
        setRect(null);
        return;
      }
      const el = document.querySelector(step.target);
      setRect(el ? el.getBoundingClientRect() : null);
    };

    measure();
    const onReflow = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(measure);
    };
    window.addEventListener('resize', onReflow);
    window.addEventListener('scroll', onReflow, true);
    return () => {
      window.removeEventListener('resize', onReflow);
      window.removeEventListener('scroll', onReflow, true);
      cancelAnimationFrame(rafRef.current);
    };
  }, [open, step]);

  // lock background scroll while the tour is up
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // the desktop nav dock normally hides its labels until hovered, keep it
  // visibly expanded for the whole tour so spotlighted items aren't invisible
  useEffect(() => {
    if (!open) return undefined;
    const dock = document.querySelector('.nav-links');
    if (!dock) return undefined;
    dock.classList.add('expanded');
    return () => dock.classList.remove('expanded');
  }, [open]);

  // keyboard control
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, next, prev]);

  if (!open || !step) return null;

  let cardStyle = {};
  let cardPos = 'center';

  if (rect) {
    const spaceBelow = window.innerHeight - rect.bottom;
    cardPos = spaceBelow > 220 ? 'below' : 'above';

    let centerX = rect.left + rect.width / 2;
    const half = CARD_WIDTH / 2;
    centerX = Math.min(Math.max(centerX, half + EDGE_GAP), window.innerWidth - half - EDGE_GAP);
    const caretX = Math.min(Math.max(rect.left + rect.width / 2 - (centerX - half), 20), CARD_WIDTH - 20);

    cardStyle = {
      left: centerX,
      ...(cardPos === 'below'
        ? { top: rect.bottom + PADDING + 14 }
        : { bottom: window.innerHeight - rect.top + PADDING + 14 }),
      transform: 'translateX(-50%)',
      '--caret-x': `${caretX}px`,
    };
  }

  const ringStyle = rect
    ? {
        top: rect.top - PADDING,
        left: rect.left - PADDING,
        width: rect.width + PADDING * 2,
        height: rect.height + PADDING * 2,
      }
    : null;

  return (
    <div className="tour-root" role="dialog" aria-modal="true" aria-label="Site tour">
      <div className={`tour-scrim ${!rect ? 'tour-scrim--solid' : ''}`} onClick={close} />
      {ringStyle && <div className="tour-ring" style={ringStyle} />}

      <div className={`tour-card tour-card--${cardPos}`} style={cardStyle}>
        <div className="tour-card-dots">
          {steps.map((s, i) => (
            <span key={s.id} className={i === stepIndex ? 'active' : i < stepIndex ? 'done' : ''} />
          ))}
        </div>
        <h4>{step.title}</h4>
        <p>{step.body}</p>
        <div className="tour-card-actions">
          <button type="button" className="tour-skip" onClick={close}>
            Skip tour
          </button>
          <div className="tour-nav-btns">
            {!isFirst && (
              <button type="button" className="tour-btn tour-btn-ghost" onClick={prev}>
                Back
              </button>
            )}
            <button type="button" className="tour-btn tour-btn-primary" onClick={isLast ? close : next}>
              {isLast ? 'Done' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
