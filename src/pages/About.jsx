import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Wrench, Shield, Award } from 'lucide-react';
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

  const values = [
    { icon: <Lightbulb size={32}/>, title: 'Innovation', desc: 'Modern techniques combined with heritage craftsmanship.' },
    { icon: <Wrench size={32}/>, title: 'Quality', desc: 'Precision fine joinery and top-tier construction materials.' },
    { icon: <Shield size={32}/>, title: 'Reliability', desc: 'Delivering on time and within budget, every single time.' },
    { icon: <Award size={32}/>, title: 'Excellence', desc: 'Award-winning service recognized by industry leaders.' },
  ];

  return (
    <div className="page about-page">
      <section className="page-header">
        <div className="page-header-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop')"}}></div>
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About <span>Ingrams</span>
          </motion.h1>
        </div>
      </section>

      <section className="section about-history">
        <div className="container">
          <div className="history-grid">
            <motion.div 
              className="history-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">Our Heritage</h2>
              <p>
                Established in 1945, Ingrams Australia has grown from a humble joinery workshop to a dominant player in the shopfitting and construction industry. For over 70 years, we have brought our clients' beautiful thoughts to reality.
              </p>
              <p>
                Our growth has moved us into the national and export market, allowing us to work with some of the largest players in the industry. With a team of highly skilled cabinet makers, craftsmen, project managers, and tradesmen, we excel in delivering premium commercial, residential, and retail spaces.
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
            
            <motion.div 
              className="history-image"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img src="https://images.unsplash.com/photo-1416339134316-0e91dc9ded92?q=80&w=1000&auto=format&fit=crop" alt="Ingrams Workshop" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section about-values section-dark">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Why Choose Us</h2>
          </div>
          <div className="values-grid">
            {values.map((val, i) => (
              <motion.div 
                className="value-card" 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="value-icon">{val.icon}</div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
