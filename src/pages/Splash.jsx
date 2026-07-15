import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import './Splash.css';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2800);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-container flex-col items-center justify-center h-full">
      <div className="splash-glow"></div>
      <div className="splash-content flex-col items-center">
        <div className="logo-container animate-pulse">
          <ShoppingBag size={56} className="logo-icon" />
        </div>
        <h1 className="splash-title">Preloved</h1>
        <p className="splash-tagline">Marketplace Barang Bekas Khusus Mahasiswa</p>
      </div>
      
      <div className="loader-container">
        <div className="pulse-loader">
          <div className="pulse-dot"></div>
          <div className="pulse-dot"></div>
          <div className="pulse-dot"></div>
        </div>
      </div>
    </div>
  );
};

export default Splash;
