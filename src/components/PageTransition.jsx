import React from 'react';
import { motion } from 'framer-motion';

const transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
};

const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={transition}
      className="min-h-[calc(100vh-9rem)]"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
