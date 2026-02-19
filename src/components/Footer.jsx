import React from 'react';
import Container from './Container';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-8 bg-slate-100/70 dark:bg-[#0b0b0b] border-t border-slate-200 dark:border-cyan-300/15">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          &copy; {new Date().getFullYear()} Ganesh Bramhane. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/ganesh-bramhane070/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://github.com/Ganesh0700"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
          >
            <FaGithub size={24} />
          </a>
          {/* <a
            href="https://twitter.com/your-profile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
          >
            <FaTwitter size={24} />
          </a> */}
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
