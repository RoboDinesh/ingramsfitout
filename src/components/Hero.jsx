import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <div className="hero-grid">
          <motion.div 
            className="hero-text-block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} // smooth luxurious ease
          >
            <motion.span 
              className="hero-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              [ A Vision of Inspired Fitouts ]
            </motion.span>
            
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Crafting <br/>
              <span>Excellence</span> <br/>
              In Every Detail.
            </motion.h1>
          </motion.div>

          <motion.div
            className="hero-bottom-text"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="hero-desc">
              Market-leading professional shop fitting and specialty retail construction. We bring your beautiful thoughts to life, from conception to completion.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <span>Scroll to Explore</span>
          <div className="hero-scroll-line"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
