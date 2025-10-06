import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="social-links">
          <a href="#" className="social-link" aria-label="Facebook" title="Follow us on Facebook">
            <Facebook size={24} />
          </a>
          <a href="#" className="social-link" aria-label="Twitter" title="Follow us on Twitter">
            <Twitter size={24} />
          </a>
          <a href="#" className="social-link" aria-label="Instagram" title="Follow us on Instagram">
            <Instagram size={24} />
          </a>
          <a href="#" className="social-link" aria-label="LinkedIn" title="Follow us on LinkedIn">
            <Linkedin size={24} />
          </a>
          <a href="#" className="social-link" aria-label="YouTube" title="Subscribe to our YouTube">
            <Youtube size={24} />
          </a>
          <a href="mailto:contact@edulearn.com" className="social-link" aria-label="Email" title="Send us an email">
            <Mail size={24} />
          </a>
        </div>
        <p>&copy; {currentYear} EduLearn. All rights reserved.</p>
        <p>Empowering learners worldwide with quality education.</p>
      </div>
    </footer>
  );
};

export default Footer;