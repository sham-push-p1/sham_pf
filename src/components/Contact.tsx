import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import type { ContactData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

interface ContactProps {
  data: ContactData;
}

/**
 * Contact section with direct email CTA, copy-email helper, and social links.
 */
export function Contact({ data }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; mailto remains primary.
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader index="07" title="Contact" id="contact-heading" />

        <div className="card contact-card">
          <div className="contact-main">
            <h3 className="contact-heading">{data.heading}</h3>
            <p className="contact-subheading">{data.subheading}</p>

            <div className="contact-actions">
              <a href={`mailto:${data.email}`} className="btn btn-primary">
                <Mail size={17} aria-hidden="true" />
                <span>{data.ctaLabel}</span>
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${data.email}`}
              >
                {copied ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    <span>{data.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <ul className="contact-links" aria-label="Direct contact channels">
            <li>
              <a
                href={`mailto:${data.email}`}
                className="contact-link-row"
              >
                <span className="contact-link-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">{data.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={data.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <span>
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">github.com/sham-push-p1</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <span>
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">Mohammed Sham Saleem</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
