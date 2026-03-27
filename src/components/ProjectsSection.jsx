import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { projects } from '../data/projects';
import './ProjectsSection.css';

export default function ProjectsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const navigate = useNavigate();
  const active = projects[activeIdx];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <span className="section-label">Selected Work</span>

        <div className="projects-split">
          {/* ── Left: project list ── */}
          <ul className="projects-list">
            {projects.map((p, i) => (
              <li
                key={p.id}
                className={`project-list-item ${i === activeIdx ? 'active' : ''}`}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => navigate(`/project/${p.id}`)}
                data-cursor-hover
              >
                <span className="pli-index">0{i + 1}</span>

                <div className="pli-body">
                  <h3 className="pli-title">{p.title}</h3>
                  <p className="pli-summary">{p.summary}</p>
                  <div className="pli-tech">
                    {p.tech.slice(0, 4).map(t => (
                      <span key={t} className="pli-pill">{t}</span>
                    ))}
                    {p.tech.length > 4 && (
                      <span className="pli-pill pli-pill--more">+{p.tech.length - 4}</span>
                    )}
                  </div>
                </div>

                <span className="pli-arrow">↗</span>
              </li>
            ))}
          </ul>

          {/* ── Right: screenshot preview ── */}
          <div className="projects-preview-wrap">
            <div className="projects-preview-sticky">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  className="preview-frame"
                  style={{ background: `linear-gradient(135deg, ${active.color} 0%, #0a0a0a 100%)` }}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0,  scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  {active.screenshot ? (
                    <img
                      src={active.screenshot}
                      alt={active.title}
                      className="preview-screenshot"
                    />
                  ) : (
                    <div className="preview-placeholder">
                      <div className="ph-grid">
                        {Array.from({ length: 15 }).map((_, i) => (
                          <div key={i} className="ph-cell" style={{ opacity: 0.03 + (i % 5) * 0.025 }} />
                        ))}
                      </div>
                      <span className="ph-label" style={{ color: active.accent }}>
                        {active.title}
                      </span>
                      <span className="ph-hint">Add screenshot in projects.js</span>
                    </div>
                  )}

                  {/* Accent bar */}
                  <div className="preview-accent-bar" style={{ background: active.accent }} />

                  {/* Bottom meta */}
                  <div className="preview-meta">
                    <span className="preview-category">{active.category}</span>
                    <span className="preview-year">{active.year}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                className="preview-open-btn"
                onClick={() => navigate(`/project/${active.id}`)}
                data-cursor-hover
              >
                <span>Open Case Study</span>
                <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
