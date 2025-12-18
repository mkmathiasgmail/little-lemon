import React, { useState } from 'react';
import { register, login } from '../api';
import { handleError } from '../utils/errorHandler';
import './Auth.css';

const Auth = ({ onAuth }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      if (isLogin) {
        const response = await login(formData);
        onAuth(response.user, response.token);
      } else {
        const response = await register(formData);
        onAuth(response.user, response.token);
      }
    } catch (error) {
      const errorMessage = handleError(error, isLogin ? 'login' : 'register');
      setErrors({ general: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '', password_confirmation: '' });
    setErrors({});
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">
            <span className="logo-icon">🍋</span>
            Little Lemon
          </h1>
          <p className="auth-subtitle">
            {isLogin ? 'Connectez-vous à votre compte' : 'Créez votre compte'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Nom complet</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
                placeholder="Entrez votre nom complet"
                required
              />
              {errors.name && <span className="error-message">{errors.name[0]}</span>}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Adresse email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Entrez votre email"
              required
            />
            {errors.email && <span className="error-message">{errors.email[0]}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              placeholder="Entrez votre mot de passe"
              required
            />
            {errors.password && <span className="error-message">{errors.password[0]}</span>}
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="password_confirmation">Confirmer le mot de passe</label>
              <input
                type="password"
                id="password_confirmation"
                name="password_confirmation"
                value={formData.password_confirmation}
                onChange={handleChange}
                className={errors.password_confirmation ? 'error' : ''}
                placeholder="Confirmez votre mot de passe"
                required
              />
              {errors.password_confirmation && (
                <span className="error-message">{errors.password_confirmation[0]}</span>
              )}
            </div>
          )}

          {errors.general && (
            <div className="error-message general">{errors.general}</div>
          )}

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? (
              <span className="loading-spinner"></span>
            ) : (
              isLogin ? 'Se connecter' : "S'inscrire"
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
            <button 
              type="button" 
              onClick={toggleMode} 
              className="toggle-button"
            >
              {isLogin ? "S'inscrire" : "Se connecter"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
