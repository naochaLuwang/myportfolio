import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';
import './ContactSection.css';

export default function ContactSection() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <span className="section-label">Get in Touch</span>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-headline">
            <span className="contact-eyebrow">Have a project in mind?</span>
            <h2 className="contact-cta-text">Let's build<br />something great.</h2>
          </div>

          <div className="contact-bottom">
            <a
              href="mailto:hello@somojit.dev"
              className="contact-email"
              data-cursor-hover
            >
              <span>→</span>
              <span>hello@somojit.dev</span>
            </a>
            <div className="contact-socials">
              <a href="#" className="social-link" data-cursor-hover aria-label="GitHub">
                <Github size={18} /> GitHub
              </a>
              <span className="social-sep">/</span>
              <a href="#" className="social-link" data-cursor-hover aria-label="LinkedIn">
                <Linkedin size={18} /> LinkedIn
              </a>
              <span className="social-sep">/</span>
              <a href="#" className="social-link" data-cursor-hover aria-label="Twitter">
                <Twitter size={18} /> Twitter
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="site-footer">
        <div className="container">
          <span>© 2026 Somojit Arambam</span>
          <span>Designed &amp; built with ♥</span>
        </div>
      </footer>
    </section>
  );
}
