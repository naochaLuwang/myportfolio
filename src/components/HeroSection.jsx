import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import './HeroSection.css';

/* ── Per-letter interactive component ── */
function InteractiveLetter({ char, index, isOutline }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouse = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // Magnetic pull toward cursor
    const dx = (e.clientX - cx) * 0.2;
    const dy = (e.clientY - cy) * 0.25;
    x.set(dx);
    y.set(dy);
  }, [x, y]);

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.span
      ref={ref}
      className={`hero-letter ${isOutline ? 'letter-outline' : ''} ${hovered ? 'letter-hovered' : ''}`}
      style={{ x: springX, y: springY, display: 'inline-block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 80, rotateX: -90 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.1 + index * 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        scale: 1.15,
        transition: { duration: 0.2 },
      }}
      data-cursor-hover
    >
      {char}
    </motion.span>
  );
}

/* ── Scramble text — cycles random chars then settles ── */
function useScrambleText(finalText, startDelay = 800) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
  const [display, setDisplay] = useState(finalText.split('').map(() => ' '));
  const [done, setDone] = useState(false);

  useEffect(() => {
    const len = finalText.length;
    let frame = 0;
    const totalFrames = len * 3;
    let intervalId;

    const timeout = setTimeout(() => {
      intervalId = setInterval(() => {
        frame++;
        const next = finalText.split('').map((ch, i) => {
          if (ch === ' ') return ' ';
          const settleAt = i * 3;
          if (frame >= settleAt) return ch;
          return chars[Math.floor(Math.random() * chars.length)];
        });
        setDisplay(next);
        if (frame >= totalFrames) {
          clearInterval(intervalId);
          setDisplay(finalText.split(''));
          setDone(true);
        }
      }, 40);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      clearInterval(intervalId);
    };
  }, [finalText, startDelay]);

  return { display, done };
}

/* ── Interactive word row ── */
function InteractiveWord({ word, isOutline, delay = 0 }) {
  const { display, done } = useScrambleText(word, delay);

  return (
    <div className="hero-name-row" style={{ perspective: '600px' }}>
      {done
        ? word.split('').map((ch, i) => (
            <InteractiveLetter key={`${ch}-${i}`} char={ch} index={i} isOutline={isOutline} />
          ))
        : display.map((ch, i) => (
            <motion.span
              key={`scramble-${i}`}
              className={`hero-letter scramble-char ${isOutline ? 'letter-outline' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.02 }}
            >
              {ch}
            </motion.span>
          ))
      }
    </div>
  );
}

/* ═══════════════════ MAIN HERO ═══════════════════ */
export default function HeroSection() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        timeZone: 'Asia/Kolkata',
      }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="hero-section">
      {/* ── Top meta bar ── */}
      <div className="hero-meta">
        <span className="hero-meta-item">BASED IN INDIA</span>
        <span className="hero-meta-item hero-time">{time} IST</span>
        <span className="hero-meta-item">AVAILABLE FOR WORK</span>
      </div>

      {/* ── Central name block ── */}
      <div className="hero-center">
        <InteractiveWord word="LUWANG" isOutline={false} delay={400} />
        <InteractiveWord word="TECH" isOutline={true} delay={800} />

        {/* Role tag */}
        <motion.div
          className="hero-role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <span>✦</span>
          <span>Full-Stack Developer</span>
          <span>✦</span>
          <span>UI/UX Enthusiast</span>
          <span>✦</span>
          <span>Problem Solver</span>
        </motion.div>
      </div>

      {/* ── Bottom bar ── */}
      <motion.div
        className="hero-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <a href="#projects" className="hero-cta" data-cursor-hover>
          <span>View Selected Work</span>
          <span className="hero-cta-arrow">↓</span>
        </a>
        <a href="#contact" className="hero-cta" data-cursor-hover>
          <span>Get in Touch</span>
          <span className="hero-cta-arrow">→</span>
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <div className="scroll-line">
        <div className="scroll-line-inner" />
      </div>
    </section>
  );
}
