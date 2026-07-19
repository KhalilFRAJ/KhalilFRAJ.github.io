import { KhatimStar } from './Zellige';

export default function SectionHeader({ tag, title, titleHtml, subtitle }) {
  return (
    <div className="section-head rv">
      <div className="section-tag"><KhatimStar size={10} /> {tag}</div>
      {titleHtml ? (
        <h2 className="section-title" dangerouslySetInnerHTML={{ __html: titleHtml }} />
      ) : (
        <h2 className="section-title">{title}</h2>
      )}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
