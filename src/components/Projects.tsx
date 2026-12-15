import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  items: ProjectItem[];
}

/**
 * Responsive grid of selected engineering projects with tech tags and external links.
 */
export function Projects({ items }: ProjectsProps) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader index="03" title="Projects" id="projects-heading" />

        <div className="projects-grid">
          {items.map((project) => (
            <article key={project.title} className="card project-card">
              <div className="project-body">
                <div className="project-header">
                  <h3 className="card-title">{project.title}</h3>
                  {project.collaboratorNote && (
                    <span className="collab-note">{project.collaboratorNote}</span>
                  )}
                </div>

                <p className="project-desc">{project.description}</p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="bullet-list bullet-list--compact">
                    {project.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="project-footer">
                <ul className="tag-list" aria-label={`Technologies used in ${project.title}`}>
                  {project.tech.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="card-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link inline-link--accent"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
