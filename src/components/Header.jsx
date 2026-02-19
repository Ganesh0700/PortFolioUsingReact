import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import clsx from 'clsx';
import Container from './Container';

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/education', label: 'Education' },
  { to: '/experience', label: 'Experience' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/contact', label: 'Contact' },
];

const Header = ({ toggleTheme, isDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 py-4 bg-background-light/90 dark:bg-[#0d0d0d]/85 backdrop-blur-md border-b border-slate-200 dark:border-cyan-300/10 transition-all duration-300">
      <Container className="flex items-center justify-between">
        <Link
          to="/"
          className="text-xl font-bold tracking-wide text-primary-light dark:text-primary-dark"
        >
          Ganesh Bramhane
        </Link>

        <nav className="hidden lg:flex items-center space-x-3 xl:space-x-6">
          <ul className="flex space-x-4 lg:space-x-6">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  data-gsap-navlink
                  className={({ isActive }) =>
                    clsx(
                      'relative text-xs xl:text-sm font-medium before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-primary-light dark:before:bg-primary-dark before:transition-all before:duration-300 hover:text-primary-light dark:hover:text-primary-dark hover:before:w-full',
                      isActive
                        ? 'text-primary-light dark:text-primary-dark before:w-full'
                        : 'text-secondary-light dark:text-secondary-dark'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors border border-slate-300/70 dark:border-cyan-300/30"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>

        <div className="lg:hidden flex items-center space-x-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors border border-slate-300/70 dark:border-cyan-300/30"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-md text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-all"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden mt-4 bg-surface-light dark:bg-[#101114] border-t border-slate-200 dark:border-cyan-300/20 shadow-lg"
          >
            <ul className="flex flex-col items-center py-4 space-y-4">
              {navItems.map((item) => (
                <li key={`mobile-${item.to}`}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      clsx(
                        'font-medium text-lg px-4 py-2 rounded-md transition-colors',
                        isActive
                          ? 'text-primary-light dark:text-primary-dark bg-gray-100 dark:bg-gray-800'
                          : 'text-secondary-light dark:text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-800'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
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
