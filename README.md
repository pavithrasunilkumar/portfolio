# Pavithra Sunilkumar — Portfolio (React)

This is the React + React Router conversion of the portfolio, built to
match the original HTML/CSS/JS site pixel-for-pixel, with the interactive
3D `<Book />` component (React + Framer Motion) added to the Journey
section.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # serve the production build locally to check it
```

## Structure

```
public/assets/            all images (photo, book pages, reveal artwork)
src/
  main.jsx                entry point
  App.jsx                 router setup (/, /projects, /projects/:slug)
  index.css               the entire site's design system (ported 1:1
                           from the original CSS — same tokens, same
                           class names, same responsive breakpoints)
  context/ThemeContext.jsx  dark/light theme, shared via React context
  data/projects.js        all project content in one place
  components/
    Nav.jsx                nav bar incl. the morph-open dock animation
    Hero.jsx                hero + liquid-glass stat stack
    Pillars.jsx             "what I do" cards
    Journey.jsx              journey section — includes <Book />
    Book/                   the reusable 3D book component
    Reveal.jsx              cursor-driven torn-paper reveal effect
    FeaturedProjects.jsx    4 featured project cards (home page)
    ProjectCard.jsx         shared card used on home + all-projects page
    Skills.jsx              skills accordion
    EducationTabs.jsx       education / certifications / activity tabs
    Blog.jsx
    Connect.jsx
    Chatbot.jsx             the on-site assistant
    Footer.jsx
    Layout.jsx              wraps every page: nav, scroll bar, chatbot, footer
  pages/
    Home.jsx                composes every home-page section
    ProjectsPage.jsx        the "all projects" page
    ProjectDetailPage.jsx   dynamic project detail page (/projects/:slug)
```

## What's identical to the original site

- Every visual: colours, spacing, typography, the liquid-glass cards,
  the interactive reveal section, the nav dock morph animation, the
  hero stat stack drop-in animation — all ported as-is via the same
  CSS file, same class names.
- All interactive behaviour: theme toggle, mobile menu, skills
  accordion, education/certs/activity tabs, project card routing, and
  the chatbot (same knowledge base, same rule-based matching).

## What's new

- **`<Book />` in the Journey section** — the same 3D opening-book
  component delivered earlier, now wired into this codebase. It sits
  below the existing journey content (nothing was removed) with a
  short "Or, prefer to read it like a book?" lead-in.
- Proper client-side routing via `react-router-dom` instead of
  separate static HTML files — `/`, `/projects`, and `/projects/:slug`
  for each project's detail page.

## Notes

- The chatbot here is the same rule-based knowledge engine as the
  original site (no external API calls, works fully offline) — it
  navigates using React Router instead of full page loads, so it's
  actually a bit snappier than the static version.
- `prefers-reduced-motion` is respected throughout: the nav dock intro,
  hero stat-stack drop-in, and the Book's 3D rotation all fall back to
  simpler transitions automatically.
