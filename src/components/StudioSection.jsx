import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './StudioSection.css';

const stats = [
  { num: '3+', label: 'Years building products' },
  { num: '20+', label: 'Projects shipped' },
  { num: '3', label: 'Apps live on stores' },
];

export default function StudioSection() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="studio" className="section studio-section">
      <div className="container">
        <motion.div
          className="studio-statement"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="studio-manifesto">
            We bridge <em>design and engineering</em> to ship fast, clear products that solve real
            business problems.
          </p>
          <p className="studio-sub">
            Simple, quick, and carefully finished. The best software feels obvious the first time
            you open it.
          </p>
        </motion.div>

        <motion.div
          className="studio-stats"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <span className="stat-num mono-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>

        {time && (
          <p className="studio-location">
            Based in Imphal, India <span aria-hidden="true">/</span>{' '}
            <span className="mono-num">{time} IST</span>
          </p>
        )}
      </div>
    </section>
  );
}
