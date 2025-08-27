import React from 'react';
import { motion } from 'framer-motion';

const Chip = ({ name, icon: Icon }) => {
  return (
    <motion.div
      className="flex items-center gap-2 px-4 py-2 bg-surface-light dark:bg-surface-dark rounded-full shadow-md text-secondary-light dark:text-secondary-dark font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      {Icon && <Icon className="text-xl" />}
      <span>{name}</span>
    </motion.div>
  );
};

export default Chip;