import React, { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Reveal() {
  const stageRef = useRef(null);
  const cursorDotRef = useRef(null);
  const maskRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const topImage = theme === 'light' ? '/assets/reveal-top-light.webp' : '/assets/reveal-top.webp';

  useEffect(() => {
    const stage = stageRef.current;
    const cursorDot = cursorDotRef.current;
    const maskEl = maskRef.current;
    if (!stage || !maskEl) return;

    const NS = 'http://www.w3.org/2000/svg';
    let holeCircle;
    const REVEAL_RADIUS = 160;

    function buildPixelMask() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      maskEl.setAttribute('maskUnits', 'userSpaceOnUse');
      maskEl.setAttribute('maskContentUnits', 'userSpaceOnUse');
      maskEl.setAttribute('x', '0');
      maskEl.setAttribute('y', '0');
      maskEl.setAttribute('width', w);
      maskEl.setAttribute('height', h);
      maskEl.innerHTML = '';

      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', 0);
      rect.setAttribute('y', 0);
      rect.setAttribute('width', w);
      rect.setAttribute('height', h);
      rect.setAttribute('fill', 'white');
      maskEl.appendChild(rect);

      holeCircle = document.createElementNS(NS, 'circle');
      holeCircle.setAttribute('cx', -9999);
      holeCircle.setAttribute('cy', -9999);
      holeCircle.setAttribute('r', 0);
      holeCircle.setAttribute('fill', 'black');
      holeCircle.setAttribute('filter', 'url(#revealTornEdge)');
      maskEl.appendChild(holeCircle);
    }

    buildPixelMask();
    window.addEventListener('resize', buildPixelMask);

    const state = { targetX: -9999, targetY: -9999, x: -9999, y: -9999, targetR: 0, r: 0 };

    function onMove(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      state.targetX = clientX - rect.left;
      state.targetY = clientY - rect.top;
      if (cursorDot) cursorDot.style.transform = `translate(${clientX}px, ${clientY}px)`;
    }

    const onMouseMove = (e) => onMove(e.clientX, e.clientY);
    const onMouseEnter = () => { state.targetR = REVEAL_RADIUS; };
    const onMouseLeave = () => { state.targetR = 0; };
    const onTouchStart = () => { state.targetR = REVEAL_RADIUS; };
    const onTouchMove = (e) => { if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY); };
    const onTouchEnd = () => { state.targetR = 0; };

    stage.addEventListener('mousemove', onMouseMove);
    stage.addEventListener('mouseenter', onMouseEnter);
    stage.addEventListener('mouseleave', onMouseLeave);
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchmove', onTouchMove, { passive: true });
    stage.addEventListener('touchend', onTouchEnd);

    function lerp(a, b, t) { return a + (b - a) * t; }

    let rafId;
    function tick() {
      state.x = lerp(state.x, state.targetX, 0.18);
      state.y = lerp(state.y, state.targetY, 0.18);
      state.r = lerp(state.r, state.targetR, 0.12);
      if (holeCircle) {
        holeCircle.setAttribute('cx', state.x);
        holeCircle.setAttribute('cy', state.y);
        holeCircle.setAttribute('r', Math.max(state.r, 0));
      }
      rafId = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      window.removeEventListener('resize', buildPixelMask);
      stage.removeEventListener('mousemove', onMouseMove);
      stage.removeEventListener('mouseenter', onMouseEnter);
      stage.removeEventListener('mouseleave', onMouseLeave);
      stage.removeEventListener('touchstart', onTouchStart);
      stage.removeEventListener('touchmove', onTouchMove);
      stage.removeEventListener('touchend', onTouchEnd);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const goToWork = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#work');
    }
  };

  return (
    <section className="reveal-section" id="tagline-cta">
      <div className="section-inner reveal-caption">
        <p className="reveal-eyebrow">FROM IDEA TO IMPACT</p>
        <h2 className="reveal-headline">
          Turning ideas <em>into life.</em>
        </h2>
      </div>

      <div className="reveal-stage" ref={stageRef}>
        <div className="reveal-layer reveal-layer-bottom" style={{ backgroundImage: "url('/assets/reveal-hidden.webp')" }} />
        <div className="reveal-layer reveal-layer-top" style={{ backgroundImage: `url('${topImage}')` }} />
        <div className="reveal-cursor-dot" ref={cursorDotRef} />
      </div>

      <svg className="reveal-defs">
        <defs>
          <filter id="revealTornEdge" x="-60%" y="-60%" width="220%" height="220%">
            <feTurbulence type="fractalNoise" baseFrequency="0.014 0.02" numOctaves="3" seed="11" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="70" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <mask id="revealMask" ref={maskRef} maskContentUnits="objectBoundingBox" maskUnits="objectBoundingBox">
            <rect x="0" y="0" width="1" height="1" fill="white" />
          </mask>
        </defs>
      </svg>

      <div className="reveal-hint-wrap">
        <a href="/#work" className="reveal-hint" onClick={goToWork}>
          <span className="reveal-hint-track">
            <span className="reveal-hint-dot"></span>
          </span>
          <span className="reveal-hint-label">Scroll to see what I've built</span>
        </a>
      </div>
    </section>
  );
}
