import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="auth-wrapper animate-fade-in">
      <div className="auth-top-pattern"></div>
      
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-logo">
            <ShoppingBag size={28} className="text-primary-fill" />
          </div>
          <h1 className="auth-title mt-4">Selamat Datang</h1>
          <p className="auth-subtitle mt-1">Jual beli kebutuhan kuliah jadi lebih mudah dan terjangkau.</p>
        </div>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="input-group">
            <label className="input-label">Email Kampus</label>
            <input type="email" className="input-field" placeholder="contoh@mahasiswa.edu" required />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input type="password" className="input-field" placeholder="Ketik password kamu" required />
          </div>

          <div className="auth-options">
            <label className="checkbox-container">
              <input type="checkbox" />
              <span className="checkmark"></span>
              <span className="checkbox-label">Ingat saya</span>
            </label>
            <a href="#" className="forgot-password">Lupa Password?</a>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Masuk <ArrowRight size={16} className="ml-2" />
          </button>
        </form>

        <div className="auth-divider">
          <span>Atau daftar baru</span>
        </div>

        <Link to="/register" className="btn btn-secondary w-full">
          Daftar Akun Mahasiswa
        </Link>
        
        <div className="auth-illustration mt-6">
          <div className="campus-art">
            <div className="art-building"></div>
            <div className="art-student">🎓</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
