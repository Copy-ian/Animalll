import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const NavBar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [showUserModal, setShowUserModal] = useState(false);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleUserClick = () => {
    setShowUserModal(true);
  };

  const closeUserModal = () => {
    setShowUserModal(false);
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
        {user && user.userType === '救助组织' && (
          <Link 
            to="/publish" 
            className={`nav-link ${isActive('/publish') ? 'active' : ''}`}
          >
            发布动物
          </Link>
        )}
        {user && user.userType === '领养人' && (
          <Link 
            to="/my-adoptions" 
            className={`nav-link ${isActive('/my-adoptions') ? 'active' : ''}`}
          >
            我的申请
          </Link>
        )}
        {user && user.userType === '救助组织' && (
          <Link 
            to="/adoption-management" 
            className={`nav-link ${isActive('/adoption-management') ? 'active' : ''}`}
          >
            申请管理
          </Link>
        )}
        {user ? (
          <div className="nav-user-container" onClick={handleUserClick}>
            <div className="nav-user-avatar">
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt="用户头像" 
                  className="nav-avatar-image"
                />
              ) : (
                <div className="nav-avatar-placeholder">
                  {user.userType === '救助组织' ? '🏥' : '👤'}
                </div>
              )}
            </div>
            <span className="nav-user-text">{user.userId}（{user.userType}）</span>
          </div>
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

      {/* 用户信息弹窗 */}
      {showUserModal && (
        <div className="user-modal-backdrop" onClick={closeUserModal}>
          <div className="user-modal user-modal-positioned" onClick={(e) => e.stopPropagation()}>
            <div className="user-modal-header">
              <h2 className="user-modal-title">👤 用户信息</h2>
              <button className="user-modal-close" onClick={closeUserModal}>×</button>
            </div>
            
            <div className="user-modal-content">
              <div className="user-info-section">
                <div className="user-avatar">
                  {user.userType === '救助组织' ? '🏥' : '👤'}
                </div>
                <div className="user-details">
                  <h3 className="user-name">{user.userId}</h3>
                  <p className="user-type">{user.userType}</p>
                </div>
              </div>

              <div className="user-stats">
                <div className="stat-item">
                  <div className="stat-icon">📅</div>
                  <div className="stat-content">
                    <div className="stat-label">注册时间</div>
                    <div className="stat-value">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '未知'}
                    </div>
                  </div>
                </div>
                
                <div className="stat-item">
                  <div className="stat-icon">🔐</div>
                  <div className="stat-content">
                    <div className="stat-label">账户状态</div>
                    <div className="stat-value status-active">正常</div>
                  </div>
                </div>

                {user.userType === '救助组织' && (
                  <div className="stat-item">
                    <div className="stat-icon">🐾</div>
                    <div className="stat-content">
                      <div className="stat-label">发布动物</div>
                      <div className="stat-value">0 只</div>
                    </div>
                  </div>
                )}

                {user.userType === '领养人' && (
                  <div className="stat-item">
                    <div className="stat-icon">❤️</div>
                    <div className="stat-content">
                      <div className="stat-label">申请记录</div>
                      <div className="stat-value">0 次</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="user-actions">
                <button className="user-action-btn primary" onClick={closeUserModal}>
                  <span className="btn-icon">✅</span>
                  确定
                </button>
                <button className="user-action-btn info" onClick={() => {
                  closeUserModal();
                  // 这里可以添加跳转到个人信息页面的逻辑
                  window.location.href = '/profile';
                }}>
                  <span className="btn-icon">👤</span>
                  个人信息
                </button>
                <button className="user-action-btn secondary" onClick={() => {
                  closeUserModal();
                  logout();
                }}>
                  <span className="btn-icon">🚪</span>
                  退出登录
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;



