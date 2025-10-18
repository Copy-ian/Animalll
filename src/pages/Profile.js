import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    userId: user?.userId || '',
    email: user?.email || '',
    phone: user?.phone || '',
    userType: user?.userType || ''
  });
  const [msg, setMsg] = useState('');

  if (!user) {
    return (
      <div className="auth-container auth-page-container">
        <div className="auth-header">
          <h1 className="auth-title">未登录</h1>
          <p className="auth-subtitle">请先登录后再访问个人资料</p>
        </div>
      </div>
    );
  }

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const res = await updateUser(form);
    if (res.success) setMsg('资料已保存'); else setMsg(res.error || '保存失败');
  };

  return (
    <div className="auth-container auth-page-container">
      <div className="auth-header">
        <h1 className="auth-title">个人资料</h1>
        <p className="auth-subtitle">查看与管理您的账户信息</p>
      </div>

      {msg && (
        <div className={msg.includes('已') ? 'success-message' : 'error-message'}>{msg}</div>
      )}

      <form className="auth-form" onSubmit={onSubmit}>
        <div className="form-group">
          <label className="form-label">用户ID</label>
          <input className="form-input" name="userId" value={form.userId} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">邮箱</label>
          <input className="form-input" name="email" value={form.email} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">手机号</label>
          <input className="form-input" name="phone" value={form.phone} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">身份类型</label>
          <input className="form-input" name="userType" value={form.userType} onChange={onChange} readOnly />
        </div>
        <button className="auth-button" type="submit">保存资料</button>
      </form>
    </div>
  );
};

export default Profile;


