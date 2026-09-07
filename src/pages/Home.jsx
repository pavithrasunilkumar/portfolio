import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Pillars from '../components/Pillars';
import Journey from '../components/Journey';
import Reveal from '../components/Reveal';
import FeaturedProjects from '../components/FeaturedProjects';
import Skills from '../components/Skills';
import EducationTabs from '../components/EducationTabs';
import Blog from '../components/Blog';
import Connect from '../components/Connect';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      // wait a tick for the page to render before scrolling
      const t = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => clearTimeout(t);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <Pillars />
      <Journey />
      <Reveal />
      <FeaturedProjects />
      <Skills />
      <EducationTabs />
      <Blog />
      <Connect />
    </>
  );
}
