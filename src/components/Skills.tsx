import type { SkillGroup } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface SkillsProps {
  groups: SkillGroup[];
}

/**
 * Skills section rendering grouped technology chips.
 */
export function Skills({ groups }: SkillsProps) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader index="06" title="Skills" id="skills-heading" />

        <div className="skills-grid">
          {groups.map((group) => (
            <div key={group.category} className="card skill-group-card">
              <h3 className="skill-category">{group.category}</h3>
              <ul className="skill-chips">
                {group.items.map((skill) => (
                  <li key={skill} className="skill-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
