import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import detailImg from '../assets/detail.png';
import './About.css';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { number: '1945', label: 'Established' },
    { number: '500+', label: 'Projects Completed' },
    { number: '3', label: 'Generations' },
    { number: '100%', label: 'Commitment' },
  ];

  return (
    <div className="page about-page">
      <section className="about-hero">
        <div className="container">
          <motion.div 
            className="about-hero-text"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">[ OUR HERITAGE ]</span>
            <h1 className="section-title" style={{ fontSize: '4.5rem', maxWidth: '900px' }}>
              Tradition Meets <br/>
              <span>Modern Precision</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="section about-content section-light">
        <div className="container">
          <div className="about-grid">
            <motion.div 
              className="about-image-wrapper"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src={detailImg} alt="Ingrams Architecture" className="about-img" />
            </motion.div>

            <motion.div 
              className="about-text-block"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', marginBottom: '2rem' }}>
                A legacy of dominant players in the industry.
              </h2>
              <p className="about-paragraph">
                From conception to completion…From that beautiful thought that can grow to be your future. You know your trade but can only articulate what you mean. 
              </p>
              <p className="about-paragraph">
                Ingrams growth has moved us into the export market which allows us to work with some of the dominant players in the industry. With size and capability, we bring together the skills necessary for successful completion.
              </p>
              <p className="about-paragraph">
                One of the toughest areas of the building industry is shop-fitting and fine joinery. We pride ourselves on our ability to bring a record of excellence to every project we undertake.
              </p>

              <div className="stats-grid">
                {stats.map((stat, i) => (
                  <div className="stat-box" key={i}>
                    <h3>{stat.number}</h3>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
