import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Package, Heart, MessageSquare, HelpCircle, Info, LogOut, ChevronRight, ShieldCheck, Mail, Phone, ArrowLeft, Save, Sparkles, CheckCircle2 } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('main'); // 'main', 'edit-profile', 'favorites'
  const [showToast, setShowToast] = useState(false);
  
  // Profile State
  const [profile, setProfile] = useState({
    name: 'Hairil',
    email: 'hairil@mahasiswa.edu',
    phone: '081234567890'
  });

  // Edit Form State
  const [editForm, setEditForm] = useState({ ...profile });

  // Mock Favorites
  const favorites = [
    { id: 1, name: 'MacBook Air M1 2020 8/256GB Space Grey', price: 'Rp 11.500.000', location: 'Fasilkom UI', condition: 'Mulus 99%', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Buku Kalkulus Purcell edisi 9', price: 'Rp 150.000', location: 'FMIPA', condition: 'Sangat Baik', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Kursi Belajar Ergonomis Informa', price: 'Rp 350.000', location: 'Pocin', condition: 'Mulus', image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=400&q=80' },
  ];

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setProfile({ ...editForm });
    setActiveView('main');
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleMenuClick = (label) => {
    if (label === 'Edit Profil') {
      setEditForm({ ...profile });
      setActiveView('edit-profile');
    } else if (label === 'Barang Favorit') {
      setActiveView('favorites');
    } else if (label === 'Riwayat Chat') {
      navigate('/chat');
    }
  };

  const menuItems = [
    { icon: <Settings size={18} />, label: 'Edit Profil', color: 'color-txt' },
    { icon: <Package size={18} />, label: 'Barang Saya', color: 'color-pri' },
    { icon: <Heart size={18} />, label: 'Barang Favorit', color: 'color-dng' },
    { icon: <MessageSquare size={18} />, label: 'Riwayat Chat', color: 'color-suc' },
    { icon: <HelpCircle size={18} />, label: 'Pusat Bantuan', color: 'color-wrn' },
    { icon: <Info size={18} />, label: 'Tentang Aplikasi', color: 'color-sec' },
  ];

  return (
    <div className="profile-container-outer">
      {/* Toast Notification */}
      {showToast && (
        <div className="toast-notification-premium animate-fade-in glass">
          <CheckCircle2 size={20} className="text-success" />
          <div className="toast-content">
            <span className="toast-title">Berhasil!</span>
            <span className="toast-desc">Profil Anda telah berhasil diperbarui.</span>
          </div>
        </div>
      )}

      {activeView === 'main' && (
        <div className="profile-wrapper animate-fade-in pb-24">
          <header className="profile-header-gradient">
            <div className="header-radial-glow"></div>
            
            <div className="profile-main-meta px-5 pt-8 pb-10">
              <div className="flex flex-col items-center">
                <div className="relative">
                  <img src={`https://ui-avatars.com/api/?name=${profile.name}&background=2563EB&color=fff&size=120`} alt="Profile" className="profile-avatar-large-neo" />
                  <div className="verified-badge-large">
                    <ShieldCheck size={16} color="white" />
                  </div>
                </div>
                
                <h1 className="profile-display-name mt-3">{profile.name}</h1>
                
                <div className="contact-info-pills mt-2 flex gap-3">
                  <span className="info-pill"><Mail size={12} /> {profile.email}</span>
                  <span className="info-pill"><Phone size={12} /> {profile.phone}</span>
                </div>
              </div>
            </div>
          </header>

          <section className="px-5">
            <div className="neo-stats-card">
              <div className="neo-stat-col">
                <h3 className="neo-stat-number text-primary">12</h3>
                <span className="neo-stat-label">Barang Dijual</span>
              </div>
              <div className="neo-stat-divider"></div>
              <div className="neo-stat-col">
                <h3 className="neo-stat-number text-success">8</h3>
                <span className="neo-stat-label">Terjual</span>
              </div>
              <div className="neo-stat-divider"></div>
              <div className="neo-stat-col" onClick={() => setActiveView('favorites')} style={{ cursor: 'pointer' }}>
                <h3 className="neo-stat-number text-danger">3</h3>
                <span className="neo-stat-label">Favorit</span>
              </div>
            </div>
          </section>

          <section className="profile-menu-container px-5 mt-6">
            <div className="profile-menu-neo">
              {menuItems.map((item, idx) => (
                <div key={idx} className="menu-row-neo" onClick={() => handleMenuClick(item.label)}>
                  <div className="flex items-center gap-3">
                    <div className={`menu-row-icon-box ${item.color}`}>
                      {item.icon}
                    </div>
                    <span className="menu-row-label">{item.label}</span>
                  </div>
                  <ChevronRight size={16} className="text-secondary" />
                </div>
              ))}
            </div>
          </section>

          <div className="px-5 mt-6">
            <button className="btn btn-logout-premium w-full" onClick={() => navigate('/login')}>
              <LogOut size={16} className="mr-2" /> Keluar dari Akun
            </button>
          </div>
        </div>
      )}

      {activeView === 'edit-profile' && (
        <div className="profile-subview-container animate-fade-in px-5 py-6">
          <div className="subview-header flex items-center justify-between mb-6">
            <button className="nav-btn-round" onClick={() => setActiveView('main')}>
              <ArrowLeft size={18} />
            </button>
            <h2 className="text-h3">Edit Profil</h2>
            <div style={{ width: '36px' }}></div> {/* Spacer */}
          </div>

          <div className="edit-avatar-section flex flex-col items-center mb-6">
            <img src={`https://ui-avatars.com/api/?name=${editForm.name}&background=2563EB&color=fff&size=100`} alt="Preview Avatar" className="profile-avatar-large-neo" />
            <span className="text-xs text-primary font-bold mt-2 cursor-pointer">Ubah Foto Profil</span>
          </div>

          <form className="edit-profile-form" onSubmit={handleEditSubmit}>
            <div className="input-group">
              <label className="input-label">Nama Lengkap</label>
              <input 
                type="text" 
                className="input-field" 
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                required 
              />
            </div>

            <div className="input-group">
              <label className="input-label">Email Kampus</label>
              <input 
                type="email" 
                className="input-field" 
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                required 
              />
            </div>

            <div className="input-group mb-6">
              <label className="input-label">Nomor HP</label>
              <input 
                type="tel" 
                className="input-field" 
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary w-full py-4 text-h3 flex items-center justify-center gap-2">
              <Save size={18} /> Simpan Perubahan
            </button>
          </form>
        </div>
      )}

      {activeView === 'favorites' && (
        <div className="profile-subview-container animate-fade-in px-5 py-6 pb-24">
          <div className="subview-header flex items-center justify-between mb-6">
            <button className="nav-btn-round" onClick={() => setActiveView('main')}>
              <ArrowLeft size={18} />
            </button>
            <h2 className="text-h3">Barang Favorit</h2>
            <div style={{ width: '36px' }}></div>
          </div>

          {favorites.length > 0 ? (
            <div className="favorites-list flex flex-col gap-3">
              {favorites.map(item => (
                <div key={item.id} className="split-card" onClick={() => navigate(`/product/${item.id}`)}>
                  <img src={item.image} alt={item.name} className="split-card-img" />
                  <div className="split-card-info flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="split-card-title">{item.name}</h3>
                        <Heart size={16} className="fill-danger text-danger flex-shrink-0 ml-2" />
                      </div>
                      <p className="split-card-price mt-1">{item.price}</p>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="split-card-location">{item.location}</span>
                      <span className="badge badge-primary text-xs">{item.condition}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-favorites flex flex-col items-center justify-center py-12">
              <span style={{ fontSize: '48px' }}>❤️</span>
              <h3 className="text-sm font-bold mt-4">Belum ada barang favorit</h3>
              <p className="text-xs text-secondary mt-1 text-center">Ketuk ikon hati pada halaman detail barang untuk menyimpannya di sini.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;
