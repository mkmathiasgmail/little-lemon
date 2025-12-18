import React from 'react';
import PropTypes from 'prop-types';
import './Header.css';

const Header = ({ currentPage, setCurrentPage, user, onLogout }) => {
  const handleNavClick = (page) => {
    setCurrentPage(page);
  };

  const handleLogoutClick = () => {
    onLogout();
  };

  return (
    <header className="header">
      <div className="header-container">
        <button 
          className="logo" 
          onClick={() => handleNavClick('home')}
          aria-label="Little Lemon - Retour à l'accueil"
        >
          <span className="logo-icon">🍋</span>
          <span className="logo-text">LITTLE LEMON</span>
        </button>
        <nav className="nav">
          <ul className="nav-list">
            <li>
              <button 
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
                onClick={() => handleNavClick('about')}
              >
                About
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentPage === 'menu' ? 'active' : ''}`}
                onClick={() => handleNavClick('menu')}
              >
                Menu
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentPage === 'reservations' ? 'active' : ''}`}
                onClick={() => handleNavClick('reservations')}
              >
                Reservations
              </button>
            </li>
            <li>
              <button 
                className={`nav-link ${currentPage === 'order' ? 'active' : ''}`}
                onClick={() => handleNavClick('order')}
              >
                Order Online
              </button>
            </li>
            {user?.role === 'admin' && (
              <li>
                <button 
                  className={`nav-link admin-link ${currentPage === 'admin' ? 'active' : ''}`}
                  onClick={() => handleNavClick('admin')}
                >
                  Admin
                </button>
              </li>
            )}
            <li className="user-menu">
              <span className="user-welcome">Bonjour, {user?.name}</span>
              <button 
                className="logout-button"
                onClick={handleLogoutClick}
              >
                Déconnexion
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

Header.propTypes = {
  currentPage: PropTypes.string.isRequired,
  setCurrentPage: PropTypes.func.isRequired,
  user: PropTypes.object,
  onLogout: PropTypes.func.isRequired
};

export default Header;
