import { ArrowDownRight, Mail } from 'lucide-react';
import type { HeroData } from '../data/portfolio';

interface HeroProps {
  data: HeroData;
}

/**
 * Hero introduction section with availability status, headline, tagline, and primary CTAs.
 */
export function Hero({ data }: HeroProps) {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{data.status}</span>
        </div>

        <h1 className="hero-name">{data.name}</h1>
        <p className="hero-title">{data.title}</p>
        <p className="hero-tagline">{data.tagline}</p>

        <div className="hero-actions">
          <a href={data.primaryCta.href} className="btn btn-primary">
            <span>{data.primaryCta.label}</span>
            <ArrowDownRight size={18} aria-hidden="true" />
          </a>
          <a href={data.secondaryCta.href} className="btn btn-secondary">
            <Mail size={17} aria-hidden="true" />
            <span>{data.secondaryCta.label}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
