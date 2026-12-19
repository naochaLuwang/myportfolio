import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './HeroSection.css';

const makeupStore = projects.find((p) => p.id === 'the-makeup-store-wangkhei');
const daciana = projects.find((p) => p.id === 'daciana');
const storeHrm = projects.find((p) => p.id === 'hrm-portal');

const slides = [
  {
    id: 'daciana-everyday',
    projectId: daciana.id,
    title: 'Daciana',
    subtitle: daciana.ratingMeta || daciana.type,
    image: daciana.views?.[0]?.src || daciana.cover,
    alt: 'Daciana online storefront and mobile app preview',
  },
  {
    id: 'makeup-store-hrm',
    projectId: storeHrm.id,
    title: storeHrm.shortTitle || storeHrm.title,
    subtitle: storeHrm.ratingMeta || storeHrm.type,
    image: storeHrm.cover,
    alt: 'The Makeup Store HRM sign-in screen',
  },
  {
    id: 'makeup-store-hero',
    projectId: makeupStore.id,
    title: 'The Makeup Store',
    subtitle: makeupStore.rating ? `${makeupStore.rating}★ on Play Store` : makeupStore.type,
    image: makeupStore.views?.[0]?.src || makeupStore.cover,
    alt: 'The Makeup Store Wangkhei storefront and mobile app preview',
  },
];

const spring = { type: 'spring', stiffness: 280, damping: 30, mass: 0.9 };

function getRelativeOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(1);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const centerY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const sideY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const activeSlide = slides[activeIdx];

  return (
    <section id="home" ref={sectionRef} className="hero-section">
      <div className="hero-aura" aria-hidden="true" />

      <div className="container hero-thesis">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          We design and ship apps people <em>keep.</em>
        </motion.h1>

        <motion.p
          className="hero-promise"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          Luwang Tech builds fast websites, web apps, and iOS &amp; Android apps for small
          businesses, starting at ₹10,000.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#brief" className="btn btn--primary">
            Start a project
          </a>
          <a href="#pricing" className="btn">
            See pricing
          </a>
        </motion.div>
      </div>

      <motion.div
        className="triptych-stage"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="triptych-track" role="region" aria-label="Featured shipped apps">
          {slides.map((slide, idx) => {
            const offset = getRelativeOffset(idx, activeIdx, slides.length);
            const isCenter = offset === 0;
            const translateX = offset * 76;

            return (
              <motion.div
                key={slide.id}
                className={`triptych-slot ${isCenter ? 'is-center' : 'is-side'}`}
                style={{ y: isCenter ? centerY : sideY }}
                animate={{
                  x: `${translateX}%`,
                  scale: isCenter ? 1 : 0.78,
                  opacity: isCenter ? 1 : 0.42,
                  rotateY: offset * -10,
                  zIndex: isCenter ? 3 : 1,
                }}
                transition={spring}
              >
                {isCenter ? (
                  <Link
                    to={`/project/${slide.projectId}`}
                    className="triptych-frame triptych-frame--active"
                    aria-label={`View ${slide.title} case study`}
                  >
                    <div className="triptych-screen">
                      <img src={slide.image} alt={slide.alt} />
                    </div>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="triptych-frame triptych-frame--side"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Focus ${slide.title}`}
                  >
                    <div className="triptych-screen">
                      <img src={slide.image} alt={slide.alt} />
                    </div>
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="container triptych-caption-row">
          <div className="triptych-meta">
            <span className="triptych-title">{activeSlide.title}</span>
            <span className="triptych-sub mono-num">{activeSlide.subtitle}</span>
          </div>

          <div className="triptych-controls" role="tablist" aria-label="Choose featured app preview">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`triptych-dot-btn ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                aria-label={slide.title}
              >
                {idx === activeIdx && (
                  <motion.span
                    layoutId="triptych-active-pill"
                    className="triptych-dot-pill"
                    transition={spring}
                  />
                )}
                <span className="triptych-dot-label">{slide.title}</span>
              </button>
            ))}
          </div>

          <Link to={`/project/${activeSlide.projectId}`} className="triptych-link">
            <span>Case study</span>
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </Link>
        </div>
      </motion.div>

      <div className="hero-bottom-fade" aria-hidden="true" />
    </section>
  );
}
