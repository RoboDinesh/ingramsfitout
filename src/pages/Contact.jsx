import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out. We will get back to you shortly.');
  };

  return (
    <div className="page contact-page">
       <section className="contact-hero">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">[ GET IN TOUCH ]</span>
            <h1 className="section-title" style={{ fontSize: '4.5rem', margin: 0 }}>
              Start Your <br/>
              <span>Project</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="section contact-content">
        <div className="container">
          <div className="contact-grid">
            <motion.div 
              className="contact-info-panel"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', marginBottom: '3rem' }}>
                Let's articulate <br/> it into reality.
              </h2>
              
              <div className="info-item">
                <MapPin className="info-icon" />
                <div>
                  <h4>Head Office</h4>
                  <p>92 Harburg Dr, Beenleigh<br/>QLD 4207, Australia</p>
                </div>
              </div>

              <div className="info-item">
                <Phone className="info-icon" />
                <div>
                  <h4>Phone</h4>
                  <p>+61 7 3804 9500</p>
                </div>
              </div>

              <div className="info-item">
                <Mail className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <p>info@ingramsfitout.com.au</p>
                </div>
              </div>

              <div className="contact-social">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="https://www.instagram.com/ingramsaustralia/" target="_blank" rel="noreferrer">IG</a>
                  <a href="https://www.linkedin.com/company/ingrams-australia-pty-ltd/" target="_blank" rel="noreferrer">LI</a>
                  <a href="https://www.youtube.com/channel/UCnZRVW0VkX6XgLBuuPmKMdA" target="_blank" rel="noreferrer">YT</a>
                  <a href="https://www.facebook.com/Ingrams-Australia-PTY-LTD-100846825563476" target="_blank" rel="noreferrer">FB</a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="contact-form-panel glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="luxury-form">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Your email address" required />
                </div>
                <div className="form-group">
                  <label>Service Inquiry</label>
                  <select required>
                    <option value="">Select a service</option>
                    <option value="commercial">Commercial Fitout</option>
                    <option value="residential">Luxury Residential</option>
                    <option value="retail">Shop Fitting / Retail</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="Tell us about your project..." required></textarea>
                </div>
                <button type="submit" className="btn btn-outline" style={{ width: '100%', marginTop: '1rem' }}>
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
