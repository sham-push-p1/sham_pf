import { Award, ExternalLink, FileText, Trophy } from 'lucide-react';
import type { AchievementItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface AchievementsProps {
  items: AchievementItem[];
}

function getAchievementIcon(type: AchievementItem['type']) {
  switch (type) {
    case 'award':
      return <Award size={20} aria-hidden="true" />;
    case 'paper':
      return <FileText size={20} aria-hidden="true" />;
    case 'hackathon':
      return <Trophy size={20} aria-hidden="true" />;
  }
}

/**
 * Achievements section highlighting research publications, awards, and hackathons.
 */
export function Achievements({ items }: AchievementsProps) {
  return (
    <section
      id="achievements"
      className="section"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <SectionHeader
          index="04"
          title="Achievements"
          id="achievements-heading"
        />

        <ul className="achievements-list">
          {items.map((item) => (
            <li key={item.title} className="card achievement-card">
              <div className="achievement-icon">
                {getAchievementIcon(item.type)}
              </div>

              <div className="achievement-content">
                <h3 className="card-title">{item.title}</h3>
                {item.detail && <p className="achievement-detail">{item.detail}</p>}
                {item.linkUrl && (
                  <div className="card-links">
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link inline-link--accent"
                    >
                      <span>{item.linkLabel ?? 'Learn More'}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
