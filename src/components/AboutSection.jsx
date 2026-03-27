import { motion } from 'framer-motion';
import './AboutSection.css';

const stats = [
  { num: '3+', label: 'Years Experience' },
  { num: '20+', label: 'Projects Delivered' },
  { num: '100%', label: 'Client Focus' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <span className="section-label">About me</span>
        <div className="about-grid">
          {/* Left: Statement */}
          <motion.div
            className="about-statement"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>
              I bridge the gap between design and engineering to build scalable, refined digital products that solve real problems.
            </p>
            <p className="about-sub">
              My approach is rooted in simplicity and performance. The best solutions are functional, meticulously detailed, and naturally intuitive.
            </p>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            className="about-stats"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
