import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    state: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', state: '', service: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="page contact-page">
      <section className="page-header contact-header">
        <div className="page-header-bg" style={{backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000&auto=format&fit=crop')"}}></div>
        <div className="container center-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Get In <span>Touch</span>
          </motion.h1>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Info Column */}
            <motion.div 
              className="contact-info-panel"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2>Contact Information</h2>
              <p>Reach out to us to bring your next project to life. Our team is ready to assist you.</p>
              
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon"><MapPin size={24} /></div>
                  <div className="info-details">
                    <h4>Head Office</h4>
                    <p>92 Harburg Dr, Beenleigh<br/>QLD 4207, Australia</p>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon"><Phone size={24} /></div>
                  <div className="info-details">
                    <h4>Call Us</h4>
                    <a href="tel:+61738049500">+61 7 3804 9500</a>
                  </div>
                </div>
                
                <div className="info-card">
                  <div className="info-icon"><Mail size={24} /></div>
                  <div className="info-details">
                    <h4>Email Us</h4>
                    <a href="mailto:info@ingramsfitout.com.au">info@ingramsfitout.com.au</a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form Column */}
            <motion.div 
              className="contact-form-panel"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2>Send us a message</h2>
              <form onSubmit={handleSubmit} className="custom-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label>Company Name</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>State *</label>
                    <select name="state" value={formData.state} onChange={handleChange} required>
                      <option value="">Select State...</option>
                      <option value="QLD">Queensland (QLD)</option>
                      <option value="NSW">New South Wales (NSW)</option>
                      <option value="VIC">Victoria (VIC)</option>
                      <option value="WA">Western Australia (WA)</option>
                      <option value="SA">South Australia (SA)</option>
                      <option value="TAS">Tasmania (TAS)</option>
                      <option value="NT">Northern Territory (NT)</option>
                      <option value="ACT">Australian Capital Territory (ACT)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Service Type *</label>
                    <select name="service" value={formData.service} onChange={handleChange} required>
                      <option value="">Select Service...</option>
                      <option value="commercial">Commercial Construction</option>
                      <option value="residential">Residential & Joinery</option>
                      <option value="shop-fitting">Shop Fitting</option>
                      <option value="other">Other / General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="form-group full-width">
                  <label>Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : <><Send size={18} /> Send Message</>}
                </button>
                
                {submitStatus === 'success' && (
                  <motion.div 
                    className="success-msg"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    Thank you! Your message has been sent successfully.
                  </motion.div>
                )}
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
