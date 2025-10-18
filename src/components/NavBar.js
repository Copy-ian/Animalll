import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const NavBar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <Link to="/home" className="brand">动物保护公益与领养平台</Link>
      </div>
      <div className="navbar-right">
        <Link 
          to="/home" 
          className={`nav-link ${isActive('/home') ? 'active' : ''}`}
        >
          首页
        </Link>
        <Link 
          to="/donate" 
          className={`nav-link ${isActive('/donate') ? 'active' : ''}`}
        >
          捐赠中心
        </Link>
        <Link 
          to="/publish" 
          className={`nav-link ${isActive('/publish') ? 'active' : ''}`}
        >
          发布动物
        </Link>
        {user ? (
          <>
            <Link 
              to="/profile" 
              className={`nav-link nav-user-link ${isActive('/profile') ? 'active' : ''}`}
              title="查看并管理个人资料"
            >
              {user.userId}（{user.userType}）
            </Link>
            <button className="nav-btn" onClick={logout}>退出</button>
          </>
        ) : (
          <>
            <Link 
              to="/login" 
              className={`nav-link ${isActive('/login') ? 'active' : ''}`}
            >
              登录
            </Link>
            <Link 
              to="/register" 
              className={`nav-link ${isActive('/register') ? 'active' : ''}`}
            >
              注册
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default NavBar;





