import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { BsArrowUpRight } from 'react-icons/bs';
import { motion } from 'framer-motion';

const Card = ({ title, description, image, tags, liveLink, githubLink }) => {
  return (
    <motion.div 
      className="bg-surface-light dark:bg-surface-dark rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 transition-transform duration-300 hover:scale-[1.02]"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover rounded-md mb-4" />
      )}
      <h3 className="text-xl font-bold text-primary-light dark:text-primary-dark mb-2">{title}</h3>
      <p className="text-secondary-light dark:text-secondary-dark mb-4">{description}</p>
      
      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, index) => (
          <div key={index} className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 ${tag.color}`}>
            <tag.icon />
            <span>{tag.name}</span>
          </div>
        ))}
      </div>
      
      {/* Links */}
      <div className="flex items-center gap-4 mt-auto">
        {liveLink && (
          <a 
            href={liveLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1 font-semibold text-primary-light dark:text-primary-dark hover:underline"
          >
            Live Demo <BsArrowUpRight />
          </a>
        )}
        {githubLink && (
          <a 
            href={githubLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1 font-semibold text-primary-light dark:text-primary-dark hover:underline"
          >
            <FaGithub /> GitHub
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default Card;