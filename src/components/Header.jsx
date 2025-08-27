import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import useScrollSpy from '../hooks/useScrollSpy';
import { sections } from '../data/site';
import Container from './Container';
import clsx from 'clsx';

const Header = ({ toggleTheme, isDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useScrollSpy(sections.map(s => s.id));

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 py-4 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm shadow-sm transition-all duration-300">
      <Container className="flex items-center justify-between">
        {/* Logo / Name */}
        <a
          href="/"
          className="text-xl font-bold tracking-wide text-primary-light dark:text-primary-dark"
        >
          Ganesh Bramhane
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <ul className="flex space-x-6">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={(e) => handleLinkClick(e, section.id)}
                  className={clsx(
                    "relative font-medium before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-primary-light dark:before:bg-primary-dark before:transition-all before:duration-300 hover:text-primary-light dark:hover:text-primary-dark hover:before:w-full",
                    activeSection === section.id
                      ? "text-primary-light dark:text-primary-dark before:w-full"
                      : "text-secondary-light dark:text-secondary-dark"
                  )}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>

        {/* Mobile Nav Buttons */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-md text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-all"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-700 shadow-lg"
          >
            <ul className="flex flex-col items-center py-4 space-y-4">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => handleLinkClick(e, section.id)}
                    className={clsx(
                      "font-medium text-lg px-4 py-2 rounded-md transition-colors",
                      activeSection === section.id
                        ? "text-primary-light dark:text-primary-dark bg-gray-100 dark:bg-gray-800"
                        : "text-secondary-light dark:text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-800"
                    )}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
