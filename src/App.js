import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Specials from './components/Specials';
import About from './components/About';
import Menu from './components/Menu';
import Reservations from './components/Reservations';
import OrderOnline from './components/OrderOnline';
import Auth from './components/Auth';
import Admin from './components/Admin';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('auth');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
      setCurrentPage('home');
    }
  }, []);

  const handleAuth = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
    setCurrentPage('auth');
  };

  const renderPage = () => {
    if (!isAuthenticated) {
      return <Auth onAuth={handleAuth} />;
    }

    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero />
            <Specials />
          </>
        );
      case 'about':
        return <About />;
      case 'menu':
        return <Menu />;
      case 'reservations':
        return <Reservations />;
      case 'order':
        return <OrderOnline />;
      case 'admin':
        return user?.role === 'admin' ? <Admin /> : <About />;
      default:
        return (
          <>
            <Hero />
            <Specials />
          </>
        );
    }
  };

  return (
    <div className="App">
      {isAuthenticated && (
        <Header 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          user={user}
          onLogout={handleLogout}
        />
      )}
      <main className="main-content">
        {renderPage()}
      </main>
      {isAuthenticated && <Footer />}
    </div>
  );
}

export default App;