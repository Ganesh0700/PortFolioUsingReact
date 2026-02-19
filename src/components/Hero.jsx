import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from './Section';
import Container from './Container';
import AnimatedBackground from './AnimatedBackground';
import MagneticButton from './MagneticButton';

const roles = [
  'Full Stack Web Developer',
  'MERN Engineer',
  'Frontend Motion Enthusiast',
];

const parentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const isComplete = typedText === currentRole;
    const isEmpty = typedText.length === 0;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && !isComplete) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
          return;
        }

        if (!isDeleting && isComplete) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && !isEmpty) {
          setTypedText(currentRole.slice(0, typedText.length - 1));
          return;
        }

        setIsDeleting(false);
        setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
      },
      isDeleting ? 60 : isComplete ? 1200 : 90
    );

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <Section id="hero" className="relative min-h-screen flex items-center py-24">
      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 p-5 sm:p-12 lg:p-14">
          <AnimatedBackground />
          <motion.div
            variants={parentVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 max-w-3xl"
          >
            <motion.p
              variants={childVariants}
              className="text-cyan-300 text-sm font-semibold tracking-[0.22em] uppercase"
            >
              Portfolio 2026
            </motion.p>

            <motion.h1
              variants={childVariants}
              className="mt-5 text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-white text-balance"
            >
              Ganesh Bramhane
            </motion.h1>

            <motion.div variants={childVariants} className="mt-6 text-lg sm:text-2xl text-slate-200">
              <span className="text-cyan-300">I build</span>{' '}
              <span className="font-semibold">{typedText}</span>
              <span className="ml-1 inline-block h-6 w-[2px] bg-cyan-300 align-middle animate-pulse" />
            </motion.div>

            <motion.p
              variants={childVariants}
              className="mt-6 max-w-2xl text-slate-300 text-base sm:text-lg leading-relaxed"
            >
              I design and ship clean, high-performance web applications with modern UI motion,
              robust architecture, and production-ready quality.
            </motion.p>

            <motion.div variants={childVariants} className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="/images/Ganesh Bramhane.pdf"
                download
                data-gsap-glow
                className="glow-ring bg-cyan-300 text-slate-900 border-cyan-200 hover:bg-cyan-200"
              >
                Download Resume
              </MagneticButton>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-200/60 hover:text-cyan-200"
              >
                Let&apos;s Connect
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
};

export default Hero;
