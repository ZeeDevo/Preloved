import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import BottomNavigation from './components/BottomNavigation';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Sell from './pages/Sell';
import ChatList from './pages/ChatList';
import ChatDetail from './pages/ChatDetail';
import Profile from './pages/Profile';

function App() {
  const location = useLocation();
  const noNavRoutes = ['/', '/login', '/register', '/product', '/chat-detail'];
  
  // Simple check to hide nav, in a real app we might use nested routes or more robust matching
  const showNav = !noNavRoutes.some(route => location.pathname === route || location.pathname.startsWith('/product/') || location.pathname.startsWith('/chat-detail/'));

  return (
    <div className="app-container">
      <div className={`page-content ${!showNav ? 'no-nav' : ''}`}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/chat" element={<ChatList />} />
          <Route path="/chat-detail/:id" element={<ChatDetail />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      {showNav && <BottomNavigation />}
    </div>
  );
}

export default App;
