import React from 'react';
import Book from './Book';

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="section-inner">
        <p className="eyebrow mono">MY JOURNEY</p>
        <h2 className="section-title">
          From curiosity <em>to impact.</em>
        </h2>
        <p className="section-lede">
          A Computer Science student who thinks like a product person, I care as much about why a feature
          should exist as how to ship it. My work lives where machine learning, thoughtful engineering, and
          real user needs overlap, and I'm happiest when a "smart" feature is invisible enough that it just
          feels like the product working properly.
        </p>

        <div className="journey-book-section journey-book-section--standalone">
          <p className="journey-book-eyebrow mono">TURN THE PAGE TO FIND OUT</p>
          <Book
            coverImage="/assets/book-cover.png"
            openedImage="/assets/opened-book.png"
            coverAlt="Closed journal, Pavithra's journey"
            openedAlt="Opened journal spread, Pavithra's journey, skills, and philosophy"
          />
        </div>
      </div>
    </section>
  );
}
