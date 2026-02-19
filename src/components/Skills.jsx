import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import Reveal from './Reveal';
import skillBars from '../data/skillBars';

const SkillBar = ({ name, level, delay }) => {
  const rowRef = useRef(null);
  const isInView = useInView(rowRef, { once: true, amount: 0.5 });

  return (
    <div ref={rowRef} className="space-y-2">
      <div className="flex items-center justify-between text-sm sm:text-base">
        <span className="font-medium text-slate-700 dark:text-slate-100">{name}</span>
        <span className="font-semibold text-cyan-700 dark:text-cyan-300">{level}%</span>
      </div>
      <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-sky-300 shadow-[0_0_15px_rgba(0,245,255,0.45)]"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <Section id="skills" className="py-20">
      <Container>
        <SectionTitle
          title="Skills"
          description="Core technologies and engineering strengths demonstrated in real project delivery."
        />

        <Reveal>
          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
            {skillBars.map((skill, index) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={index * 0.08} />
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
};

export default Skills;
