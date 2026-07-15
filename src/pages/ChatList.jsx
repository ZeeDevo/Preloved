import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShieldAlert } from 'lucide-react';
import './Chat.css';

const ChatList = () => {
  const navigate = useNavigate();

  const chats = [
    {
      id: 1,
      name: 'Budi Santoso',
      product: 'MacBook Air M1 2020 8/256GB Space Grey',
      lastMessage: 'Halo kak, barang masih ada?',
      time: '10:30',
      unread: 2,
      avatar: 'https://ui-avatars.com/api/?name=Budi&background=2563EB&color=fff',
      online: true
    },
    {
      id: 2,
      name: 'Siti Aminah',
      product: 'Buku Kalkulus Purcell edisi 9',
      lastMessage: 'Bisa COD jam 1 siang nanti di FMIPA?',
      time: 'Kemarin',
      unread: 0,
      avatar: 'https://ui-avatars.com/api/?name=Siti&background=10B981&color=fff',
      online: false
    },
    {
      id: 3,
      name: 'Andi Wijaya',
      product: 'Kipas Miyako KAS-1618',
      lastMessage: 'Oke, deal ya kak. Sampai ketemu besok.',
      time: '12 Jul',
      unread: 0,
      avatar: 'https://ui-avatars.com/api/?name=Andi&background=EF4444&color=fff',
      online: false
    }
  ];

  return (
    <div className="chat-wrapper animate-fade-in pb-24">
      {/* Visual Header */}
      <header className="chat-list-header px-5 pt-8 pb-4">
        <h1 className="auth-title">Daftar Obrolan</h1>
        <p className="auth-subtitle">Hubungi penjual langsung untuk menawar & janjian COD.</p>
        
        <div className="search-bar-glass glass mt-4">
          <Search size={16} className="search-icon-inside" />
          <input type="text" placeholder="Cari pesan atau nama..." className="search-input-inside" />
        </div>
      </header>

      {/* Safety Notice Banner */}
      <div className="px-5 mt-4">
        <div className="safety-toast-mini">
          <ShieldAlert size={14} className="text-primary flex-shrink-0" />
          <span className="text-xs font-semibold text-primary">Hindari bayar DP sebelum COD barang!</span>
        </div>
      </div>

      {/* Chats Stack */}
      <div className="chats-stack px-5 mt-4">
        {chats.map(chat => (
          <div key={chat.id} className="chat-row-card" onClick={() => navigate(`/chat-detail/${chat.id}`)}>
            <div className="relative">
              <img src={chat.avatar} alt={chat.name} className="chat-row-avatar" />
              {chat.online && <span className="online-indicator-dot"></span>}
            </div>
            
            <div className="chat-row-body">
              <div className="flex justify-between items-baseline">
                <h3 className="chat-row-name">{chat.name}</h3>
                <span className="chat-row-time">{chat.time}</span>
              </div>
              <p className="chat-row-product-tag truncate">{chat.product}</p>
              <div className="flex justify-between items-center mt-1">
                <p className={`chat-row-message truncate ${chat.unread ? 'unread-active' : ''}`}>
                  {chat.lastMessage}
                </p>
                {chat.unread > 0 && (
                  <span className="chat-row-badge">{chat.unread}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
