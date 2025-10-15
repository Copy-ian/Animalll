import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const NavBar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      <div className="navbar-left">
        <Link to="/home" className="brand">动物保护公益与领养平台</Link>
      </div>
      <div className="navbar-right">
        <Link to="/home" className="nav-link">首页</Link>
        <Link to="/donate" className="nav-link">捐赠中心</Link>
        <Link to="/publish" className="nav-link">发布动物</Link>
        {user ? (
          <>
            <span className="nav-user">{user.userId}（{user.userType}）</span>
            <button className="nav-btn" onClick={logout}>退出</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">登录</Link>
            <Link to="/register" className="nav-link">注册</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default NavBar;



