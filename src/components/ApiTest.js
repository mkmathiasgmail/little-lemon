import React, { useState, useEffect } from 'react';
import { testConnection, getProducts, createProduct } from '../api';

const ApiTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('En attente...');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: ''
  });

  useEffect(() => {
    testBackendConnection();
  }, []);

  const testBackendConnection = async () => {
    try {
      setLoading(true);
      const result = await testConnection();
      setConnectionStatus('Connecté avec succès!');
      console.log('Test de connexion réussi:', result);
    } catch (error) {
      setConnectionStatus('Erreur de connexion');
      setError(error.message);
      console.error('Erreur de connexion:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const productsData = await getProducts();
      setProducts(productsData);
      setError('');
    } catch (error) {
      setError('Erreur lors de la récupération des produits: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const productData = {
        ...newProduct,
        price: parseFloat(newProduct.price),
        quantity: parseInt(newProduct.quantity)
      };
      const createdProduct = await createProduct(productData);
      setProducts([...products, createdProduct]);
      setNewProduct({ name: '', description: '', price: '', quantity: '', category: '' });
      setError('');
    } catch (error) {
      setError('Erreur lors de la création du produit: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Test de Connexion Backend Laravel</h2>
      
      <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <h3>État de la connexion:</h3>
        <p style={{ 
          color: connectionStatus.includes('succès') ? 'green' : 'red',
          fontWeight: 'bold'
        }}>
          {connectionStatus}
        </p>
        {loading && <p>Chargement...</p>}
        {error && <p style={{ color: 'red' }}>Erreur: {error}</p>}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={testBackendConnection} disabled={loading} style={{ marginRight: '10px' }}>
          Tester la connexion
        </button>
        <button onClick={fetchProducts} disabled={loading}>
          Charger les produits
        </button>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h3>Ajouter un produit:</h3>
        <form onSubmit={handleCreateProduct} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            name="name"
            placeholder="Nom du produit"
            value={newProduct.name}
            onChange={handleInputChange}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={newProduct.description}
            onChange={handleInputChange}
            style={{ padding: '8px' }}
          />
          <input
            type="number"
            name="price"
            placeholder="Prix"
            value={newProduct.price}
            onChange={handleInputChange}
            step="0.01"
            min="0"
            required
            style={{ padding: '8px' }}
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantité"
            value={newProduct.quantity}
            onChange={handleInputChange}
            min="0"
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            name="category"
            placeholder="Catégorie"
            value={newProduct.category}
            onChange={handleInputChange}
            style={{ padding: '8px' }}
          />
          <button type="submit" disabled={loading} style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>
            {loading ? 'Création...' : 'Créer le produit'}
          </button>
        </form>
      </div>

      <div>
        <h3>Liste des produits ({products.length}):</h3>
        {products.length === 0 ? (
          <p>Aucun produit trouvé. Cliquez sur "Charger les produits" pour voir les produits existants.</p>
        ) : (
          <div style={{ display: 'grid', gap: '10px' }}>
            {products.map(product => (
              <div key={product.id} style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
                <h4>{product.name}</h4>
                <p><strong>Description:</strong> {product.description || 'N/A'}</p>
                <p><strong>Prix:</strong> {product.price} €</p>
                <p><strong>Quantité:</strong> {product.quantity}</p>
                <p><strong>Catégorie:</strong> {product.category || 'N/A'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApiTest;
