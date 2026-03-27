import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';
import CustomCursor from '../components/CustomCursor';
import '../pages/ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="detail-notfound">
        <p>Project not found.</p>
        <button onClick={() => navigate('/')}>← Back home</button>
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      <div className="detail-page">

        {/* Back button */}
        <motion.button
          className="detail-back"
          onClick={() => navigate('/')}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          data-cursor-hover
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </motion.button>

        <div className="detail-container">

          {/* Header */}
          <motion.div
            className="detail-header"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="detail-meta">
              <span className="detail-category">{project.category}</span>
              <span className="detail-year">{project.year}</span>
            </div>
            <h1 className="detail-title">{project.title}</h1>
          </motion.div>

          {/* Screenshot */}
          <motion.div
            className="detail-screenshot-wrapper"
            style={{ background: `linear-gradient(135deg, ${project.color} 0%, #0a0a0a 100%)` }}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {project.screenshot ? (
              <img
                src={project.screenshot}
                alt={project.title}
                className="detail-screenshot-img"
              />
            ) : (
              <div className="detail-screenshot-placeholder">
                <div className="placeholder-rings">
                  <div className="p-ring r1" style={{ borderColor: project.accent }} />
                  <div className="p-ring r2" style={{ borderColor: project.accent }} />
                </div>
                <span className="placeholder-name" style={{ color: project.accent }}>
                  {project.title}
                </span>
                <span className="placeholder-hint">Add your screenshot in projects.js</span>
              </div>
            )}
          </motion.div>

          {/* Body: description + tech + links */}
          <motion.div
            className="detail-body"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Description */}
            <div className="detail-section">
              <span className="detail-section-label">Overview</span>
              <p className="detail-description">{project.description}</p>
            </div>

            {/* Tech stack */}
            <div className="detail-section">
              <span className="detail-section-label">Tech Stack</span>
              <div className="detail-tech-grid">
                {project.tech.map((t, i) => (
                  <motion.span
                    key={t}
                    className="detail-tech-pill"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.4 }}
                    style={{ '--accent': project.accent }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="detail-section detail-links">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="detail-link detail-link--primary" data-cursor-hover>
                <ExternalLink size={16} />
                <span>View Live Project</span>
              </a>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                className="detail-link" data-cursor-hover>
                <Github size={16} />
                <span>View Source</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
