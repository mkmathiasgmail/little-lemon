import React, { useState } from 'react';
import { createReservation } from '../api';
import { handleError } from '../utils/errorHandler';
import './Reservations.css';

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    special_requests: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await createReservation(formData);
      setSuccess('Réservation confirmée! Nous vous enverrons une confirmation par email.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        special_requests: ''
      });
    } catch (error) {
      setError(handleError(error, 'createReservation'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="reservations">
      <div className="reservations-container">
        <h1 className="reservations-title">Réservations</h1>
        {success && (
          <div className="success-message">
            ✅ Réservation confirmée avec succès!
          </div>
        )}
        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}
        <div className="reservations-content">
          <div className="reservations-info">
            <h2>Réservez votre table</h2>
            <p>
              Little Lemon vous accueille pour une expérience culinaire méditerranéenne 
              inoubliable. Réservez votre table en quelques clics et profitez de nos 
              plats traditionnels préparés avec amour.
            </p>
            <div className="info-grid">
              <div className="info-item">
                <h3>Horaires</h3>
                <p>Lundi - Vendredi: 11:00 - 22:00</p>
                <p>Samedi - Dimanche: 10:00 - 23:00</p>
              </div>
              <div className="info-item">
                <h3>Contact</h3>
                <p>Téléphone: (312) 555-0123</p>
                <p>Email: info@littlelemon.com</p>
              </div>
            </div>
          </div>
          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nom complet*</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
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
              <label htmlFor="phone">Téléphone*</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date*</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">Heure*</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Sélectionner</option>
                  <option value="11:00">11:00</option>
                  <option value="12:00">12:00</option>
                  <option value="13:00">13:00</option>
                  <option value="14:00">14:00</option>
                  <option value="18:00">18:00</option>
                  <option value="19:00">19:00</option>
                  <option value="20:00">20:00</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="guests">Nombre de convives*</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  <option value="1">1 personne</option>
                  <option value="2">2 personnes</option>
                  <option value="3">3 personnes</option>
                  <option value="4">4 personnes</option>
                  <option value="5">5 personnes</option>
                  <option value="6">6 personnes</option>
                  <option value="7">7 personnes</option>
                  <option value="8">8 personnes</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="occasion">Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                >
                  <option value="normal">Normal</option>
                  <option value="anniversary">Anniversaire</option>
                  <option value="birthday">Fête</option>
                  <option value="business">Affaires</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="requests">Demandes spéciales</label>
              <textarea
                id="requests"
                name="special_requests"
                value={formData.special_requests}
                onChange={handleChange}
                rows="4"
                placeholder="Allergies, préférences alimentaires, etc."
              ></textarea>
            </div>
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Réservation en cours...' : 'Confirmer la réservation'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Reservations;
