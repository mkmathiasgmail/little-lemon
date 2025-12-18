import React, { useState, useEffect } from 'react';
import { getProducts, createProduct } from '../api';
import { handleError } from '../utils/errorHandler';
import './OrderOnline.css';

const OrderOnline = () => {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const items = await getProducts();
      setMenuItems(items);
    } catch (error) {
      setError(handleError(error, 'fetchMenuItems'));
    }
  };

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity === 0) {
      removeFromCart(itemId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = async () => {
    if (cart.length > 0) {
      setLoading(true);
      setError('');

      try {
        // Créer une commande pour chaque article du panier
        for (const item of cart) {
          await createProduct({
            name: `Commande: ${item.name}`,
            description: `Commande en ligne - ${item.description}`,
            price: item.price * item.quantity,
            quantity: item.quantity,
            category: 'Commandes'
          });
        }

        setShowSuccess(true);
        setCart([]);
        setTimeout(() => {
          setShowSuccess(false);
        }, 5000);
      } catch (error) {
        setError(handleError(error, 'handleCheckout'));
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <section className="order-online">
      <div className="order-container">
        <div className="order-header">
          <h1 className="order-title">Commander en Ligne</h1>
          <button 
            className="cart-button"
            onClick={() => setShowCart(!showCart)}
          >
            🛒 Panier ({getTotalItems()})
          </button>
        </div>

        {showSuccess && (
          <div className="success-message">
            ✅ Commande passée avec succès! Votre commande a été enregistrée.
          </div>
        )}
        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}

        <div className="order-content">
          {menuItems.length === 0 ? (
            <div className="loading-message">
              {loading ? 'Chargement du menu...' : 'Le menu est vide'}
            </div>
          ) : (
            <div className="menu-items">
              {menuItems.map(item => (
                <div key={item.id} className="menu-item">
                  <div className="item-info">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-description">{item.description}</p>
                    <span className="item-category">{item.category}</span>
                  </div>
                  <div className="item-actions">
                    <span className="item-price">${item.price}</span>
                    <button 
                      className="add-to-cart"
                      onClick={() => addToCart(item)}
                    >
                      Ajouter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {showCart && (
            <div className="cart">
              <h2 className="cart-title">Votre Panier</h2>
              {cart.length === 0 ? (
                <p className="cart-empty">Votre panier est vide</p>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <div className="cart-item-info">
                          <h4>{item.name}</h4>
                          <span>${item.price}</span>
                        </div>
                        <div className="cart-item-controls">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="quantity-btn"
                          >
                            -
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="quantity-btn"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-summary">
                    <div className="total">
                      <span>Total:</span>
                      <span>${getTotalPrice()}</span>
                    </div>
                    <button className="checkout-button" onClick={handleCheckout} disabled={loading}>
                      {loading ? 'Commande en cours...' : 'Passer la commande'}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default OrderOnline;
