import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, MapPin, Heart, Star, Sparkles, TrendingUp, BookOpen } from 'lucide-react';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    { name: 'Laptop', icon: '💻', bg: '#EFF6FF', color: '#2563EB' },
    { name: 'HP', icon: '📱', bg: '#ECFDF5', color: '#059669' },
    { name: 'Buku', icon: '📚', bg: '#FFFBEB', color: '#D97706' },
    { name: 'Elektronik', icon: '🔌', bg: '#F5F3FF', color: '#7C3AED' },
    { name: 'Kos', icon: '🛏️', bg: '#FDF2F8', color: '#DB2777' },
    { name: 'Fashion', icon: '👕', bg: '#FFF1F2', color: '#E11D48' },
    { name: 'Helm', icon: '🪖', bg: '#F0FDFA', color: '#0D9488' },
    { name: 'Lainnya', icon: '📦', bg: '#F8FAFC', color: '#475569' },
  ];

  // Masonry layout simulation for Recommendations (Varied sizes)
  const recommendations = [
    { id: 1, name: 'MacBook Air M1 2020 8/256GB Space Grey', price: 'Rp 11.500.000', location: 'Fasilkom UI', condition: 'Mulus 99%', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80', badge: 'Baru', size: 'tall' },
    { id: 2, name: 'Buku Kalkulus Purcell edisi 9', price: 'Rp 150.000', location: 'FMIPA', condition: 'Sangat Baik', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80', size: 'short' },
    { id: 3, name: 'Kipas Miyako KAS-1618', price: 'Rp 85.000', location: 'Kukusan', condition: 'Normal', image: 'https://images.unsplash.com/photo-1565151443833-29ecf16bb11e?auto=format&fit=crop&w=400&q=80', size: 'short' },
    { id: 7, name: 'Kursi Belajar Ergonomis Informa', price: 'Rp 350.000', location: 'Pocin', condition: 'Mulus', image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=400&q=80', size: 'tall' },
  ];

  // Split-layout for Recent Items
  const recentItems = [
    { id: 4, name: 'Meja Belajar Lipat Kayu Minimalis', price: 'Rp 50.000', location: 'Pocin', condition: 'Layak Pakai', image: 'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'iPad Gen 9 64GB Wifi Only', price: 'Rp 4.200.000', location: 'Perpusat', condition: 'Fullset Ori', image: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Tas Ransel Eiger Wanderlust 32L', price: 'Rp 200.000', location: 'Barel', condition: 'Normal', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80' },
  ];

  // Overlay text cards for Weekly Popular
  const weeklyPopular = [
    { id: 8, name: 'iPhone 11 Pro Max 256GB', price: 'Rp 5.800.000', location: 'Vokasi UI', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=400&q=80', rating: '4.9' },
    { id: 9, name: 'Sony WH-1000XM4 Noise Cancelling', price: 'Rp 2.400.000', location: 'FISIP', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80', rating: '4.8' },
  ];

  return (
    <div className="home-container animate-fade-in pb-24">
      {/* Premium Hero Section */}
      <section className="home-hero">
        <div className="hero-gradient-ball"></div>
        <div className="hero-content px-5 pt-8 pb-10">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full w-fit border border-white/10">
                <Sparkles size={12} color="#F59E0B" className="animate-spin-slow" />
                <span className="text-xs text-white/95 font-medium">Mahasiswa Terverifikasi</span>
              </div>
              <h1 className="text-h2 text-white mt-3">Halo, Hairil 👋</h1>
              <p className="text-xs text-white/70 mt-1">Cari barang murah di sekitarmu.</p>
            </div>
            <div className="avatar avatar-border">
              <img src="https://ui-avatars.com/api/?name=Hairil&background=2563EB&color=fff" alt="Avatar" />
            </div>
          </div>
        </div>

        {/* Floating Search Bar */}
        <div className="search-floating-container px-5">
          <div className="search-bar-glass glass">
            <Search size={18} className="search-icon-inside" />
            <input type="text" placeholder="Cari laptop, buku, meja kos..." className="search-input-inside" />
            <button className="search-filter-btn">
              <SlidersHorizontal size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Categories Grid (Rounded Pastel Icons) */}
      <section className="categories-grid-section mt-10">
        <div className="section-header px-5 mb-4">
          <h2 className="text-h3">Kategori Kebutuhan</h2>
        </div>
        <div className="categories-row">
          {categories.map((cat, idx) => (
            <div key={idx} className="category-circle-item">
              <div className="category-circle-icon" style={{ backgroundColor: cat.bg }}>
                <span style={{ fontSize: '20px' }}>{cat.icon}</span>
              </div>
              <span className="category-circle-text">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Promos/Tips Banner */}
      <section className="promo-banner-section px-5 mt-6">
        <div className="promo-banner-card">
          <div className="promo-banner-content">
            <span className="promo-tag"><BookOpen size={12} className="mr-1" /> Tips Kampus</span>
            <h3 className="promo-title mt-1">Tips Transaksi Aman COD di Area Kampus</h3>
            <p className="promo-desc mt-1">Pilihlah tempat ramai seperti kantin fakultas atau perpustakaan pusat.</p>
          </div>
          <div className="promo-art">🛡️</div>
        </div>
      </section>

      {/* Popular This Week (Full-bleed card with text overlay) */}
      <section className="weekly-popular-section mt-8">
        <div className="px-5 flex justify-between items-center mb-4">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={16} className="text-primary" />
            <h2 className="text-h3">Populer Minggu Ini</h2>
          </div>
          <a href="#" className="text-xs text-primary font-bold">Lihat Semua</a>
        </div>
        <div className="weekly-scroll-row">
          {weeklyPopular.map(item => (
            <div key={item.id} className="weekly-overlay-card" onClick={() => navigate(`/product/${item.id}`)}>
              <img src={item.image} alt={item.name} className="weekly-overlay-img" />
              <div className="weekly-overlay-gradient"></div>
              <div className="weekly-overlay-info">
                <div className="flex justify-between items-start">
                  <span className="rating-badge"><Star size={10} className="fill-warning text-warning mr-1" /> {item.rating}</span>
                  <button className="favorite-btn-overlay"><Heart size={14} /></button>
                </div>
                <div className="mt-auto">
                  <h3 className="weekly-card-title">{item.name}</h3>
                  <p className="weekly-card-price">{item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendations Section (Masonry Grid Card UI) */}
      <section className="masonry-recommendations mt-8 px-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-h3">Rekomendasi Untukmu</h2>
          <span className="text-xs bg-primary-light text-primary px-3 py-1 rounded-full font-bold">Terbaru</span>
        </div>
        <div className="masonry-grid">
          {recommendations.map(item => (
            <div key={item.id} className={`masonry-card ${item.size}`} onClick={() => navigate(`/product/${item.id}`)}>
              <div className="masonry-img-wrapper">
                <img src={item.image} alt={item.name} />
                {item.badge && <span className="masonry-badge">{item.badge}</span>}
              </div>
              <div className="masonry-info">
                <h3 className="masonry-title">{item.name}</h3>
                <p className="masonry-price">{item.price}</p>
                <div className="masonry-meta mt-2">
                  <span className="masonry-location"><MapPin size={10} className="mr-0.5" /> {item.location}</span>
                  <span className="masonry-cond">• {item.condition}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Items (Split-layout horizontal card) */}
      <section className="recent-split-section mt-8 px-5">
        <h2 className="text-h3 mb-4">Barang Terbaru</h2>
        <div className="split-list flex flex-col gap-3">
          {recentItems.map(item => (
            <div key={item.id} className="split-card" onClick={() => navigate(`/product/${item.id}`)}>
              <img src={item.image} alt={item.name} className="split-card-img" />
              <div className="split-card-info flex flex-col justify-between">
                <div>
                  <h3 className="split-card-title">{item.name}</h3>
                  <p className="split-card-price mt-1">{item.price}</p>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="split-card-location"><MapPin size={10} className="mr-1" /> {item.location}</span>
                  <span className="split-card-cond badge-primary badge text-xs">{item.condition}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
