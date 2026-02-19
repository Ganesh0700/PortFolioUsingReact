import React from 'react';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import Card from './Card';
import Reveal from './Reveal';
import projects from '../data/projects';

const Projects = () => {
  return (
    <Section id="projects" className="py-20">
      <Container>
        <SectionTitle
          title="Featured Projects"
          description="Production-focused builds with refined UI interactions and full-stack functionality."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <Card
                title={project.title}
                description={project.description}
                image={project.image}
                tags={project.tags}
                liveLink={project.liveLink}
                githubLink={project.githubLink}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Projects;
