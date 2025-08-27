import React from 'react';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import experience from '../data/experience';

const Experience = () => {
  return (
    <Section id="experience">
      <Container>
        <SectionTitle 
          title="Experience" 
          description="My professional work history and contributions." 
        />
        <div className="space-y-8 md:space-y-12">
          {experience.map((item) => (
            <div key={item.id} className="bg-surface-light dark:bg-surface-dark rounded-lg shadow-md p-6 transition-transform duration-300 hover:scale-[1.01]">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-primary-light dark:text-primary-dark">{item.position}</h3>
                  <p className="text-md font-medium text-secondary-light dark:text-secondary-dark">{item.company}</p>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">{item.duration}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 mt-2 text-secondary-light dark:text-secondary-dark">
                {item.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Experience;