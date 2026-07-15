import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Share2, MapPin, Star, MessageCircle, Heart, ShieldCheck, Calendar, ChevronRight } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = {
    name: id === '1' ? 'MacBook Air M1 2020 8/256GB Space Grey' : 'Barang Kuliah Bagus',
    price: id === '1' ? 'Rp 11.500.000' : 'Rp 150.000',
    description: 'Dijual cepat MacBook Air M1 2020 warna Space Grey. Kondisi sangat mulus 99% like new, pemakaian wajar hanya untuk nugas kuliah sehari-hari. Battery Health masih 95% (CC rendah). Kelengkapan fullset original bawaan box (charger & kabel). Bonus sleeve case berbahan wool tebal.',
    location: 'Gedung A, Fasilkom UI, Depok',
    condition: 'Bekas - Seperti Baru',
    time: '2 jam yang lalu',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80'
    ],
    seller: {
      name: 'Budi Santoso',
      faculty: 'Ilmu Komputer (Kukusan)',
      avatar: 'https://ui-avatars.com/api/?name=Budi&background=2563EB&color=fff',
      rating: 4.9,
      joined: 'Maret 2023',
      verified: true
    }
  };

  return (
    <div className="product-detail-container animate-fade-in">
      {/* Floating Glass Header */}
      <div className="product-header-nav glass">
        <button className="nav-btn-round" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
        </button>
        <span className="nav-title-product truncate">{product.name}</span>
        <button className="nav-btn-round">
          <Share2 size={18} />
        </button>
      </div>

      {/* Image Gallery with Slider Indicators */}
      <div className="product-gallery">
        <div className="gallery-slider-wrapper" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
          {product.images.map((img, idx) => (
            <img key={idx} src={img} alt={`${product.name} ${idx + 1}`} className="gallery-slide-img" />
          ))}
        </div>
        <div className="gallery-dot-container">
          {product.images.map((_, idx) => (
            <button 
              key={idx} 
              className={`gallery-dot ${idx === activeSlide ? 'active' : ''}`}
              onClick={() => setActiveSlide(idx)}
            />
          ))}
        </div>
      </div>

      {/* Main product contents */}
      <div className="product-content px-5 py-6">
        <div className="flex justify-between items-start">
          <div>
            <span className="badge badge-success mb-2">Baru Diposting</span>
            <h1 className="product-name-title">{product.name}</h1>
          </div>
        </div>
        
        <h2 className="product-detail-price mt-3">{product.price}</h2>

        {/* Detailed condition stats (Neo-banking boxes) */}
        <div className="product-spec-grid mt-4">
          <div className="spec-box">
            <span className="spec-label">Kondisi</span>
            <span className="spec-value text-primary">{product.condition}</span>
          </div>
          <div className="spec-box">
            <span className="spec-label">Lokasi COD</span>
            <span className="spec-value flex items-center gap-1">
              <MapPin size={14} className="text-primary" /> {product.location}
            </span>
          </div>
        </div>

        {/* Seller Info Premium Row */}
        <div className="seller-profile-card mt-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={product.seller.avatar} alt={product.seller.name} className="seller-img" />
              {product.seller.verified && (
                <div className="verified-badge-micro">
                  <ShieldCheck size={12} color="white" />
                </div>
              )}
            </div>
            <div>
              <h3 className="seller-name-label flex items-center gap-1">
                {product.seller.name}
              </h3>
              <p className="seller-sub">{product.seller.faculty}</p>
            </div>
          </div>
          <div className="seller-meta-stats flex items-center gap-4">
            <div className="flex items-center text-warning font-semibold text-sm">
              <Star size={14} className="fill-warning mr-1" />
              {product.seller.rating}
            </div>
            <ChevronRight size={16} className="text-secondary" />
          </div>
        </div>

        {/* Product description */}
        <div className="product-description-box mt-6">
          <h3 className="section-title-label mb-2">Deskripsi Barang</h3>
          <p className="description-text">{product.description}</p>
        </div>

        {/* Transact details */}
        <div className="safety-card-info mt-6 flex items-center gap-3">
          <div className="safety-icon">🛡️</div>
          <div>
            <h4 className="text-xs font-bold">Layanan Preloved Safe COD</h4>
            <p className="text-xs text-secondary mt-0.5">Uang dibayarkan langsung di tempat setelah Anda memeriksa barang secara langsung.</p>
          </div>
        </div>

        <div className="mt-8 text-xs text-secondary text-center flex items-center justify-center gap-1">
          <Calendar size={12} /> Diposting {product.time}
        </div>
      </div>

      {/* Floating Bottom action row */}
      <div className="product-bottom-action-container">
        <div className="product-action-bar glass">
          <button 
            className={`btn-icon favorite-action-btn ${isFavorite ? 'favorite-active' : ''}`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart size={20} className={isFavorite ? 'fill-danger text-danger' : 'text-text'} />
          </button>
          <button className="btn btn-primary flex-1 py-3.5 text-sm" onClick={() => navigate('/chat-detail/1')}>
            <MessageCircle size={18} className="mr-2" /> Hubungi Penjual
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
