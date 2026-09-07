import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './Book.css';

/**
 * <Book />
 * A premium, reusable 3D book-opening component.
 *
 * The closed cover renders as a single flat panel. Clicking (or
 * pressing Enter/Space) rotates it open around a hinge on its own
 * left edge — the book's spine — using a real CSS 3D transform
 * (rotateY inside a perspective container), not a crossfade. The
 * fully-opened artwork is revealed underneath as the cover swings
 * out of view. Clicking again reverses the motion exactly.
 *
 * Usage:
 *   <Book
 *     coverImage="/assets/book-cover.png"
 *     openedImage="/assets/opened-book.png"
 *   />
 */
export default function Book({
  coverImage,
  openedImage,
  coverAlt = 'Closed book',
  openedAlt = 'Opened book',
  caption,
  className = '',
  defaultOpen = false,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const shouldReduceMotion = useReducedMotion();
  const isAnimatingRef = useRef(false);
  const safetyTimer = useRef(null);

  const resolvedCaption =
    typeof caption === 'function'
      ? caption(isOpen)
      : caption ?? (isOpen ? 'Click to close' : 'Click to open');

  // Guards against rapid double-clicks leaving the cover mid-rotation
  // out of sync with `isOpen`. This uses a ref rather than state for
  // the guard itself: state updates are batched by React and would
  // still read a stale value if multiple clicks land synchronously
  // (e.g. fast repeat clicks) before a re-render occurs, which would
  // let more than one toggle slip through in the same tick. A ref
  // mutates immediately, so the second click in the same tick sees
  // the guard already engaged. A timeout backstop (slightly longer
  // than the transition can ever take) guarantees this never
  // permanently locks the book if an animation callback is missed.
  const toggle = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsOpen((prev) => !prev);
    clearTimeout(safetyTimer.current);
    safetyTimer.current = setTimeout(() => {
      isAnimatingRef.current = false;
    }, 1200);
  }, []);

  useEffect(() => () => clearTimeout(safetyTimer.current), []);

  const handleKeyDown = useCallback(
    (event) => {
      const isEnter = event.key === 'Enter';
      const isSpace = event.key === ' ' || event.key === 'Spacebar' || event.code === 'Space';
      if (isEnter || isSpace) {
        event.preventDefault();
        toggle();
      }
    },
    [toggle]
  );

  const coverTransition = shouldReduceMotion
    ? { duration: 0.25, ease: 'easeInOut' }
    : { type: 'spring', stiffness: 95, damping: 19, mass: 0.9 };

  const spreadTransition = shouldReduceMotion
    ? { duration: 0.2 }
    : {
        duration: 0.55,
        ease: [0.16, 0.84, 0.44, 1],
        delay: isOpen ? 0.28 : 0,
      };

  const coverAnimate = shouldReduceMotion
    ? { opacity: isOpen ? 0 : 1 }
    : { rotateY: isOpen ? -100 : 0 };

  return (
    <div className={`pj-book-wrap ${className}`}>
      <div>
        <div className="pj-book-stage">
          <div
            className="pj-book"
            role="button"
            tabIndex={0}
            aria-pressed={isOpen}
            aria-label={isOpen ? 'Close the book' : 'Open the book'}
            onClick={toggle}
            onKeyDown={handleKeyDown}
          >
            {/* Fully-opened artwork — always mounted, revealed as the
                cover rotates out of the way. Using the attached image
                directly rather than reconstructing pages by hand. */}
            <motion.div
              className="pj-spread"
              initial={false}
              animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.985 }}
              transition={spreadTransition}
            >
              <img src={openedImage} alt={openedAlt} draggable={false} />
            </motion.div>

            {/* Front cover — hinges open around its own left edge,
                which sits exactly on the book's spine line. */}
            <motion.div
              className="pj-cover"
              style={{ transformStyle: 'preserve-3d' }}
              initial={false}
              animate={coverAnimate}
              whileHover={!isOpen ? { y: -6, rotateX: 2 } : undefined}
              transition={coverTransition}
              onAnimationComplete={() => {
                clearTimeout(safetyTimer.current);
                isAnimatingRef.current = false;
              }}
            >
              <div className="pj-cover-face">
                <img src={coverImage} alt={coverAlt} draggable={false} />
              </div>
              <div className="pj-cover-back" aria-hidden="true" />
            </motion.div>
          </div>

          <div className={`pj-book-shadow ${isOpen ? 'is-open' : ''}`} aria-hidden="true" />
        </div>

        {resolvedCaption && <p className="pj-book-caption">{resolvedCaption}</p>}
      </div>
    </div>
  );
}
