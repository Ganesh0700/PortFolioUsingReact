import React from 'react';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import Chip from './Chip';
import skills from '../data/skills';

const Skills = () => {
  return (
    <Section id="skills">
      <Container>
        <SectionTitle 
          title="Skills" 
          description="A list of my core technical skills and tools." 
        />
        <div className="space-y-8">
          {skills.map((category, index) => (
            <div key={index}>
              <h3 className="text-2xl font-bold text-primary-light dark:text-primary-dark mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-4">
                {category.items.map((skill, skillIndex) => (
                  <Chip
                    key={skillIndex}
                    name={skill.name}
                    icon={skill.icon}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Skills;