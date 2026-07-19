import { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { PROJECTS } from '../data/projects';
import { KhatimStar, StarDivider } from '../components/Zellige';

// Overview strings use **bold** markers; render them without innerHTML.
function BoldText({ text }) {
  return text.split('**').map((seg, i) => (i % 2 ? <strong key={i}>{seg}</strong> : seg));
}

function List({ items }) {
  return (
    <ul className="detail-list">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}

function TechGroup({ label, items }) {
  return (
    <div className="detail-tech-group">
      <div className="detail-tech-label">{label}</div>
      <div className="detail-tags">{items.map((t) => <span key={t} className="project-badge">{t}</span>)}</div>
    </div>
  );
}

export default function ProjectDetail() {
  const { t, tp } = useLang();
  const { slug } = useParams();

  const project = useMemo(() => PROJECTS.find((p) => p.slug === slug), [slug]);

  const title = project ? `${tp(project, 'title')} — Khalil Fraj` : 'Project Not Found';
  const description = project
    ? (tp(project, 'overview') || tp(project, 'description') || '').slice(0, 160)
    : '';

  usePageMeta({
    title,
    description,
    path: project ? `/projects/${project.slug}` : undefined,
  });

  const features = useMemo(() => project && tp(project, 'features'), [project, tp]);
  const arch = useMemo(() => project && tp(project, 'architecture'), [project, tp]);
  const tech = useMemo(() => project && tp(project, 'techStack'), [project, tp]);
  const roleItems = useMemo(() => project && tp(project, 'role'), [project, tp]);
  const challengeItems = useMemo(() => project && tp(project, 'challenges'), [project, tp]);
  const resultItems = useMemo(() => project && tp(project, 'results'), [project, tp]);
  const images = useMemo(() => project && tp(project, 'images'), [project, tp]);
  const overview = useMemo(() => project && (tp(project, 'overview') || tp(project, 'description')), [project, tp]);

  useEffect(() => {
    if (!project || document.querySelector(`#jsonld-${project.slug}`)) return;

    const softwareApp = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tp(project, 'title'),
      description: (tp(project, 'overview') || tp(project, 'description') || '').slice(0, 500),
      url: `https://khalilfraj.com/projects/${project.slug}`,
      applicationCategory: project.tags?.includes('Mobile') ? 'MobileApplication' : 'WebApplication',
      operatingSystem: 'All',
    };

    const s1 = document.createElement('script');
    s1.id = `jsonld-${project.slug}`;
    s1.type = 'application/ld+json';
    s1.textContent = JSON.stringify(softwareApp);
    document.head.appendChild(s1);

    return () => {
      const el = document.getElementById(`jsonld-${project.slug}`);
      if (el) el.remove();
    };
  }, [project, tp]);

  if (!project) {
    return (
      <main id="main-content" className="container detail-empty">
        <KhatimStar size={28} className="detail-empty-star" />
        <h1>{t('detail.notfound')}</h1>
        <p>{t('detail.notfound_msg')}</p>
        <Link to="/" className="button primary">{t('detail.backhome')}</Link>
      </main>
    );
  }

  if (project.comingSoon) {
    return (
      <main id="main-content" className="container detail-empty">
        <KhatimStar size={28} className="detail-empty-star" />
        <h1>{tp(project, 'title')}</h1>
        <p className="detail-empty-lead">{t('detail.coming')}</p>
        <p className="detail-empty-dim">{t('detail.coming_msg')}</p>
        <Link to="/" className="button primary">{t('detail.back')}</Link>
      </main>
    );
  }

  return (
    <main id="main-content" className="detail">
      <div className="container detail-container">
        <Link to="/" className="button ghost detail-back">{t('detail.back')}</Link>

        <div className="detail-layout">
          <aside className="detail-side">
            <div className="detail-head tile">
              <div className="detail-monogram" aria-hidden="true">{tp(project, 'title').charAt(0)}</div>
              <div className="detail-kicker mono-label">{tp(project, 'subtitle')}</div>
              <h1 className="detail-name">{tp(project, 'title')}</h1>
              <div className="detail-tags">{project.tags.map((tag) => <span key={tag} className="project-badge">{tag}</span>)}</div>
            </div>
          </aside>

          <div className="detail-main">
            <section>
              <h2 className="detail-title">{t('detail.overview')}</h2>
              <div className="detail-text"><BoldText text={overview} /></div>
            </section>

            {features && (
              <section className="detail-section">
                <h2 className="detail-title">{t('detail.features')}</h2>
                <div className="detail-grid2">
                  {Object.entries(features).filter(([key]) => key !== 'ai' && key !== 'learning' && key !== 'gamification' && key !== 'enterprise').map(([key, items]) => (
                    <div key={key} className="tile detail-card">
                      <h3 className="detail-card-title">{t('feature.' + key) || key}</h3>
                      <List items={items} />
                    </div>
                  ))}
                </div>
                {Object.entries(features).filter(([key]) => key === 'ai' || key === 'learning' || key === 'gamification' || key === 'enterprise').map(([key, items]) => (
                  <div key={key} className="tile detail-card detail-card-wide">
                    <h3 className="detail-card-title">{t('feature.' + key) || key}</h3>
                    <List items={items} />
                  </div>
                ))}
              </section>
            )}

            {arch && (
              <section className="detail-section">
                <h2 className="detail-title">{t('detail.architecture')}</h2>
                <pre className="tile detail-arch">{arch}</pre>
              </section>
            )}

            {images && images.length > 0 && (
              <section className="detail-section">
                <h2 className="detail-title">{t('detail.gallery')}</h2>
                <div className="detail-gallery">
                  {images.map((img, i) => (
                    <figure key={i} className="tile detail-shot">
                      <img src={img.src} alt={img.alt} loading="lazy" />
                      <figcaption>{img.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {tech && (
              <section className="detail-section">
                <h2 className="detail-title">{t('detail.tech')}</h2>
                <div className="tile detail-card">
                  {Object.entries(tech).map(([label, items]) => (
                    <TechGroup key={label} label={label.charAt(0).toUpperCase() + label.slice(1)} items={items} />
                  ))}
                </div>
              </section>
            )}

            {roleItems && (
              <section className="detail-section">
                <h2 className="detail-title">{t('detail.role')}</h2>
                <div className="tile detail-card"><List items={roleItems} /></div>
              </section>
            )}

            {challengeItems && (
              <section className="detail-section">
                <h2 className="detail-title">{t('detail.challenges')}</h2>
                <div className="tile detail-card"><List items={challengeItems} /></div>
              </section>
            )}

            {resultItems && (
              <section className="detail-section">
                <h2 className="detail-title">{t('detail.results')}</h2>
                <div className="tile detail-card"><List items={resultItems} /></div>
              </section>
            )}

            <StarDivider />
          </div>
        </div>
      </div>
    </main>
  );
}
