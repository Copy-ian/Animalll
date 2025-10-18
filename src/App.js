import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AnimalsProvider } from './contexts/AnimalsContext';
import { DonationProvider } from './contexts/DonationContext';
import Login from './components/Login';
import Register from './components/Register';
import Home from './pages/Home';
import Publish from './pages/Publish';
import Adopt from './pages/Adopt';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import Guides from './pages/Guides';
import AnimalDetailPage from './pages/AnimalDetailPage';
import AdoptionApply from './pages/AdoptionApply';
import Donate from './pages/Donate';
import NavBar from './components/NavBar';
// Dashboard 已废弃，统一使用 Home
import './App.css';

function App() {
  return (
    <AuthProvider>
      <AnimalsProvider>
      <DonationProvider>
        <div className="App">
          <NavBar />
          <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          { /* 去除 /dashboard 路由，避免登录后落到旧页面 */ }
          <Route path="/publish" element={<Publish />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/adopt" element={<Adopt />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/animals/:id" element={<AnimalDetailPage />} />
          <Route path="/adopt/:id/apply" element={<AdoptionApply />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
        </Routes>
        </div>
      </DonationProvider>
      </AnimalsProvider>
    </AuthProvider>
  );
}

export default App;
