import { motion } from 'framer-motion';
import './PricingSection.css';

const plans = [
  {
    index: '01',
    name: 'Starter',
    tag: 'Static & Minimal Websites',
    price: '₹10,000',
    unit: 'fixed',
    description: 'Clean, fast, fully responsive static websites. Perfect for portfolios, landing pages, and personal branding.',
    features: [
      'Fully responsive design',
      'Up to 5 pages',
      'SEO optimised',
      'Performance-tuned',
      'Contact form integration',
      '2 rounds of revisions',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    index: '02',
    name: 'Business',
    tag: 'Small & Medium Business Apps',
    price: '₹70,000',
    unit: 'starting from',
    description: 'Full-stack web applications built for scale. Includes admin panels, authentication, database design, and API integrations.',
    features: [
      'Custom full-stack architecture',
      'Auth & dashboard system',
      'Database design & setup',
      'REST / GraphQL APIs',
      'Third-party integrations',
      'Deployment & CI/CD',
      '3 months of support',
    ],
    cta: 'Let\'s Talk',
    highlight: true,
  },
  {
    index: '03',
    name: 'Enterprise',
    tag: 'Large & Complex Projects',
    price: 'Let\'s talk',
    unit: 'negotiable',
    description: 'Custom scoped for larger businesses, SaaS platforms, and complex engineering challenges. Pricing depends on scope.',
    features: [
      'Architecture consultation',
      'Team collaboration',
      'Custom timelines',
      'Long-term engagement',
      'Priority support',
      'NDA available',
    ],
    cta: 'Request a Quote',
    highlight: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <span className="section-label">Pricing</span>

        <motion.div
          className="pricing-intro"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="pricing-headline">Transparent. Simple. Fair.</h2>
          <p className="pricing-sub">
            Every project is unique. These are starting points—reach out and let's find the right fit.
          </p>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              className={`pricing-card ${plan.highlight ? 'pricing-card--featured' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              data-cursor-hover
            >
              {plan.highlight && (
                <div className="pricing-badge">Most Popular</div>
              )}

              <div className="pricing-card-top">
                <div className="pricing-meta">
                  <span className="pricing-index">{plan.index}</span>
                  <span className="pricing-tag">{plan.tag}</span>
                </div>
                <h3 className="pricing-name">{plan.name}</h3>
              </div>

              <div className="pricing-price-block">
                <span className="pricing-unit">{plan.unit}</span>
                <span className="pricing-price">{plan.price}</span>
              </div>

              <p className="pricing-desc">{plan.description}</p>

              <ul className="pricing-features">
                {plan.features.map((f, j) => (
                  <li key={j}>
                    <span className="pricing-check">✦</span> {f}
                  </li>
                ))}
              </ul>

              <a href="#contact" className={`pricing-cta ${plan.highlight ? 'pricing-cta--primary' : ''}`}>
                {plan.cta} <span>→</span>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="pricing-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          All prices are in INR and exclusive of taxes. Payment terms are flexible — 50% upfront, 50% on delivery.
        </motion.p>
      </div>
    </section>
  );
}
