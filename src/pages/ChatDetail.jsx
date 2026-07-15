import React, { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Paperclip, Send, AlertCircle } from 'lucide-react';
import './Chat.css';

const ChatDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, []);

  return (
    <div className="chat-detail-wrapper animate-fade-in flex flex-col h-screen">
      {/* Sticky Header with User Info */}
      <header className="chat-detail-header-premium glass px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="nav-btn-round" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src="https://ui-avatars.com/api/?name=Budi&background=2563EB&color=fff" alt="Avatar" className="chat-detail-avatar" />
              <span className="online-indicator-dot"></span>
            </div>
            <div>
              <h2 className="text-sm font-bold">Budi Santoso</h2>
              <p className="text-xs text-success font-semibold">Online</p>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Product context banner */}
      <div className="chat-sticky-product px-4 py-2.5 flex items-center justify-between bg-surface border-b border-border">
        <div className="flex items-center gap-3">
          <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=100&q=80" alt="Product" className="chat-product-thumb" />
          <div className="max-w-[200px]">
            <p className="text-xs font-bold text-text truncate">MacBook Air M1 2020</p>
            <p className="text-xs text-primary font-extrabold mt-0.5">Rp 11.500.000</p>
          </div>
        </div>
        <button className="btn btn-secondary text-xs py-1.5 px-4 font-bold" onClick={() => navigate('/product/1')}>
          Detail
        </button>
      </div>

      {/* Message space */}
      <div className="chat-scroll-area p-5 flex-1 overflow-y-auto">
        <div className="text-center my-3">
          <span className="text-xs bg-slate-200/50 text-secondary px-3 py-1 rounded-full font-medium">Hari ini</span>
        </div>

        <div className="chat-bubble-row received">
          <div className="chat-bubble-content">
            Halo kak, barang MacBook nya masih ada?
            <span className="bubble-time-label">10:30</span>
          </div>
        </div>
        
        <div className="chat-bubble-row received">
          <div className="chat-bubble-content">
            Bisa COD sore ini di perpustakaan pusat?
            <span className="bubble-time-label">10:31</span>
          </div>
        </div>
        
        <div className="chat-bubble-row sent">
          <div className="chat-bubble-content">
            Halo, masih ada kok kak. Boleh banget, kebetulan saya ada kelas di sana sampai jam 3 sore.
            <span className="bubble-time-label">10:35</span>
          </div>
        </div>
        
        <div className="chat-bubble-row sent">
          <div className="chat-bubble-content">
            Kabari saja ya kalau sudah sampai di perpus.
            <span className="bubble-time-label">10:35</span>
          </div>
        </div>

        <div ref={messagesEndRef} />
      </div>

      {/* Input space */}
      <div className="chat-input-bar p-3 bg-surface border-t border-border flex items-center gap-2">
        <button className="btn-icon text-secondary border-none bg-transparent">
          <Paperclip size={20} />
        </button>
        <input type="text" className="chat-input-box flex-1" placeholder="Tulis pesan..." />
        <button className="btn-icon bg-primary text-white shadow-premium">
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};

export default ChatDetail;
