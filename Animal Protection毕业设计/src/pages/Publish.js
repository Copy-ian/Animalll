import React, { useMemo, useState } from 'react';
import { useAnimals } from '../contexts/AnimalsContext';
import { useAuth } from '../contexts/AuthContext';
import { sampleAnimals } from '../data/mock';
import AnimalCard from '../components/AnimalCard';

const Publish = () => {
  const { publishAnimal, animals } = useAnimals();
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', species: '猫', city: '', status: '救助中', description: '', media: [], healthReport: '' });
  const [mediaInput, setMediaInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const showcase = useMemo(() => (animals.length ? animals : sampleAnimals).slice(0, 6), [animals]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addMedia = () => {
    if (!mediaInput.trim()) return;
    setForm((f) => ({ ...f, media: [...f.media, mediaInput.trim()] }));
    setMediaInput('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const item = await publishAnimal(form);
      setMsg('发布成功，已自动铸造NFT：' + item.nft.tokenId);
      setForm({ name: '', species: '猫', city: '', status: '救助中', description: '', media: [], healthReport: '' });
    } catch (err) {
      setMsg(err.message || '发布失败');
    } finally {
      setLoading(false);
    }
  };

  // 登录后若不是救助组织，仍限制；救助组织则有权限
  if (!user) {
    return (
      <div className="auth-container">
        <div className="error-message">请先登录（救助组织）再访问发布页</div>
      </div>
    );
  }
  if (user && user.userType !== '救助组织') {
    return (
      <div className="auth-container">
        <div className="error-message">当前身份“{user.userType}”无权访问，请使用“救助组织”登录</div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1 className="auth-title">发布动物信息</h1>
        <p className="auth-subtitle">上传媒体与健康报告，自动生成链上NFT标识</p>
      </div>

      {msg && <div className={msg.includes('成功') ? 'success-message' : 'error-message'}>{msg}</div>}

      <form className="auth-form" onSubmit={onSubmit}>
        <div className="form-group">
          <label className="form-label">名称</label>
          <input className="form-input" name="name" value={form.name} onChange={onChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">种类</label>
          <select className="form-select" name="species" value={form.species} onChange={onChange}>
            <option>猫</option>
            <option>狗</option>
            <option>兔</option>
            <option>鸟</option>
            <option>爬宠</option>
            <option>其他</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">状态</label>
          <select className="form-select" name="status" value={form.status} onChange={onChange}>
            <option>救助中</option>
            <option>可领养</option>
            <option>紧急求助</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">位置（城市）</label>
          <input className="form-input" name="city" value={form.city} onChange={onChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">健康报告（可填链接或摘要）</label>
          <input className="form-input" name="healthReport" value={form.healthReport} onChange={onChange} />
        </div>

        <div className="form-group">
          <label className="form-label">媒体URL（图片或视频封面）</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input className="form-input" placeholder="https://..." value={mediaInput} onChange={(e) => setMediaInput(e.target.value)} />
            <button type="button" className="auth-button" onClick={addMedia}>添加</button>
          </div>
          {form.media.length > 0 && (
            <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              {form.media.map((m, i) => (
                <img key={i} src={m} alt="media" style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 8 }} />
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">描述</label>
          <textarea className="form-input" name="description" value={form.description} onChange={onChange} rows={4} required />
        </div>

        <button className={`auth-button ${loading ? 'loading' : ''}`} disabled={loading}>{loading ? '发布中...' : '发布'}</button>
      </form>

      <div style={{ marginTop: 24 }}>
        <h3 className="section-title" style={{ marginBottom: 10 }}>已发布动物（示例预览）</h3>
        <div className="grid">
          {showcase.map((it) => (
            <AnimalCard key={it.id} item={it} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Publish;


