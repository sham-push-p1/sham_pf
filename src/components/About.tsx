import type { AboutData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface AboutProps {
  data: AboutData;
}

/**
 * About section presenting academic background and core engineering interests.
 */
export function About({ data }: AboutProps) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader index="01" title="About" id="about-heading" />

        <div className="about-grid">
          <p className="about-bio">{data.bio}</p>

          <dl className="about-highlights">
            {data.highlights.map((item) => (
              <div key={item.label} className="highlight-card">
                <dt className="highlight-label">{item.label}</dt>
                <dd className="highlight-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
