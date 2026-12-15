import { ArrowUp } from 'lucide-react';

interface FooterProps {
  text: string;
}

/**
 * Semantic site footer with copyright and back-to-top anchor.
 */
export function Footer({ text }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-text">{text}</p>
        <a href="#top" className="footer-top-link">
          <span>Back to top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
