import React from 'react';
import { motion } from 'framer-motion';
import './Accreditations.css';

const partners = [
  {
    name: 'Master Builders Queensland',
    logo: 'https://ingramsfitout.com.au/wp-content/uploads/elementor/thumbs/906-9068084_contact-us-master-builders-member-logo-q5jlwxtm8h0efw1szyb7l6cv7li94tnx7hlvw1ak4y.jpg'
  },
  {
    name: 'Cm3 Prequalification',
    logo: 'https://ingramsfitout.com.au/wp-content/uploads/elementor/thumbs/CM3_Logo-qrwnbfct8bskeab0qsnt3v1lpgc41qdktxzehis3bq.png'
  },
  {
    name: 'Advanced Safety Systems Australia',
    logo: 'https://ingramsfitout.com.au/wp-content/uploads/elementor/thumbs/ASSA-q5jlwyrgfb1ori0fugpu5o4bszdmcirnjm9ddb965y.png'
  },
  {
    name: 'Interior Fitout Association',
    logo: 'https://ingramsfitout.com.au/wp-content/uploads/elementor/thumbs/Interior_Fitout_Association-q5jlwv03nywjh25wgf3bvp2hffw5hqcq73nfg7eqeq.jpg'
  }
];

const Accreditations = () => {
  return (
    <section className="accreditations-section">
      <div className="container">
        <motion.div 
          className="accreditations-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">[ OUR PARTNERS ]</span>
          <h2>Industry Accreditations</h2>
        </motion.div>
        
        <div className="accreditations-grid">
          {partners.map((partner, index) => (
            <motion.div 
              key={partner.name}
              className="partner-logo-wrap"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <img src={partner.logo} alt={partner.name} title={partner.name} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accreditations;
