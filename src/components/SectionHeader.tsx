interface SectionHeaderProps {
  index: string;
  title: string;
  id: string;
}

/**
 * Consistent numbered heading for each portfolio section.
 */
export function SectionHeader({ index, title, id }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      <span className="section-rule" aria-hidden="true" />
    </div>
  );
}
