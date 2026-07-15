/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ReactLenis from 'lenis/react';
import CustomCursor from './components/layout/CustomCursor';
import Home from './pages/Home';

const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Find element and scroll to it after a short delay for rendering
      const element = document.getElementById(hash.substring(1));
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'auto' });
        }, 120);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
      <Router>
        <ScrollToTop />
        <CustomCursor />
        <Suspense fallback={<div className="min-h-screen bg-bg-primary flex items-center justify-center font-display text-[24px]">CH.</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </Suspense>
      </Router>
    </ReactLenis>
  );
}
