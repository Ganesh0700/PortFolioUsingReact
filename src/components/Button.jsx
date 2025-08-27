import clsx from 'clsx';
import { motion } from 'framer-motion';

const Button = ({ children, className, variant = 'primary', ...props }) => {
  const variants = {
    primary: 'bg-primary-light text-white dark:bg-primary-dark hover:bg-primary-dark dark:hover:bg-primary-light',
    secondary: 'bg-transparent text-gray-800 border-2 border-gray-300 hover:bg-gray-100 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-700',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={clsx(
        'px-6 py-3 rounded-lg font-medium transition-colors duration-200',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;