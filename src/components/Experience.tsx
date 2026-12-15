import { ExternalLink } from 'lucide-react';
import type { ExperienceItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface ExperienceProps {
  items: ExperienceItem[];
}

/**
 * Chronological timeline of internships and freelance engineering work (most recent first).
 */
export function Experience({ items }: ExperienceProps) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeader index="02" title="Experience" id="experience-heading" />

        <ol className="timeline">
          {items.map((item) => (
            <li key={`${item.organization}-${item.period}`} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true" />
              <article className="card timeline-card">
                <div className="timeline-top">
                  <div>
                    <h3 className="card-title">{item.role}</h3>
                    <p className="timeline-org">{item.organization}</p>
                  </div>
                  <span className="mono-badge">{item.period}</span>
                </div>

                <ul className="bullet-list">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                {item.liveUrl && (
                  <div className="card-links">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      <span>{item.liveLabel ?? 'Live Project'}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
