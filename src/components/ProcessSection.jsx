import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './ProcessSection.css';

const steps = [
  {
    number: '1',
    title: 'Call',
    text: 'Tell us what you need. No obligation, and we reply within 24 hours.',
  },
  {
    number: '2',
    title: 'Design',
    text: 'We map the flows and share a clean prototype for your feedback.',
  },
  {
    number: '3',
    title: 'Build',
    text: 'We engineer the site or app with maintainable components and regular demos.',
  },
  {
    number: '4',
    title: 'Launch & care',
    text: 'We handle deployment and store review, with optional monthly care.',
  },
];

export default function ProcessSection() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 0.8', 'end 0.55'],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  return (
    <section id="process" className="section process-section">
      <div className="container">
        <h2 className="section-heading">From first call to live.</h2>

        <div ref={railRef} className="process-rail">
          <div className="process-track" aria-hidden="true">
            <motion.div className="process-track-fill" style={{ scaleX }} />
          </div>

          <div className="process-grid">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="process-step"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="process-node mono-num">{step.number}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-text">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
