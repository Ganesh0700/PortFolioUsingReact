import React from 'react';
import Reveal from './Reveal';

const SectionTitle = ({ title, description }) => {
  return (
    <div className="text-center mb-10 md:mb-16">
      <Reveal>
        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.08}>
          <p className="mt-4 text-lg text-secondary-light dark:text-secondary-dark max-w-2xl mx-auto text-balance">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionTitle;
