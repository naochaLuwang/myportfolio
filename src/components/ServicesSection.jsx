import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { buildTiers } from '../data/pricing';
import './ServicesSection.css';

const summaries = [
  'Fast, responsive sites that put your business online and make you easy to reach.',
  'Multi-page websites with a CMS, SEO, and analytics so you can update content yourself.',
  'Accounts, dashboards, APIs, and admin panels built to run your operations.',
  'One codebase shipped to both Google Play and the App Store for Android and iOS.',
];

export default function ServicesSection({ onSelectPlan }) {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <h2 className="section-heading">What we build</h2>
        <p className="section-lead">
          Four focused scopes, from a clean landing page to a store-published mobile app.
        </p>

        <ul className="capabilities-list">
          {buildTiers.map((tier, idx) => (
            <motion.li
              key={tier.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                className="capability-row"
                onClick={() =>
                  onSelectPlan?.({
                    type: tier.briefType,
                    budget: tier.briefBudget,
                    planName: tier.name,
                  })
                }
              >
                <div className="capability-main">
                  <h3 className="capability-title">{tier.name}</h3>
                  <span className="capability-tag">{tier.tag}</span>
                </div>

                <p className="capability-desc">{summaries[idx]}</p>

                <div className="capability-price">
                  <span className="capability-from">from</span>
                  <span className="mono-num capability-amount">{tier.price}</span>
                  <ArrowUpRight size={17} strokeWidth={1.75} className="capability-arrow" aria-hidden="true" />
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
