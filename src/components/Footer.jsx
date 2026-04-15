import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
           <h2 className="footer-big-text">
             Let's build <span className="italic-accent">together.</span>
           </h2>
           <Link to="/contact" className="btn btn-outline footer-btn">
             Start a Conversation <ArrowRight size={16} style={{marginLeft: '0.5rem'}}/>
           </Link>
        </div>

        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <img 
                src="https://ingramsfitout.com.au/wp-content/uploads/2021/04/logo_black.png" 
                alt="Ingrams Fitout Logo" 
                className="footer-logo-img"
              />
            </Link>
            <p className="footer-desc">
              Shopfitting & Fine Joinery. Delivering excellence from conception to completion since 1945.
            </p>
          </div>

          <div className="footer-col-right-wrapper">
             {/* Links Col */}
            <div className="footer-col">
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-links">
                <li><Link to="/">Projects</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Contact Col */}
            <div className="footer-col">
              <h4 className="footer-heading">Contact</h4>
              <ul className="footer-contact-list">
                <li>92 Harburg Dr, Beenleigh<br/>QLD 4207, Australia</li>
                <li><a href="tel:+61738049500">+61 7 3804 9500</a></li>
                <li><a href="mailto:info@ingramsfitout.com.au">info@ingramsfitout.com.au</a></li>
              </ul>
            </div>
            
            {/* Social Col */}
            <div className="footer-col">
              <h4 className="footer-heading">Social</h4>
              <div className="footer-socials">
                <a href="https://www.instagram.com/ingramsaustralia/" target="_blank" rel="noreferrer">IG</a>
                <a href="https://www.linkedin.com/company/ingrams-australia-pty-ltd/" target="_blank" rel="noreferrer">LI</a>
                <a href="https://www.youtube.com/channel/UCnZRVW0VkX6XgLBuuPmKMdA" target="_blank" rel="noreferrer">YT</a>
                <a href="https://www.facebook.com/Ingrams-Australia-PTY-LTD-100846825563476" target="_blank" rel="noreferrer">FB</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ingrams Australia PTY LTD. All rights reserved.</p>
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
