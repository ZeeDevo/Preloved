import React, { useState } from 'react';
import { Upload, X, ShieldAlert, Sparkles } from 'lucide-react';
import './Sell.css';

const Sell = () => {
  const [images, setImages] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);

  const handleImageUpload = (e) => {
    if (images.length < 5) {
      // Simulator adds beautiful sample images
      const sampleImages = [
        'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?auto=format&fit=crop&w=400&q=80',
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'
      ];
      const nextImg = sampleImages[images.length % sampleImages.length];
      setImages([...images, nextImg]);
    }
  };

  const removeImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  return (
    <div className="sell-wrapper animate-fade-in pb-24">
      {/* Visual Header */}
      <header className="sell-header px-5 pt-8 pb-4">
        <h1 className="auth-title">Jual Barang</h1>
        <p className="auth-subtitle">Ubah barang bekasmu menjadi uang saku tambahan.</p>
        
        {/* Step Indicator */}
        <div className="stepper-container mt-6">
          <div className={`step-dot ${currentStep >= 1 ? 'active' : ''}`}>1</div>
          <div className="step-bar"></div>
          <div className={`step-dot ${currentStep >= 2 ? 'active' : ''}`}>2</div>
        </div>
      </header>

      <div className="px-5">
        {currentStep === 1 ? (
          <div className="step-card animate-fade-in">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Sparkles size={16} className="text-primary" /> Langkah 1: Foto Barang
            </h3>
            
            <div className="upload-dropzone">
              <div className="image-grid-sell">
                {images.map((img, idx) => (
                  <div key={idx} className="sell-preview-box">
                    <img src={img} alt={`preview ${idx}`} />
                    <button className="remove-sell-img-btn" onClick={() => removeImage(idx)}>
                      <X size={12} color="white" />
                    </button>
                  </div>
                ))}
                
                {images.length < 5 && (
                  <button className="add-image-box" onClick={handleImageUpload}>
                    <Upload size={20} className="text-primary" />
                    <span className="text-xs font-semibold mt-1">Tambah ({images.length}/5)</span>
                  </button>
                )}
              </div>
            </div>
            
            <div className="info-notice mt-4 flex gap-2">
              <ShieldAlert size={16} className="text-warning flex-shrink-0" />
              <p className="text-xs text-secondary">Unggah foto barang asli dari berbagai sudut untuk meningkatkan kemungkinan barang cepat terjual.</p>
            </div>

            <button 
              className="btn btn-primary w-full mt-6"
              disabled={images.length === 0}
              onClick={() => setCurrentStep(2)}
            >
              Lanjutkan Detail Barang
            </button>
          </div>
        ) : (
          <div className="step-card animate-fade-in">
            <h3 className="text-sm font-bold mb-4">Langkah 2: Deskripsi & Harga</h3>
            
            <form className="sell-form-details" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <label className="input-label">Nama Barang</label>
                <input type="text" className="input-field" placeholder="Masukkan judul menarik" />
              </div>

              <div className="input-group">
                <label className="input-label">Kategori</label>
                <select className="input-field select-custom">
                  <option value="">Pilih Kategori</option>
                  <option value="elektronik">Elektronik</option>
                  <option value="buku">Buku Kuliah</option>
                  <option value="laptop">Laptop / PC</option>
                  <option value="kos">Peralatan Kos</option>
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Harga Jual</label>
                <div className="price-input-wrapper">
                  <span className="price-prefix">Rp</span>
                  <input type="number" className="input-field price-input" placeholder="0" />
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Kondisi</label>
                <div className="condition-chips">
                  <button type="button" className="chip active">Seperti Baru</button>
                  <button type="button" className="chip">Sangat Baik</button>
                  <button type="button" className="chip">Normal</button>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Lokasi COD</label>
                <input type="text" className="input-field" placeholder="Contoh: Halte UI, Perpusat" />
              </div>

              <div className="input-group mb-6">
                <label className="input-label">Deskripsi Lengkap</label>
                <textarea className="input-field" rows="3" placeholder="Sebutkan kelengkapan, minus, dan alasan dijual..."></textarea>
              </div>

              <div className="flex gap-3">
                <button 
                  type="button" 
                  className="btn btn-secondary flex-1"
                  onClick={() => setCurrentStep(1)}
                >
                  Kembali
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary flex-1"
                  onClick={() => {
                    alert('Barang berhasil diunggah!');
                    setCurrentStep(1);
                    setImages([]);
                  }}
                >
                  Unggah Barang
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sell;
