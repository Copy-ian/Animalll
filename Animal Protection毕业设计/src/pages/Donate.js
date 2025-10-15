import React, { useState } from 'react';
import { useDonation } from '../contexts/DonationContext';

const Donate = () => {
  const { projects, history, makeDonation, addProject } = useDonation();
  const [amount, setAmount] = useState('50');
  const [method, setMethod] = useState('微信');
  const [projectId, setProjectId] = useState('');
  const [msg, setMsg] = useState('');

  const [newProj, setNewProj] = useState({ title: '', goal: 1000, description: '' });

  const submitDonation = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await makeDonation({ amount: Number(amount), method, projectId: projectId || null });
      setMsg('捐赠成功，交易已记录：' + res.txHash.slice(0, 12) + '...');
      setAmount('50');
    } catch (err) {
      setMsg(err.message || '捐赠失败');
    }
  };

  const submitProject = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await addProject(newProj);
      setNewProj({ title: '', goal: 1000, description: '' });
      setMsg('项目创建成功');
    } catch (err) {
      setMsg(err.message || '创建失败');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1 className="auth-title">捐赠中心</h1>
        <p className="auth-subtitle">支持多种支付方式，实时显示项目进度</p>
      </div>

      {msg && <div className={msg.includes('成功') ? 'success-message' : 'error-message'}>{msg}</div>}

      <form className="auth-form" onSubmit={submitDonation}>
        <div className="form-group">
          <label className="form-label">金额（¥）</label>
          <input className="form-input" value={amount} onChange={(e)=>setAmount(e.target.value)} type="number" min="1" />
        </div>
        <div className="form-group">
          <label className="form-label">支付方式</label>
          <select className="form-select" value={method} onChange={(e)=>setMethod(e.target.value)}>
            <option>微信</option>
            <option>支付宝</option>
            <option>加密货币</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">选择项目（可选）</label>
          <select className="form-select" value={projectId} onChange={(e)=>setProjectId(e.target.value)}>
            <option value="">不指定项目</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.title}（{p.raised}/{p.goal}）</option>
            ))}
          </select>
        </div>
        <button className="auth-button">立即捐赠</button>
      </form>

      <div style={{ marginTop: 24 }}>
        <h3 className="section-title">创建公益项目（救助组织）</h3>
        <form className="auth-form" onSubmit={submitProject}>
          <div className="form-group">
            <label className="form-label">项目标题</label>
            <input className="form-input" value={newProj.title} onChange={(e)=>setNewProj({...newProj, title: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">目标金额</label>
            <input className="form-input" type="number" value={newProj.goal} onChange={(e)=>setNewProj({...newProj, goal: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">项目描述</label>
            <textarea className="form-input" rows={3} value={newProj.description} onChange={(e)=>setNewProj({...newProj, description: e.target.value})} />
          </div>
          <button className="auth-button">创建项目</button>
        </form>
      </div>

      <div style={{ marginTop: 24 }}>
        <h3 className="section-title">我的捐赠记录</h3>
        <div style={{ display: 'grid', gap: 8 }}>
          {history.map((h, i) => (
            <div key={i} style={{ background: '#f7fafc', padding: 10, borderRadius: 8 }}>
              <div style={{ color: '#2d3748' }}>金额：¥{h.amount} · 方式：{h.method} · {new Date(h.at).toLocaleString()}</div>
              <div style={{ color: '#718096' }}>tx: {h.txHash.slice(0, 12)}... {h.projectId ? `· 项目：${h.projectId}` : ''}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Donate;



