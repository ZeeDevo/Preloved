import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MessageSquare, User, PlusCircle } from 'lucide-react';
import './BottomNavigation.css';

const BottomNavigation = () => {
  return (
    <div className="bottom-nav-container">
      <nav className="bottom-nav glass">
        <NavLink to="/home" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon-wrapper">
            <Home size={20} className="nav-icon" />
          </div>
          <span className="nav-text">Beranda</span>
        </NavLink>
        
        <NavLink to="/sell" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon-wrapper">
            <PlusCircle size={20} className="nav-icon" />
          </div>
          <span className="nav-text">Jual</span>
        </NavLink>
        
        <NavLink to="/chat" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon-wrapper relative">
            <MessageSquare size={20} className="nav-icon" />
            <span className="nav-badge">2</span>
          </div>
          <span className="nav-text">Chat</span>
        </NavLink>
        
        <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon-wrapper">
            <User size={20} className="nav-icon" />
          </div>
          <span className="nav-text">Profil</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default BottomNavigation;
