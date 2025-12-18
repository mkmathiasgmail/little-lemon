import React from 'react';
import PropTypes from 'prop-types';
import './SpecialCard.css';

const SpecialCard = ({ title, price, description, image }) => {
  return (
    <div className="special-card">
      <div className="card-image">
        <img src={image} alt={title} />
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{title}</h3>
          <span className="card-price">{price}</span>
        </div>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};

SpecialCard.propTypes = {
  title: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired
};

export default SpecialCard;
