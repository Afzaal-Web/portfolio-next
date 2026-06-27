import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, projectFilters } from '../../data/projects';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from '../cards/ProjectCard';

function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filterTags.includes(activeFilter));

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label="Portfolio"
          title="Featured Projects"
          subtitle="A selection of projects showcasing my technical expertise and design capabilities"
        />

        <div className="project-filters">
          {projectFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <motion.div className="row g-4" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="col-md-6 col-lg-4"
                layout
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
