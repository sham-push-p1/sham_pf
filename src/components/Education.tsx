import { GraduationCap } from 'lucide-react';
import type { EducationItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface EducationProps {
  items: EducationItem[];
}

/**
 * Education section presenting degree details, GPA, and relevant coursework.
 */
export function Education({ items }: EducationProps) {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader index="05" title="Education" id="education-heading" />

        <div className="education-grid">
          {items.map((item) => (
            <article key={item.degree} className="card education-card">
              <div className="education-top">
                <div className="education-icon" aria-hidden="true">
                  <GraduationCap size={20} />
                </div>
                <div className="education-meta">
                  <div className="education-badges">
                    {item.period && <span className="mono-badge">{item.period}</span>}
                    <span className="mono-badge mono-badge--accent">{item.gpa}</span>
                  </div>
                  <h3 className="card-title">{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                </div>
              </div>

              {item.coursework && item.coursework.length > 0 && (
                <div className="coursework-block">
                  <p className="coursework-label">Relevant Coursework</p>
                  <ul className="tag-list">
                    {item.coursework.map((course) => (
                      <li key={course} className="tag">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
