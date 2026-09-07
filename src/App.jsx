import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Preloader from './components/Preloader';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';

function ScrollToTopOnNav() {
  // Ensures a fresh page navigation (e.g. to /projects) starts at the
  // top, while Home's own hash-scroll effect still runs independently
  // for in-page anchor links.
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  const [booting, setBooting] = React.useState(true);

  return (
    <ThemeProvider>
      <AnimatePresence>
        {booting && (
          <Preloader key="preloader" onDone={() => setBooting(false)} />
        )}
      </AnimatePresence>
      <BrowserRouter>
        <ScrollToTopOnNav />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
