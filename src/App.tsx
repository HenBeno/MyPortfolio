import { useEffect, lazy, Suspense } from 'react';
import './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CursorSpotlight from './components/CursorSpotlight';
import ImpactMetrics from './components/ImpactMetrics';
import CommandPalette from './components/CommandPalette';
import RecruiterBar from './components/RecruiterBar';
import { useRTL } from './hooks/useRTL';

const PipelineVisual = lazy(() => import('./components/PipelineVisual'));
const About = lazy(() => import('./components/About'));
const DayInLife = lazy(() => import('./components/DayInLife'));
const AiFocus = lazy(() => import('./components/AiFocus'));
const Experience = lazy(() => import('./components/Experience'));
const Education = lazy(() => import('./components/Education'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  const { isRTL } = useRTL();

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className={`min-h-screen bg-dark-bg text-dark-text ${isRTL ? 'rtl' : 'ltr'}`}>
      <CursorSpotlight />
      <CommandPalette />
      <RecruiterBar />
      <Navbar />
      <main>
        <Hero />
        <ImpactMetrics />
        <Suspense fallback={null}>
          <PipelineVisual />
        </Suspense>
        <Suspense fallback={<div className="h-screen" />}>
          <About />
          <DayInLife />
          <AiFocus />
          <Experience />
          <Education />
          <Skills />
          <Projects />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
