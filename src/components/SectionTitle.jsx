import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({ title, description }) => {
  return (
    <div className="text-center mb-10 md:mb-16">
      <motion.h2
        className="text-4xl sm:text-5xl font-bold text-primary-light dark:text-primary-dark"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className="mt-4 text-lg text-secondary-light dark:text-secondary-dark max-w-2xl mx-auto"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};

export default SectionTitle;