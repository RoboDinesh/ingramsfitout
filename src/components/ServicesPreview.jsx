import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import detailImg from '../assets/detail.png';
import './ServicesPreview.css';

const services = [
  {
    id: 'commercial',
    title: 'Commercial',
    desc: 'From conception to completion, underscored by a record of excellence and a dedication to safety and quality.',
    img: detailImg
  },
  {
    id: 'residential',
    title: 'Residential',
    desc: 'Knowledge and team to carry out many types of residential construction and fine joinery, making your dreams a reality.',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'shop-fitting',
    title: 'Shop Fitting',
    desc: 'Market-leading professional shop fitting and specialty retail construction company. Full range of services from concept to construction.',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const ServicesPreview = () => {
  return (
    <section className="section services-preview section-light">
      <div className="container">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="section-label">[ EXPERTISE ]</span>
            <h2 className="section-title">
              Our Core <br/> Capabilities
            </h2>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="services-header-link"
          >
             <Link to="/services" className="btn btn-primary btn-outline">
               View All Expertise <ArrowRight size={16} style={{marginLeft: '0.5rem'}}/>
             </Link>
          </motion.div>
        </div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div key={service.id} className="service-card" variants={cardVariants}>
              <div className="service-number">
                0{index + 1}
              </div>
              <div className="service-img-wrapper">
                <img src={service.img} alt={service.title} className="service-img" />
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <Link to={`/services#${service.id}`} className="service-link">
                  Learn More 
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
