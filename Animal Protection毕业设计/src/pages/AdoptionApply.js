import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAnimals } from '../contexts/AnimalsContext';
import { useAuth } from '../contexts/AuthContext';

const AdoptionApply = () => {
  const { id } = useParams();
  const { findById, applyForAdoption } = useAnimals();
  const { user } = useAuth();
  const item = findById(id);

  const [form, setForm] = useState({ realName: '', phone: '', address: '', motivation: '' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!item) return <div className="auth-container"><div className="error-message">未找到该动物</div></div>;
  if (!user || user.userType !== '领养人') return <div className="auth-container"><div className="error-message">仅领养人可提交申请</div></div>;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await applyForAdoption({
        animalId: id,
        profile: { realName: form.realName, phone: form.phone, address: form.address },
        motivation: form.motivation
      });
      setMsg(`申请已提交（链上记录），已自动匹配救助组织：${res.matchedOrgId}`);
      setForm({ realName: '', phone: '', address: '', motivation: '' });
    } catch (err) {
      setMsg(err.message || '提交失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1 className="auth-title">申请领养：{item.name}</h1>
        <p className="auth-subtitle">请填写真实信息并阐述您的领养动机</p>
      </div>

      {msg && <div className={msg.includes('已提交') ? 'success-message' : 'error-message'}>{msg}</div>}

      <form className="auth-form" onSubmit={onSubmit}>
        <div className="form-group">
          <label className="form-label">真实姓名</label>
          <input className="form-input" name="realName" value={form.realName} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label className="form-label">联系电话</label>
          <input className="form-input" name="phone" value={form.phone} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label className="form-label">居住地址</label>
          <input className="form-input" name="address" value={form.address} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label className="form-label">动机陈述</label>
          <textarea className="form-input" name="motivation" value={form.motivation} onChange={onChange} rows={5} required />
        </div>
        <button className={`auth-button ${loading ? 'loading' : ''}`} disabled={loading}>{loading ? '提交中...' : '提交申请'}</button>
      </form>
    </div>
  );
};

export default AdoptionApply;



