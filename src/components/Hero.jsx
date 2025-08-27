import React from 'react';
import Section from './Section';
import Container from './Container';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <Section id="hero" className="flex items-center min-h-screen py-0">
      <Container>
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-24">
          {/* Left Content */}
          <motion.div
            className="text-center md:text-left md:w-1/2 "
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-light dark:text-primary-dark leading-tight">
              Hi, I'm Ganesh Bramhane
            </h1>
            <p className="mt-4 text-lg lg:text-xl text-secondary-light dark:text-secondary-dark max-w-xl mx-auto md:mx-0">
              A passionate **Full Stack Web Developer** specializing in the MERN stack. I build modern, responsive, and scalable web applications.
            </p>
            <motion.a
              
              href="/images/Ganesh Bramhane.pdf" // Replace with your resume link
              download
              className="mt-8 inline-block px-8 py-3 text-lg font-semibold text-white bg-primary-light dark:bg-primary-dark rounded-full shadow-lg transition-transform hover:scale-105"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              Download Resume
            </motion.a>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img 
              src="/images/me.png" // Replace with your image
              alt="Ganesh Bramhane"
              className="w-full max-w-sm rounded-full shadow-xl transition-transform hover:scale-105"
            />
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

export default Hero;