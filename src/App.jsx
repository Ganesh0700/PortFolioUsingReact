import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import useLenis from './hooks/useLenis';
import useGsapMicroInteractions from './hooks/useGsapMicroInteractions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage from './pages/SkillsPage';
import EducationPage from './pages/EducationPage';
import ExperiencePage from './pages/ExperiencePage';
import CertificationsPage from './pages/CertificationsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

const THEME_STORAGE_KEY = 'theme';

const withPageTransition = (element) => <PageTransition>{element}</PageTransition>;

function App() {
  const location = useLocation();
  useLenis();
  useGsapMicroInteractions(location.pathname);

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }
    return 'dark';
  });

  useEffect(() => {
    const isDarkMode = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  const toggleTheme = () => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  const isDarkMode = theme === 'dark';

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300">
      <Header toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={withPageTransition(<HomePage />)} />
            <Route path="/about" element={withPageTransition(<AboutPage />)} />
            <Route path="/projects" element={withPageTransition(<ProjectsPage />)} />
            <Route path="/skills" element={withPageTransition(<SkillsPage />)} />
            <Route path="/education" element={withPageTransition(<EducationPage />)} />
            <Route path="/experience" element={withPageTransition(<ExperiencePage />)} />
            <Route path="/certifications" element={withPageTransition(<CertificationsPage />)} />
            <Route path="/contact" element={withPageTransition(<ContactPage />)} />
            <Route path="*" element={withPageTransition(<NotFoundPage />)} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
