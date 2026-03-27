import { motion } from 'framer-motion';
import './SkillsSection.css';

const allSkills = [
  'React', 'Next.js', 'TypeScript', 'Framer Motion', 'Three.js',
  'Node.js', 'Python', 'PostgreSQL', 'GraphQL', 'MongoDB',
  'AWS', 'Docker', 'CI/CD', 'Redis', 'Vercel',
  'TailwindCSS', 'Git', 'System Design', 'WebSockets', 'REST APIs',
];

const categories = [
  { label: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'Framer Motion', 'TailwindCSS', 'Three.js'] },
  { label: 'Backend',  skills: ['Node.js', 'Python', 'PostgreSQL', 'GraphQL', 'MongoDB', 'Redis'] },
  { label: 'DevOps & Architecture', skills: ['AWS', 'Docker', 'CI/CD', 'System Design', 'Git', 'Vercel'] },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <span className="section-label">Expertise</span>

        {/* Infinite marquee ticker */}
        <div className="skills-marquee-wrapper">
          <div className="skills-marquee">
            {[...allSkills, ...allSkills].map((s, i) => (
              <span key={i} className="marquee-item">
                <span className="marquee-dot">✦</span> {s}
              </span>
            ))}
          </div>
        </div>

        {/* Category rows */}
        <div className="skills-categories">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              className="skill-row"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="skill-cat-label">{cat.label}</span>
              <div className="skill-tags">
                {cat.skills.map(s => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
