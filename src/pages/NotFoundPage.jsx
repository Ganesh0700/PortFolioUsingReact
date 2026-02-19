import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import Container from '../components/Container';
import Reveal from '../components/Reveal';

const NotFoundPage = () => {
  return (
    <Section className="min-h-[60vh] flex items-center py-24">
      <Container className="text-center">
        <Reveal>
          <div className="glass-card rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto">
            <p className="text-sm tracking-[0.2em] font-semibold text-cyan-700 dark:text-cyan-300">
              ERROR 404
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
              Page Not Found
            </h1>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              The page you requested does not exist or may have moved.
            </p>
            <Link
              to="/"
              className="mt-8 inline-block rounded-full border border-cyan-300/50 bg-cyan-300 px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-cyan-200"
            >
              Back To Home
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
};

export default NotFoundPage;
