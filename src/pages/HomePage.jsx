import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import Section from '../components/Section';
import Container from '../components/Container';
import Reveal from '../components/Reveal';

const quickLinks = [
  {
    title: 'Projects',
    description: 'Premium project cards with motion and interactive overlays.',
    to: '/projects',
  },
  {
    title: 'Skills',
    description: 'Animated capability bars with viewport-triggered progression.',
    to: '/skills',
  },
  {
    title: 'Contact',
    description: 'Streamlined communication form for work and collaboration.',
    to: '/contact',
  },
];

const HomePage = () => {
  return (
    <>
      <Hero />
      <About />

      <Section className="py-20">
        <Container>
          <Reveal>
            <p className="text-cyan-300 text-sm font-semibold tracking-[0.18em] uppercase">
              Core Sections
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Explore the full portfolio experience
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickLinks.map((item, index) => (
              <Reveal key={item.to} delay={index * 0.08}>
                <Link
                  to={item.to}
                  data-gsap-tilt
                  className="group block rounded-2xl glass-card p-6 transition-transform duration-300 hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(0,245,255,0.2)]"
                >
                  <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                    Open section
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
};

export default HomePage;
