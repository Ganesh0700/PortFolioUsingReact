import React from 'react';
import Container from './Container';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-8 bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-700">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-secondary-light dark:text-secondary-dark">
          &copy; {new Date().getFullYear()} Ganesh Bramhane. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://www.linkedin.com/in/ganeshbramhane" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors">
            <FaLinkedin size={24} />
          </a>
          <a href="https://github.com/ganeshbramhane" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors">
            <FaGithub size={24} />
          </a>
          <a href="https://twitter.com/your-profile" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-secondary-light dark:text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors">
            <FaTwitter size={24} />
          </a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;