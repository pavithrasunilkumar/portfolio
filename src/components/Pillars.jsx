import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];
const grid = { hidden: {}, show: { transition: { staggerChildren: 0.18 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const view = { once: true, amount: 0.2 };

function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return narrow;
}

// AI stays in slot 1 on top. Data starts beneath AI and slides to slot 2;
// Full-Stack rides beneath Data, then slides out from under it to slot 3.
const STEP = 108; // % of the card's own size (card + gap)
const PATHS = [
  [0, 0, 0],
  [-STEP, 0, 0],
  [-2 * STEP, -STEP, 0],
];

function StackCard({ index, progress, narrow, children }) {
  const path = useTransform(progress, [0, 0.5, 1], PATHS[index]);
  const x = useTransform(path, (v) => (narrow ? '0%' : `${v}%`));
  const y = useTransform(path, (v) => (narrow ? `${v}%` : '0%'));
  return (
    <motion.div
      className="glass-card pillar-card"
      whileHover={narrow ? undefined : { y: -6 }}
      style={{ x, y: narrow ? y : 0, zIndex: 3 - index, position: 'relative' }}
    >
      {children}
    </motion.div>
  );
}

export default function Pillars() {
  const gridRef = useRef(null);
  const narrow = useNarrow();
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ['start 95%', 'start 58%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: 0.5 });
  return (
    <section className="section" id="pillars">
      <div className="section-inner">
        <motion.div variants={grid} initial="hidden" whileInView="show" viewport={view}>
        <motion.p variants={fadeUp} className="eyebrow mono">WHAT I DO</motion.p>
        <motion.h2 variants={fadeUp} className="section-title">
          Three disciplines, <em>one way of thinking.</em>
        </motion.h2>
        <motion.p variants={fadeUp} className="section-lede">
          I enjoy working where AI, data science, and full-stack development come together with strong DSA and OOP
          fundamentals, to create interactive, scalable, and intuitive user experiences.
        </motion.p>
        </motion.div>

        <div className="pillars-grid" ref={gridRef}>
          <StackCard index={0} progress={progress} narrow={narrow}>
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
          </StackCard>
          <StackCard index={1} progress={progress} narrow={narrow}>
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
          </StackCard>
          <StackCard index={2} progress={progress} narrow={narrow}>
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
          </StackCard>
        </div>

        <motion.div className="stats-row" variants={fadeUp} initial="hidden" whileInView="show" viewport={view}>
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
        </motion.div>
      </div>
    </section>
  );
}
