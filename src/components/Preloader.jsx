import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './Preloader.css';

// How long the counter takes to run 0 -> 100 (ms). Total on-screen time is
// this + a short hold + the slide-away exit, landing at roughly 2.5s.
const COUNT_MS = 1800;
const HOLD_MS = 300;

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function Preloader({ onDone }) {
  const reduced = useReducedMotion();
  const [pct, setPct] = useState(0);
  const rafRef = useRef(0);
  const doneRef = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      onDone?.();
    };

    if (reduced) {
      setPct(100);
      const t = setTimeout(finish, 400);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / COUNT_MS, 1);
      setPct(Math.round(easeInOut(t) * 100));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(finish, HOLD_MS);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    // Safety net: if rAF is throttled (backgrounded tab), still move on.
    const fallback = setTimeout(finish, COUNT_MS + HOLD_MS + 1500);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(fallback);
    };
  }, [reduced, onDone]);

  // Lock body scroll while the splash is up.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const line = {
    hidden: { y: '110%' },
    show: (i) => ({
      y: '0%',
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.7, delay: 0.4 + i * 0.1, ease: [0.16, 0.84, 0.44, 1] },
    }),
  };

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{
        y: '-100%',
        transition: reduced
          ? { duration: 0 }
          : { duration: 0.6, ease: [0.65, 0, 0.15, 1] },
      }}
    >
      <div className="preloader-row">
        <span className="preloader-tag">Portfolio</span>
        <span className="preloader-counter">{pct}<span>%</span></span>
      </div>

      <div className="preloader-name">
        <div className="preloader-name-line">
          <motion.span custom={0} variants={line} initial="hidden" animate="show">
            Pavithra
          </motion.span>
        </div>
        <div className="preloader-name-line">
          <motion.span custom={1} variants={line} initial="hidden" animate="show">
            Sunilkumar
          </motion.span>
        </div>
      </div>

      <div className="preloader-foot">
        <p>Loading a small selection of work.</p>
        <div className="preloader-track">
          <div
            className="preloader-fill"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
