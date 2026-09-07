import React, { useEffect, useRef, useState } from 'react';
import './Laptop.css';

const KEY_ROW_LENGTHS = [14, 14, 14, 10];

/**
 * <Laptop />
 * A large, CSS-3D laptop mockup — screen, hinge, and a true
 * perspective-trapezoid keyboard deck (built from real 3D rotateX,
 * not a flat image), with the portrait composited into the display
 * and a cursor-tracked tilt for depth.
 */
export default function Laptop({ photoSrc, photoAlt = '' }) {
  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const stage = stageRef.current;
    const tiltEl = tiltRef.current;
    if (!stage || !tiltEl) return;

    // Base "resting" tilt — a convincing three-quarter hero angle,
    // matching the reference's perspective even before the cursor moves.
    const REST = { rx: 3, ry: -13 };
    const MAX_OFFSET = 5; // extra degrees of tilt at the stage edges

    if (reducedMotion || isCoarsePointer) {
      tiltEl.style.transform = `rotateX(${REST.rx}deg) rotateY(${REST.ry}deg)`;
      return; // static — no continuous tracking
    }

    const state = { targetRX: REST.rx, targetRY: REST.ry, rx: REST.rx, ry: REST.ry };

    function onMove(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (clientX - cx) / (rect.width / 2);
      const dy = (clientY - cy) / (rect.height / 2);
      state.targetRY = REST.ry + Math.max(-1, Math.min(1, dx)) * MAX_OFFSET;
      state.targetRX = REST.rx - Math.max(-1, Math.min(1, dy)) * MAX_OFFSET;
    }
    function resetTarget() {
      state.targetRX = REST.rx;
      state.targetRY = REST.ry;
    }

    const onWindowMove = (e) => onMove(e.clientX, e.clientY);
    window.addEventListener('mousemove', onWindowMove, { passive: true });
    window.addEventListener('mouseleave', resetTarget);

    const lerp = (a, b, t) => a + (b - a) * t;
    let rafId;
    function tick() {
      state.rx = lerp(state.rx, state.targetRX, 0.08);
      state.ry = lerp(state.ry, state.targetRY, 0.08);
      tiltEl.style.transform = `rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(tick);
    }
    tick();

    return () => {
      window.removeEventListener('mousemove', onWindowMove);
      window.removeEventListener('mouseleave', resetTarget);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className={`lap-stage ${hovering ? 'is-hovering' : ''}`}
      ref={stageRef}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="lap-ambient" aria-hidden="true" />
      <div className="lap-reflection" aria-hidden="true">
        <div className="lap-screen" style={{ opacity: 0.6 }}>
          <div className="lap-display">
            {photoSrc && <img src={photoSrc} alt="" draggable={false} />}
          </div>
        </div>
      </div>

      <div className="lap-tilt" ref={tiltRef}>
        <div className="lap-screen">
          <div className="lap-camera" />
          <div className="lap-display">
            <div className="lap-vignette" />
            {photoSrc && <img src={photoSrc} alt={photoAlt} draggable={false} />}
          </div>
          <div className="lap-screen-glow" />
          <div className="lap-screen-edge" />
        </div>

        <div className="lap-hinge-wrap">
          <div className="lap-hinge" />
        </div>

        <div className="lap-base">
          <div className="lap-base-top">
            <div className="lap-keyboard" aria-hidden="true">
              {KEY_ROW_LENGTHS.map((count, rowIdx) => (
                <div className="lap-key-row" key={rowIdx}>
                  {Array.from({ length: count }).map((_, keyIdx) => (
                    <div className="lap-key" key={keyIdx} />
                  ))}
                </div>
              ))}
            </div>
            <div className="lap-trackpad" />
          </div>
          <div className="lap-base-front-edge" />
          <div className="lap-base-edge" />
        </div>
      </div>
    </div>
  );
}
