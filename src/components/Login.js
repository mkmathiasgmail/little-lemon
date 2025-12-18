import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
    setFormData({
      email: '',
      password: '',
      name: '',
      phone: ''
    });
  };

  return (
    <section className="login">
      <div className="login-container">
        <div className="login-content">
          <div className="login-info">
            <h1>Little Lemon</h1>
            <h2>Connexion & Inscription</h2>
            <p>
              Rejoignez notre communauté pour profiter d'avantages exclusifs, 
              commander en ligne plus rapidement et recevoir nos offres spéciales.
            </p>
            <div className="benefits">
              <div className="benefit">
                <span className="benefit-icon">🎁</span>
                <span>Offres exclusives</span>
              </div>
              <div className="benefit">
                <span className="benefit-icon">⚡</span>
                <span>Commande rapide</span>
              </div>
              <div className="benefit">
                <span className="benefit-icon">📱</span>
                <span>Suivi de commande</span>
              </div>
            </div>
          </div>
          
          <div className="login-form-container">
            {showSuccess && (
              <div className="success-message">
                ✅ {isLogin ? `Connexion réussie pour ${formData.email}` : `Inscription réussie pour ${formData.name}`}
              </div>
            )}
            <div className="form-toggle">
              <button 
                className={`toggle-btn ${isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(true)}
              >
                Connexion
              </button>
              <button 
                className={`toggle-btn ${!isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(false)}
              >
                Inscription
              </button>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="name">Nom complet*</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required={!isLogin}
                  />
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="email">Email*</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Mot de passe*</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              )}
              
              <button type="submit" className="submit-btn">
                {isLogin ? 'Se connecter' : "S'inscrire"}
              </button>
              
              {isLogin && (
                <div className="forgot-password">
                  <a href="#forgot">Mot de passe oublié?</a>
                </div>
              )}
            </form>
            
            <div className="social-login">
              <p>Ou continuer avec</p>
              <div className="social-buttons">
                <button className="social-btn google">Google</button>
                <button className="social-btn facebook">Facebook</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
