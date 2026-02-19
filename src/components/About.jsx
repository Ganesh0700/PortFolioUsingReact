import React from 'react';
import { Code2, Rocket, ShieldCheck } from 'lucide-react';
import Section from './Section';
import Container from './Container';
import Reveal from './Reveal';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Engineering',
    description: 'Reusable architecture, scalable components, and production-first implementation.',
  },
  {
    icon: Rocket,
    title: 'Performance Focused',
    description: 'Fast UI rendering, optimized assets, and smooth interactions across devices.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Delivery',
    description: 'Structured development flow with strong QA, linting, and deployment discipline.',
  },
];

const About = () => {
  return (
    <Section id="about" className="py-20">
      <Container>
        <Reveal>
          <p className="text-cyan-300 text-sm font-semibold tracking-[0.18em] uppercase">About</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Building polished products with modern frontend architecture.
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300 leading-relaxed">
            I create full-stack experiences with React, Node.js, and Tailwind, blending clean
            component systems with motion-rich UI. The focus is practical: fast loading, strong
            usability, and interfaces that feel premium without sacrificing clarity.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <article data-gsap-tilt className="glass-card rounded-2xl p-6 h-full">
                <item.icon className="h-8 w-8 text-cyan-300" />
                <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default About;
