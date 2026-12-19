import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Smartphone, Globe, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './WorkSection.css';

const spring = { type: 'spring', stiffness: 360, damping: 32 };

function SpotlightRow({ project, reversed }) {
  const [viewIdx, setViewIdx] = useState(0);
  const views = project.views?.length ? project.views : [{ label: 'Preview', src: project.cover }];
  const activeView = views[viewIdx];

  return (
    <motion.article
      className={`spotlight ${reversed ? 'spotlight--reversed' : ''}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="spotlight-media">
        <div className="spotlight-frame">
          <div className="spotlight-screen">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeView.src}
                src={activeView.src}
                alt={`${project.title} ${activeView.label}`}
                loading="lazy"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>
          </div>
        </div>

        {views.length > 1 && (
          <div className="spotlight-views" role="tablist" aria-label={`${project.title} screens`}>
            {views.map((view, idx) => (
              <button
                key={view.label}
                type="button"
                role="tab"
                aria-selected={idx === viewIdx}
                className={`spotlight-view-btn ${idx === viewIdx ? 'is-active' : ''}`}
                onClick={() => setViewIdx(idx)}
              >
                {idx === viewIdx && (
                  <motion.span
                    layoutId={`view-pill-${project.id}`}
                    className="spotlight-view-bg"
                    transition={spring}
                  />
                )}
                <span className="spotlight-view-label">{view.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="spotlight-body">
        <div className="spotlight-meta">
          <span>{project.category}</span>
          <span className="meta-sep" aria-hidden="true">/</span>
          <span>{project.type}</span>
        </div>

        <h3 className="spotlight-title">{project.title}</h3>
        <p className="spotlight-summary">{project.summary}</p>

        {project.ratingMeta && (
          <div className="spotlight-proof">
            {project.rating && (
              <span className="proof-rating mono-num">
                <Star size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                {project.rating}
              </span>
            )}
            <span className="proof-text">{project.ratingMeta}</span>
          </div>
        )}

        <div className="spotlight-links">
          <Link to={`/project/${project.id}`} className="btn">
            Read case study
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </Link>

          <div className="spotlight-external">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="ext-link">
                <Globe size={14} strokeWidth={1.75} />
                <span>Live site</span>
              </a>
            )}
            {project.playStoreUrl && (
              <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer" className="ext-link">
                <Smartphone size={14} strokeWidth={1.75} />
                <span>Google Play</span>
              </a>
            )}
            {project.appStoreUrl && (
              <a href={project.appStoreUrl} target="_blank" rel="noopener noreferrer" className="ext-link">
                <Smartphone size={14} strokeWidth={1.75} />
                <span>App Store</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkSection() {
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="section work-section">
      <div className="container">
        <h2 className="section-heading">Selected work</h2>
        <p className="section-lead">
          Real storefronts, portals, and store-published apps running in production.
        </p>

        <div className="spotlights">
          {featured.map((project, idx) => (
            <SpotlightRow key={project.id} project={project} reversed={idx % 2 === 1} />
          ))}
        </div>

        {secondary.length > 0 && (
          <div className="work-archive">
            {secondary.map((project) => (
              <div key={project.id} className="archive-row">
                <div className="archive-main">
                  <h3 className="archive-title">{project.title}</h3>
                  <p className="archive-desc">{project.summary}</p>
                </div>
                <span className="archive-type">{project.type}</span>
                <div className="archive-actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-link"
                    >
                      <span>Visit site</span>
                      <ArrowUpRight size={14} strokeWidth={1.75} />
                    </a>
                  )}
                  <Link to={`/project/${project.id}`} className="ext-link ext-link--accent">
                    <span>Details</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
