import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, UserPlus } from 'lucide-react';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="auth-wrapper animate-fade-in">
      <div className="auth-top-pattern"></div>
      
      <div className="auth-container">
        <button onClick={() => navigate(-1)} className="btn-icon mb-4">
          <ArrowLeft size={18} />
        </button>

        <div className="auth-header">
          <h1 className="auth-title">Daftar Akun</h1>
          <p className="auth-subtitle mt-1">Dapatkan harga khusus mahasiswa dengan mendaftar sekarang.</p>
        </div>

        <form className="auth-form mt-4" onSubmit={handleRegister}>
          <div className="input-group">
            <label className="input-label">Nama Lengkap</label>
            <input type="text" className="input-field" placeholder="Nama sesuai KTM" required />
          </div>

          <div className="input-group">
            <label className="input-label">Email Kampus / Email</label>
            <input type="email" className="input-field" placeholder="nim@mahasiswa.ac.id" required />
          </div>

          <div className="input-group">
            <label className="input-label">Nomor HP / WhatsApp</label>
            <input type="tel" className="input-field" placeholder="08xxxxxxxxxx" required />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input type="password" className="input-field" placeholder="Minimal 8 karakter" required />
          </div>

          <div className="input-group">
            <label className="input-label">Konfirmasi Password</label>
            <input type="password" className="input-field" placeholder="Ketik ulang password" required />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Daftar <UserPlus size={16} className="ml-2" />
          </button>
        </form>

        <p className="text-center text-sm text-secondary mt-6">
          Sudah punya akun? <Link to="/login" className="font-semibold text-primary">Masuk</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
