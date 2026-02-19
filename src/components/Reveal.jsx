import React from 'react';
import { motion } from 'framer-motion';

const defaultTransition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1],
};

const Reveal = ({ children, delay = 0, className }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...defaultTransition, delay }}
    >
      {children}
    </motion.div>
  );
};

export default React.memo(Reveal);
