import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './TestimonialsSection.css';

const testimonials = [
  {
    quote: "Working with Somojit was an absolute pleasure. He delivered a pixel-perfect, high-performance web app that exceeded every expectation.",
    name: "Rajesh Kumar",
    role: "CTO, FinTech Startup",
    initials: "RK",
  },
  {
    quote: "He has a rare combination of deep technical skills and a genuine eye for design. Our platform's user engagement doubled after the redesign.",
    name: "Priya Sharma",
    role: "Product Manager, SaaS Company",
    initials: "PS",
  },
  {
    quote: "Fast, reliable, and incredibly detail-oriented. Somojit turned our complex requirements into a clean, scalable architecture in record time.",
    name: "Alex Chen",
    role: "Founder, E-Commerce Brand",
    initials: "AC",
  },
  {
    quote: "The best developer I've worked with. He doesn't just write code — he thinks about the product, the user, and the business.",
    name: "Neha Gupta",
    role: "CEO, Health Tech",
    initials: "NG",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const t = testimonials[active];

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <span className="section-label">What clients say</span>

        <div className="testimonials-layout">
          {/* Big quote */}
          <div className="testimonial-main">
            <div className="quote-mark">"</div>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active}
                className="testimonial-quote"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {t.quote}
              </motion.blockquote>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`author-${active}`}
                className="testimonial-author"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="author-avatar">{t.initials}</div>
                <div className="author-info">
                  <span className="author-name">{t.name}</span>
                  <span className="author-role">{t.role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls + indicators */}
          <div className="testimonial-controls">
            <div className="testimonial-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  data-cursor-hover
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="testimonial-nav">
              <button className="t-nav-btn" onClick={prev} data-cursor-hover aria-label="Previous">←</button>
              <span className="t-counter">{String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span>
              <button className="t-nav-btn" onClick={next} data-cursor-hover aria-label="Next">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
