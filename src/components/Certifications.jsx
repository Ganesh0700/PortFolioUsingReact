import React from 'react';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import certifications from '../data/certifications';

const Certifications = () => {
  return (
    <Section id="certifications">
      <Container>
        <SectionTitle 
          title="Certifications" 
          description="A list of my formal certifications and qualifications." 
        />
        <div className="space-y-6">
          {certifications.map((cert) => (
            <div key={cert.id} className="bg-surface-light dark:bg-surface-dark rounded-lg shadow-md p-6 transition-transform duration-300 hover:scale-[1.01]">
              <h3 className="text-xl font-bold text-primary-light dark:text-primary-dark">{cert.title}</h3>
              <p className="text-secondary-light dark:text-secondary-dark mt-1">
                <span className="font-medium">{cert.issuer}</span> | <span className="font-mono">{cert.date}</span>
              </p>
              {cert.link && (
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mt-3 inline-block font-semibold text-primary-light dark:text-primary-dark hover:underline"
                >
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Certifications;