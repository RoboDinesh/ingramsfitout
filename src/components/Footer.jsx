import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section-dark">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              INGRAMS <span>FITOUT</span>
            </Link>
            <p className="footer-desc">
              Market-leading professional shop fitting and specialty retail construction company. Delivering excellence from conception to completion since 1945.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="LinkedIn">LI</a>
              <a href="#" aria-label="YouTube">YT</a>
              <a href="#" aria-label="Facebook">FB</a>
            </div>
          </div>

          {/* Links Col */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services Col */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links">
              <li><Link to="/services#commercial">Commercial</Link></li>
              <li><Link to="/services#residential">Residential</Link></li>
              <li><Link to="/services#shop-fitting">Shop Fitting</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="footer-col contact-col">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>92 Harburg Dr, Beenleigh QLD 4207, Australia</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <a href="tel:+61738049500">+61 7 3804 9500</a>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <a href="mailto:info@ingramsfitout.com.au">info@ingramsfitout.com.au</a>
              </li>
            </ul>

            <div className="newsletter">
              <h5>Subscribe to our newsletter</h5>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Email Address" required />
                <button type="submit" aria-label="Subscribe"><ArrowRight size={18} /></button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ingrams Fitout. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
