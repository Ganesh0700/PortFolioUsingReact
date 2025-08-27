import React from 'react';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import education from '../data/education';

const Education = () => {
  return (
    <Section id="education">
      <Container>
        <SectionTitle 
          title="Education" 
          description="My academic qualifications and learning journey." 
        />
        <div className="space-y-8 md:space-y-12">
          {education.map((item) => (
            <div key={item.id} className="bg-surface-light dark:bg-surface-dark rounded-lg shadow-md p-6 transition-transform duration-300 hover:scale-[1.01]">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-primary-light dark:text-primary-dark">{item.degree}</h3>
                  <p className="text-md font-medium text-secondary-light dark:text-secondary-dark">{item.institution}</p>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">{item.duration}</span>
              </div>
              <p className="text-secondary-light dark:text-secondary-dark mt-2">{item.details}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Education;