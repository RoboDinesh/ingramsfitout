import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { commercialProjects } from '../data/commercialProjects';
import { residentialProjects } from '../data/residentialProjects';
import { shopFittingProjects } from '../data/shopFittingProjects';
import commercialImg from '../assets/commercial-hero.png';
import heroImg from '../assets/hero-bg.png';
import './Services.css';

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page services-page">
      {/* ─── Services Hero ─── */}
      <section className="services-hero">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">[ OUR SERVICES ]</span>
            <h1 className="section-title" style={{ fontSize: '4.5rem', margin: 0 }}>
              We Don't Believe <br/>
              <span>In Impossible</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          COMMERCIAL — Full dedicated section
          ═══════════════════════════════════════════ */}
      <section className="commercial-showcase" id="commercial">
        {/* Full-width hero image with overlay text */}
        <div className="commercial-hero-img">
          <img src={commercialImg} alt="Commercial Fitout Project" />
          <div className="commercial-hero-overlay">
            <div className="container">
              <motion.div
                className="commercial-overlay-content"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="service-number-large">01</div>
                <h2>Commercial</h2>
                <p className="commercial-tagline">Design & Construct — Leaving the details to the experts.</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Full text content below */}
        <div className="commercial-text-section">
          <div className="container">
            <div className="commercial-text-grid">
              <motion.div 
                className="commercial-col-left"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <p>
                  From conception to completion…From that beautiful thought that can grow to be your future. You know your trade but can only articulate what you mean. You do not have the time nor the years of experience to take the idea from conception to completion. Ingrams has taken scratchings on a restaurant napkin and turned it into a retail outlet. Design & Construct is leaving the details to the experts. It is engaging the company that has the skills to manage the process so that concept does not get lost… ever.
                </p>
              </motion.div>

              <motion.div 
                className="commercial-col-right"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <p>
                  Construct is easy if what was said by the customer is what is heard by the tradesmen. Too many times the translation is lost and at Ingrams this thread of concept that is so important must prevail to the opening day when the pictures of the final product speak a thousand words. From a simple concept comes the best of everything. The very best of the past 50 years combined with the dizzying array of technological advances at our disposal make Ingrams the right choice, when engaging a myriad of companies just doesn't make sense.
                </p>
                <p>
                  From a million dollar office & warehousing facility in an industrial park to a muffin shop in the CBD, our services are suited to shopfitting, commercial fitouts and fine joinery. To maintain the conceptual thread is what you expect when you engage our services. We can provide the talent that ensures it never gets lost. We think it is why you should choose design and construct in the first place.
                </p>
              </motion.div>
            </div>

            {/* ─── Projects Gallery Grid ─── */}
            <div className="commercial-gallery-header">
              <span className="section-label">[ OUR WORK ]</span>
              <h3>Recent Projects</h3>
            </div>
            
            <div className="commercial-projects-grid">
              {commercialProjects.map((project, index) => (
                <motion.div 
                  key={project.slug}
                  className="project-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: (index % 4) * 0.1 }}
                >
                  <Link to={`/services/commercial/${project.slug}`} className="project-card-link">
                    <div className="project-image-wrap">
                      <img src={project.image} alt={project.title} loading="lazy" />
                      <div className="project-card-overlay">
                        <div className="project-card-info">
                          <span className="project-category">{project.location}</span>
                          <h4 className="project-card-title">{project.title}</h4>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="commercial-cta"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Link to="/contact" className="btn btn-outline">
                Discuss a Commercial Project <ArrowRight size={16} style={{marginLeft: '0.5rem'}}/>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          RESIDENTIAL
          ═══════════════════════════════════════════ */}
      <section className="service-detail-section section-light" id="residential">
        <div className="container">
          <div className="residential-showcase">
            <div className="commercial-header-content">
              <motion.div 
                className="editorial-column"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <span className="section-label" style={{ color: 'var(--dark-bg)', borderColor: 'rgba(13, 13, 13, 0.2)' }}>[ RESIDENTIAL ]</span>
                <h2 className="magazine-title" style={{ color: 'var(--dark-bg)' }}>Luxury Living.</h2>
                <p className="magazine-p drop-cap" style={{ color: '#444' }}>
                  I<span>ngrams</span> growth has moved us into the export market which allows us to work with some of the dominant players in the industry. With size and capability in the top ten per-cent of the Australian domestic market, we are committed to maintain and expand our Mission Statement of “QUALITY ON TIME!” 
                </p>
                <p className="magazine-p" style={{ color: '#444' }}>
                  Whether it’s a small one-off project that can be completed in weeks, or an international project slated to form a partnership that may take several years to accomplish, Ingram’s is committed to a close operational bond with the Customer and the Project. 
                </p>
              </motion.div>
              
              <motion.div 
                className="editorial-column"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <p className="magazine-p" style={{ color: '#444' }}>
                  This provides the focus necessary to achieve the Outcomes and Goals with consistency, dependability, and integrity. Some don’t. We do… always. Whether we operate in our own backyard, or around the world, each and every project is carefully analysed and assessed to ensure that our “QUALITY ON TIME!” credo never waivers. 
                </p>
                <p className="magazine-p" style={{ color: '#444' }}>
                  In over 50 years of continuous operation, we have never come out of a project without a successful outcome for our partners and clients. Failure to perform is simply not an option at INGRAMS.
                </p>
              </motion.div>
            </div>

            {/* ─── Residential Projects Gallery ─── */}
            <div className="commercial-gallery-header" style={{ borderColor: 'rgba(13, 13, 13, 0.1)' }}>
              <span className="section-label" style={{ color: 'var(--dark-bg)', borderColor: 'rgba(13, 13, 13, 0.2)' }}>[ PRIVATE ESTATES ]</span>
              <h3 style={{ color: 'var(--dark-bg)' }}>Residential Portfolio</h3>
            </div>
            
            <div className="commercial-projects-grid">
              {residentialProjects.map((project, index) => (
                <motion.div 
                  key={project.slug}
                  className="project-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: (index % 4) * 0.1 }}
                >
                  <Link to={`/services/residential/${project.slug}`} className="project-card-link">
                    <div className="project-image-wrap">
                      <img src={project.image} alt={project.title} loading="lazy" />
                      <div className="project-card-overlay">
                        <div className="project-card-info">
                          <span className="project-category">{project.location}</span>
                          <h4 className="project-card-title">{project.title}</h4>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="commercial-cta"
              style={{ borderColor: 'rgba(13, 13, 13, 0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Link to="/contact" className="btn btn-outline" style={{ borderColor: 'var(--dark-bg)', color: 'var(--dark-bg)' }}>
                Discuss a Residential Project <ArrowRight size={16} style={{marginLeft: '0.5rem'}}/>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SHOP FITTING
          ═══════════════════════════════════════════ */}
      <section className="service-detail-section" id="shop-fitting" style={{ background: 'var(--dark-bg)', color: 'white' }}>
        <div className="container">
          <div className="residential-showcase">
            <div className="commercial-header-content">
              <motion.div 
                className="editorial-column"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <span className="section-label" style={{ color: 'white', borderColor: 'rgba(255, 255, 255, 0.2)' }}>[ SHOP FITTING ]</span>
                <h2 className="magazine-title" style={{ color: 'white' }}>Retail Impact.</h2>
                <p className="magazine-p drop-cap" style={{ color: '#aaa' }}>
                  O<span>ne</span> of the toughest areas of the building industry is shop-fitting. We pride ourselves on our ability to bring together the skills necessary for completion with flair. Timing is everything. Bringing together the array of elements from subcontractor’s, trades services and materials that provide the maximum impact in the least time at the best price is a skill only tested veterans can attest to.
                </p>
                <p className="magazine-p" style={{ color: '#aaa' }}>
                  When planned and executed properly, the tenant enjoys the benefits of knowing the right decision was made. Downtime from trading and disruption must be minimal. 
                </p>
              </motion.div>
              
              <motion.div 
                className="editorial-column"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <p className="magazine-p" style={{ color: '#aaa' }}>
                  Ingrams understands that brand awareness, the need for proper design and a strong market presence are the essential ingredients needed to make even the small one-shop owner feel as important as the nation-wide franchiser in getting to his market and make this expensive asset perform.
                </p>
                <p className="magazine-p" style={{ color: '#aaa' }}>
                  Our shop-fitting solutions combine aesthetic excellence with commercial functionality, ensuring every square meter of your retail environment works as hard as you do.
                </p>
              </motion.div>
            </div>

            {/* ─── Shop Fitting Projects Gallery ─── */}
            <div className="commercial-gallery-header" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
              <span className="section-label" style={{ color: 'white', borderColor: 'rgba(255, 255, 255, 0.2)' }}>[ RETAIL SPACES ]</span>
              <h3 style={{ color: 'white' }}>Shop Fitting Portfolio</h3>
            </div>
            
            <div className="commercial-projects-grid">
              {shopFittingProjects.map((project, index) => (
                <motion.div 
                  key={project.slug}
                  className="project-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: (index % 4) * 0.1 }}
                >
                  <Link to={`/services/shop-fitting/${project.slug}`} className="project-card-link">
                    <div className="project-image-wrap">
                      <img src={project.image} alt={project.title} loading="lazy" />
                      <div className="project-card-overlay">
                        <div className="project-card-info">
                          <span className="project-category">{project.location}</span>
                          <h4 className="project-card-title">{project.title}</h4>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="commercial-cta"
              style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Link to="/contact" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
                Discuss a Shop Fitting Project <ArrowRight size={16} style={{marginLeft: '0.5rem'}}/>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
