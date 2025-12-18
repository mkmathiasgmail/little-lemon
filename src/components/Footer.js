import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Little Lemon</h3>
            <p>
              Restaurant méditerranéen familial à Chicago, 
              proposant des recettes traditionnelles avec une touche moderne.
            </p>
            <div className="social-links">
              <a href="#facebook" aria-label="Facebook">📘</a>
              <a href="#instagram" aria-label="Instagram">📷</a>
              <a href="#twitter" aria-label="Twitter">🐦</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#home">Accueil</a></li>
              <li><a href="#about">À Propos</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#reservations">Réservations</a></li>
              <li><a href="#order">Commander</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <ul className="contact-info">
              <li>📍 123 W Adams St, Chicago, IL 60603</li>
              <li>📞 (312) 555-0123</li>
              <li>✉️ info@littlelemon.com</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Horaires</h4>
            <ul className="hours-info">
              <li>Lun - Ven: 11:00 - 22:00</li>
              <li>Sam - Dim: 10:00 - 23:00</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Little Lemon. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
