import { ExternalLink, GitFork } from 'lucide-react';
import { projectsData } from '../../data/projects';

export default function Projects() {
  return (
    <div className="projects-container">
      {projectsData.map(project => (
        <div key={project.title} className="project-card">
          <div className="project-title">{project.title}</div>
          <div className="project-desc">{project.description}</div>
          <div className="project-links">
            {project.links.map(link => (
              <a
                key={link.label}
                className="project-link"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label === 'GitHub' || link.label === 'Source Code' ? (
                  <GitFork size={14} />
                ) : (
                  <ExternalLink size={14} />
                )}
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
