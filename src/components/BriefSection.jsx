import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import './BriefSection.css';

const projectTypes = ['Website', 'Web app', 'Mobile app', 'Not sure yet'];
const budgets = ['Under ₹25,000', '₹25,000 to ₹50,000', '₹50,000 to ₹1,00,000', '₹1,00,000+'];

export default function BriefSection({ selection, onSelectionChange }) {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    timeline: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const selectedType = selection?.type || '';
  const selectedBudget = selection?.budget || '';
  const selectedPlan = selection?.planName || '';

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handlePick = (field, value) => {
    onSelectionChange?.((prev) => ({
      ...prev,
      [field]: prev[field] === value ? '' : value,
      planName: field === 'type' || field === 'budget' ? '' : prev.planName,
    }));
    if (error) setError('');
    if (sent) setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedType) {
      setError('Pick a project type so we know what you want to build.');
      return;
    }
    setError('');
    setSent(true);
  };

  const handleReset = () => {
    setFields({ name: '', email: '', timeline: '', message: '' });
    onSelectionChange?.({ type: '', budget: '', planName: '' });
    setSent(false);
    setError('');
  };

  return (
    <section id="brief" className="section brief-section">
      <div className="container brief-grid">
        <div className="brief-intro">
          <h2 className="section-heading">Start your brief.</h2>
          <p className="section-lead">
            Share a few lines about the product, timeline, and budget range. We will follow up with
            a clear scope and next steps.
          </p>

          {selectedPlan && !sent && (
            <div className="brief-preset-note">
              Pre-filled for <strong>{selectedPlan}</strong>
            </div>
          )}

          <div className="brief-direct">
            <span className="brief-direct-label">Short on time?</span>
            <a
              href="https://wa.me/918132043928"
              target="_blank"
              rel="noopener noreferrer"
              className="brief-direct-link"
            >
              <span>Message us on WhatsApp</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <motion.div
          className="brief-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {sent ? (
            <div className="brief-sent" role="status">
              <CheckCircle2 size={28} strokeWidth={1.75} className="brief-sent-icon" aria-hidden="true" />
              <h3>Brief saved locally</h3>
              <p>
                Thanks, {fields.name || 'friend'}. Connect a form endpoint (Formspree, Resend, or
                Supabase) to receive submissions directly in your inbox.
              </p>
              <button type="button" className="btn" onClick={handleReset}>
                Start another brief
              </button>
            </div>
          ) : (
            <form className="brief-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="brief-name">Your name</label>
                  <input
                    id="brief-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={fields.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="brief-email">Email</label>
                  <input
                    id="brief-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={fields.email}
                    onChange={handleChange}
                    placeholder="you@business.com"
                  />
                </div>
              </div>

              <div className="field">
                <span className="field-label" id="brief-type-label">
                  Project type
                </span>
                <div className="chip-group" role="group" aria-labelledby="brief-type-label">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`chip ${selectedType === type ? 'is-selected' : ''}`}
                      aria-pressed={selectedType === type}
                      onClick={() => handlePick('type', type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <span className="field-label" id="brief-budget-label">
                  Estimated budget
                </span>
                <div className="chip-group" role="group" aria-labelledby="brief-budget-label">
                  {budgets.map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      className={`chip ${selectedBudget === budget ? 'is-selected' : ''}`}
                      aria-pressed={selectedBudget === budget}
                      onClick={() => handlePick('budget', budget)}
                    >
                      {budget}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label htmlFor="brief-timeline">Target timeline (optional)</label>
                <input
                  id="brief-timeline"
                  type="text"
                  name="timeline"
                  value={fields.timeline}
                  onChange={handleChange}
                  placeholder="e.g. Launch in 6 weeks, flexible"
                />
              </div>

              <div className="field">
                <label htmlFor="brief-message">About your project</label>
                <textarea
                  id="brief-message"
                  name="message"
                  required
                  rows="4"
                  value={fields.message}
                  onChange={handleChange}
                  placeholder="What are we building, and what should it accomplish?"
                />
              </div>

              {error && (
                <p className="brief-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn btn--primary brief-submit">
                Send brief
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
