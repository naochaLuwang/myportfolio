import React, { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import dayVideo from '../assets/day-video.mp4';
import nightVideo from '../assets/night-video.mp4';
import './VideoBackground.css';

export default function VideoBackground() {
  const { scrollYProgress } = useScroll();

  // Opacity of day video goes from 1 to 0 as we scroll down
  const dayOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  // Opacity of night video goes from 0 to 1 as we scroll down
  const nightOpacity = useTransform(scrollYProgress, [0.3, 0.8], [0, 1]);

  // Slight parallax effect for the video container
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <motion.div className="video-background-wrapper" style={{ y: yParallax }}>
      <motion.div className="video-container day-video" style={{ opacity: dayOpacity }}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="bg-video"
          src={dayVideo}
        />
        <div className="video-overlay day-overlay"></div>
      </motion.div>

      <motion.div className="video-container night-video" style={{ opacity: nightOpacity }}>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="bg-video"
          src={nightVideo}
        />
        <div className="video-overlay night-overlay"></div>
      </motion.div>
    </motion.div>
  );
}
