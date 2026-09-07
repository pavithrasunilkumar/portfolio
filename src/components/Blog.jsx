import React from 'react';

export default function Blog() {
  return (
    <section className="section section--blogs" id="blog">
      <div className="marquee-strip">
        <div className="marquee-track">
          <span>Artificial Intelligence · Data Science · Full-Stack · Curiosity · Impact · </span>
          <span>Artificial Intelligence · Data Science · Full-Stack · Curiosity · Impact · </span>
        </div>
      </div>
      <div className="section-inner">
        <p className="eyebrow mono">FROM THE BLOG</p>
        <h2 className="section-title">
          Notes on building <em>intelligent products.</em>
        </h2>
        <p className="section-lede">A few things I've been thinking about while shipping AI products as a student.</p>

        <div className="blogs-grid">
          <a
            href="https://medium.com/@pavithrasunilk68/the-future-of-work-humans-ai-not-humans-vs-ai-58a3f0e34947"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card blog-card"
          >
            <div className="blog-thumb" data-topic="ai-humans">
              <img className="blog-thumb-img" src="/assets/thumbs/blog-trust.svg" alt="" />
              <span className="blog-thumb-arrow">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </span>
            </div>
            <div className="blog-card-body">
              <p className="blog-date">
                AI &amp; FUTURE OF WORK <span className="sep">·</span> JUL 2026
              </p>
              <h3>The Future of Work: Humans + AI, Not Humans vs. AI</h3>
              <p>
                Every technological revolution has brought disruption and opportunity in the same breath. The
                people who thrive are the ones who learn to work alongside AI, not against it.
              </p>
              <span className="blog-read">
                Read on Medium{' '}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </a>

          <a
            href="https://medium.com/@pavithrasunilk68/nlp-based-interview-evaluation-using-semantic-similarity-and-ai-based-proctoring-0c31ffb08578"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card blog-card"
          >
            <div className="blog-thumb" data-topic="nlp-interview">
              <img className="blog-thumb-img" src="/assets/thumbs/blog-nlp.svg" alt="" />
              <span className="blog-thumb-arrow">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </span>
            </div>
            <div className="blog-card-body">
              <p className="blog-date">
                NLP <span className="sep">·</span> APR 2026
              </p>
              <h3>NLP-Based Interview Evaluation Using Semantic Similarity and AI-Based Proctoring</h3>
              <p>
                How IntriVue scores spoken interview answers by measuring semantic meaning instead of keyword
                matching, paired with AI-based proctoring to keep assessment fair.
              </p>
              <span className="blog-read">
                Read on Medium{' '}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
