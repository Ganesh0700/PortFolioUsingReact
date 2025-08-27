import React from 'react';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import Card from './Card'; // We'll create this next
import projects from '../data/projects'; // Import the data

const Projects = () => {
  return (
    <Section id="projects">
      <Container>
        <SectionTitle 
          title="My Projects" 
          description="A selection of my recent work showcasing my skills in web development." 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
              liveLink={project.liveLink}
              githubLink={project.githubLink}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Projects;