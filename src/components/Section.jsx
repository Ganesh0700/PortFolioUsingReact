import React from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const Section = ({ id, children, className }) => {
  return (
    <motion.section
      id={id}
      className={clsx("py-12 sm:py-16 lg:py-24", className)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
};

export default Section;