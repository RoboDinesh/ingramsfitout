import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building, Home, ShoppingBag, CheckCircle } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    id: 'commercial',
    title: 'Commercial Construction',
    icon: <Building size={48} />,
    desc: 'From conception to completion, our commercial projects are underscored by a record of excellence and a dedication to safety and quality.',
    features: ['Office Fitouts', 'Medical Centers', 'Hospitality Venues', 'Corporate Refurbishments'],
    img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'residential',
    title: 'Residential & Joinery',
    icon: <Home size={48} />,
    desc: 'We possess the knowledge and team to carry out many types of residential construction and fine joinery. We take your dreams and turn them into a reality.',
    features: ['Custom Kitchens', 'Bespoke Bathrooms', 'Architectural Homes', 'Fine Cabinetry'],
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'shop-fitting',
    title: 'Shop Fitting',
    icon: <ShoppingBag size={48} />,
    desc: 'As a market-leading professional shop fitting and specialty retail construction company, we provide a full range of services from concept design to final construction.',
    features: ['Retail Boutiques', 'Franchise Rollouts', 'Pop-up Stores', 'Custom Displays'],
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop'
  }
];

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page services-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1541888081622-c8fb8f3a3d5f?q=80&w=2000&auto=format&fit=crop')"}}></div>
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our <span>Services</span>
          </motion.h1>
        </div>
      </section>

      {/* Services Content */}
      <section className="section services-details">
        <div className="container">
          {servicesData.map((service, index) => (
            <div className={`service-row ${index % 2 !== 0 ? 'reverse' : ''}`} id={service.id} key={service.id}>
              
              <motion.div 
                className="service-image-col"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className="service-image-wrapper">
                  <img src={service.img} alt={service.title} />
                  <div className="service-icon-badge">
                    {service.icon}
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="service-text-col"
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2>{service.title}</h2>
                <div className="divider"></div>
                <p className="service-description">{service.desc}</p>
                
                <h4 className="features-title">Area of Expertise:</h4>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>
                      <CheckCircle className="check-icon" size={20} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>

            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
