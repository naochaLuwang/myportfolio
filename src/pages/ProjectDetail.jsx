import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Smartphone } from 'lucide-react';
import { projects } from '../data/projects';
import './ProjectDetail.css';

const caseSections = [
  { key: 'problem', label: 'The Challenge' },
  { key: 'approach', label: 'The Approach' },
  { key: 'outcome', label: 'The Outcome' },
];

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const idx = projects.findIndex((p) => p.id === id);
  const project = idx >= 0 ? projects[idx] : null;
  const nextProject = project ? projects[(idx + 1) % projects.length] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="detail-notfound">
        <p>Project not found.</p>
        <button type="button" className="btn" onClick={() => navigate('/')}>
          Back home
        </button>
      </div>
    );
  }

  const hasLinks =
    project.liveUrl || project.playStoreUrl || project.appStoreUrl || project.githubUrl;
  const sections = caseSections.filter((s) => project[s.key]);

  return (
    <div className="detail-page">
      <button type="button" className="detail-back" onClick={() => navigate('/')}>
        <ArrowLeft size={16} strokeWidth={1.75} />
        <span>Back</span>
      </button>

      <div className="detail-container">
        <motion.div
          className="detail-header"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="detail-meta">
            <span>{project.category}</span>
            <span className="detail-sep" aria-hidden="true">/</span>
            <span>{[project.type, project.year].filter(Boolean).join(' · ')}</span>
          </div>
          <h1 className="detail-title">{project.title}</h1>
          <p className="detail-summary">{project.summary}</p>
        </motion.div>

        <motion.div
          className="detail-frame"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="detail-screenshot-wrapper">
            {project.cover ? (
              <img
                src={project.cover}
                alt={project.title}
                className="detail-screenshot-img"
              />
            ) : (
              <div className="detail-screenshot-placeholder">
                <span className="placeholder-name">{project.title}</span>
                <span className="placeholder-hint">Live web application</span>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          className="detail-body"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {sections.map((section) => (
            <div key={section.key} className="detail-section">
              <h2 className="detail-section-label">{section.label}</h2>
              <p className="detail-description">{project[section.key]}</p>
            </div>
          ))}

          {project.screenshots?.length > 0 && (
            <div className="detail-section">
              <h2 className="detail-section-label">Gallery</h2>
              <div className="detail-gallery">
                {project.screenshots.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="detail-gallery-img"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          )}

          {project.tech?.length > 0 && (
            <div className="detail-section">
              <h2 className="detail-section-label">Built with</h2>
              <div className="detail-tech-grid">
                {project.tech.map((t) => (
                  <span key={t} className="detail-tech-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.role && (
            <div className="detail-section">
              <h2 className="detail-section-label">Role</h2>
              <p className="detail-description">{project.role}</p>
            </div>
          )}

          {hasLinks && (
            <div className="detail-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <ExternalLink size={15} strokeWidth={1.75} />
                  <span>View live project</span>
                </a>
              )}
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Smartphone size={15} strokeWidth={1.75} />
                  <span>Google Play</span>
                </a>
              )}
              {project.appStoreUrl && (
                <a
                  href={project.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Smartphone size={15} strokeWidth={1.75} />
                  <span>App Store</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Github size={15} strokeWidth={1.75} />
                  <span>Source</span>
                </a>
              )}
            </div>
          )}
        </motion.div>

        {nextProject && nextProject.id !== project.id && (
          <Link to={`/project/${nextProject.id}`} className="detail-next">
            <span className="detail-next-label">Next case study</span>
            <span className="detail-next-title">
              {nextProject.title}
              <ArrowRight size={22} strokeWidth={1.75} />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
