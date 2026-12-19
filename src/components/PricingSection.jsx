import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { buildTiers, carePlans } from '../data/pricing';
import './PricingSection.css';

const spring = { type: 'spring', stiffness: 360, damping: 32 };

const modes = {
  build: {
    label: 'One-time build',
    hint: 'One-time project fee',
    plans: buildTiers,
    columns: 4,
  },
  care: {
    label: 'Care plans',
    hint: 'Monthly ongoing care',
    plans: carePlans,
    columns: 3,
  },
};

function PlanCard({ plan, delay = 0, onSelectPlan }) {
  return (
    <motion.article
      className={`plan-card ${plan.highlight ? 'plan-card--featured' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="plan-head">
        <div className="plan-title-row">
          <h3 className="plan-title">{plan.name}</h3>
          {plan.badge && <span className="plan-badge">{plan.badge}</span>}
        </div>
        <p className="plan-tag">{plan.tag}</p>
      </div>

      <div className="plan-price">
        <span className="plan-amount mono-num">{plan.price}</span>
        {plan.unit && <span className="plan-unit">{plan.unit}</span>}
      </div>

      <p className="plan-desc">{plan.description}</p>

      <ul className="plan-features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <Check size={15} strokeWidth={2} className="plan-check" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`btn plan-cta ${plan.highlight ? 'btn--primary' : ''}`}
        onClick={() =>
          onSelectPlan?.({
            type: plan.briefType,
            budget: plan.briefBudget,
            planName: plan.name,
          })
        }
      >
        {plan.cta}
      </button>
    </motion.article>
  );
}

export default function PricingSection({ onSelectPlan }) {
  const [mode, setMode] = useState('build');
  const current = modes[mode];

  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <h2 className="section-heading">Clear starting points.</h2>
        <p className="section-lead">
          Transparent starting prices for small businesses. Every project gets a final quote after
          a short call.
        </p>

        <div className="pricing-toolbar">
          <div className="pricing-toggle" role="tablist" aria-label="Pricing type">
            {Object.entries(modes).map(([key, m]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                className={`pricing-toggle-btn ${mode === key ? 'is-active' : ''}`}
                onClick={() => setMode(key)}
              >
                {mode === key && (
                  <motion.span
                    layoutId="pricing-mode-pill"
                    className="pricing-toggle-bg"
                    transition={spring}
                  />
                )}
                <span className="pricing-toggle-label">{m.label}</span>
              </button>
            ))}
          </div>

          <span className="pricing-hint">{current.hint}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            className={`plan-grid plan-grid--${current.columns}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {current.plans.map((plan, i) => (
              <PlanCard
                key={plan.name}
                plan={plan}
                delay={i * 0.05}
                onSelectPlan={onSelectPlan}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="pricing-alt">
          Prefer a quick chat?{' '}
          <a href="https://wa.me/918132043928" target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
