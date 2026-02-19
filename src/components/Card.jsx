import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { BsArrowUpRight } from 'react-icons/bs';

const Card = ({ title, description, image, tags, liveLink, githubLink }) => {
  const showLiveLink = liveLink && liveLink !== '#';
  const showGithubLink = githubLink && githubLink !== '#';

  return (
    <motion.article
      data-gsap-tilt
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-2xl border border-cyan-300/20 bg-white/70 dark:bg-white/[0.04] backdrop-blur-xl p-5 shadow-[0_14px_35px_rgba(15,23,42,0.12)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.38)] hover:shadow-[0_0_35px_rgba(0,245,255,0.24)]"
    >
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={image}
          alt={title}
          className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {showLiveLink && (
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center bg-slate-900/72 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/70 bg-cyan-300/20 px-5 py-2 text-sm font-semibold text-cyan-100">
              View Project
              <BsArrowUpRight />
            </span>
          </a>
        )}
      </div>

      <div className="mt-5">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={`${title}-${tag.name}`}
            className="inline-flex items-center gap-1 rounded-full border border-slate-300/60 dark:border-cyan-300/25 bg-white/60 dark:bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
          >
            <tag.icon className={`text-sm ${tag.color}`} />
            {tag.name}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-5 text-sm font-semibold">
        {showLiveLink && (
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cyan-700 dark:text-cyan-300 hover:text-cyan-500"
          >
            Live Demo
            <BsArrowUpRight />
          </a>
        )}

        {showGithubLink && (
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-cyan-500 dark:hover:text-cyan-300"
          >
            <FaGithub />
            Source Code
          </a>
        )}
      </div>
    </motion.article>
  );
};

export default Card;
