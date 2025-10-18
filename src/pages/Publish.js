import React, { useMemo, useState } from 'react';
import { useAnimals } from '../contexts/AnimalsContext';
import { useAuth } from '../contexts/AuthContext';
import { sampleAnimals } from '../data/mock';
import AnimalCard from '../components/AnimalCard';
import ImageSelector from '../components/ImageSelector';
import AnimalEditModal from '../components/AnimalEditModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import StorageManager from '../components/StorageManager';
import DataRecovery from '../components/DataRecovery';

const Publish = () => {
  const { publishAnimal, animals, getUserAnimals, deleteAnimal } = useAnimals();
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', species: '猫', city: '', status: '救助中', description: '', media: [], healthReport: '' });
  const [mediaInput, setMediaInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [editingAnimal, setEditingAnimal] = useState(null);
  const [deletingAnimal, setDeletingAnimal] = useState(null);
  const [showMyAnimals, setShowMyAnimals] = useState(false);
  
  const showcase = useMemo(() => (animals.length ? animals : sampleAnimals).slice(0, 6), [animals]);
  const myAnimals = useMemo(() => getUserAnimals(), [getUserAnimals]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addMedia = () => {
    if (!mediaInput.trim()) return;
    setForm((f) => ({ ...f, media: [...f.media, mediaInput.trim()] }));
    setMediaInput('');
  };

  const addImageFromSelector = (imageUrl) => {
    if (!form.media.includes(imageUrl)) {
      setForm((f) => ({ ...f, media: [...f.media, imageUrl] }));
    }
  };

  const addFilesFromUpload = (files) => {
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        if (!form.media.includes(dataUrl)) {
          setForm((f) => ({ ...f, media: [...f.media, dataUrl] }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeMedia = (index) => {
    setForm((f) => ({ ...f, media: f.media.filter((_, i) => i !== index) }));
  };

  const handleEditAnimal = (animal) => {
    setEditingAnimal(animal);
  };

  const handleDeleteAnimal = (animal) => {
    setDeletingAnimal(animal);
  };

  const confirmDelete = async () => {
    if (!deletingAnimal) return;
    
    try {
      await deleteAnimal(deletingAnimal.id);
      setMsg('删除成功！');
      setDeletingAnimal(null);
    } catch (err) {
      setMsg(err.message || '删除失败');
    }
  };

  const handleEditSuccess = () => {
    setMsg('更新成功！');
    setEditingAnimal(null);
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
    <div className="auth-container publish-container">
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
          <label className="form-label">媒体图片</label>
          
          {/* 图片选择器 */}
          <ImageSelector 
            species={form.species}
            onImageSelect={addImageFromSelector}
            onCustomUrlAdd={addImageFromSelector}
            onFilesUpload={addFilesFromUpload}
          />

          {/* 原有的URL输入方式 */}
          <div style={{ marginTop: '16px' }}>
            <label style={{ fontSize: '14px', color: '#666', marginBottom: '8px', display: 'block' }}>
              或手动输入图片URL：
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input 
                className="form-input" 
                placeholder="https://..." 
                value={mediaInput} 
                onChange={(e) => setMediaInput(e.target.value)} 
              />
              <button type="button" className="auth-button" onClick={addMedia}>
                添加
              </button>
            </div>
          </div>

          {/* 已选择的图片预览 */}
          {form.media.length > 0 && (
            <div style={{ marginTop: '16px' }}>
              <label style={{ fontSize: '14px', color: '#666', marginBottom: '8px', display: 'block' }}>
                已选择的图片 ({form.media.length}张)：
              </label>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', 
                gap: '12px',
                padding: '12px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                backgroundColor: '#f9f9f9'
              }}>
                {form.media.map((url, index) => (
                  <div key={index} style={{ position: 'relative' }}>
                    <img 
                      src={url} 
                      alt={`media ${index + 1}`} 
                      style={{ 
                        width: '100%', 
                        height: '100px', 
                        objectFit: 'cover', 
                        borderRadius: '6px',
                        border: '1px solid #ddd'
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div 
                      style={{ 
                        display: 'none',
                        width: '100%', 
                        height: '100px', 
                        backgroundColor: '#f5f5f5',
                        borderRadius: '6px',
                        border: '1px solid #ddd',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        color: '#999'
                      }}
                    >
                      图片加载失败
                    </div>
                    <button
                      type="button"
                      onClick={() => removeMedia(index)}
                      style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        background: 'rgba(255, 0, 0, 0.8)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '20px',
                        height: '20px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      title="删除图片"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">描述</label>
          <textarea className="form-input" name="description" value={form.description} onChange={onChange} rows={4} required />
        </div>

        <button className={`auth-button ${loading ? 'loading' : ''}`} disabled={loading}>{loading ? '发布中...' : '发布'}</button>
      </form>

      {/* 我的动物管理 */}
      {myAnimals.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 className="section-title" style={{ margin: 0 }}>
              我发布的动物 ({myAnimals.length}只)
            </h3>
            <button 
              className="auth-button"
              onClick={() => setShowMyAnimals(!showMyAnimals)}
              style={{ padding: '8px 16px' }}
            >
              {showMyAnimals ? '隐藏' : '管理'}
            </button>
          </div>
          
          {showMyAnimals && (
            <div className="grid">
              {myAnimals.map((animal) => (
                <div key={animal.id} className="animal-card" style={{ position: 'relative' }}>
                  <div className="animal-cover" style={{ backgroundImage: `url(${animal.cover})` }} />
                  <div className="animal-body">
                    <div className="animal-tags">
                      <span className={`tag tag-status status-${animal.status}`}>{animal.status}</span>
                      <span className="tag">{animal.species}</span>
                      <span className="tag">{animal.city}</span>
                    </div>
                    <h4 className="animal-name">{animal.name}</h4>
                    <p className="animal-desc">{animal.description}</p>

                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      <button 
                        className="auth-button"
                        style={{ padding: '8px 12px', backgroundColor: '#28a745' }}
                        onClick={() => handleEditAnimal(animal)}
                      >
                        编辑
                      </button>
                      <button 
                        className="auth-button"
                        style={{ padding: '8px 12px', backgroundColor: '#dc3545' }}
                        onClick={() => handleDeleteAnimal(animal)}
                      >
                        删除
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 示例预览移除，避免混淆。此处仅展示真实已发布数据（见上方“我发布的动物”） */}

      {/* 编辑模态框 */}
      <AnimalEditModal
        animal={editingAnimal}
        isOpen={!!editingAnimal}
        onClose={() => setEditingAnimal(null)}
        onSuccess={handleEditSuccess}
      />

      {/* 删除确认模态框 */}
      <DeleteConfirmModal
        animal={deletingAnimal}
        isOpen={!!deletingAnimal}
        onClose={() => setDeletingAnimal(null)}
        onConfirm={confirmDelete}
      />

          {/* 存储管理器 */}
          <StorageManager onStorageCleared={() => setMsg('存储空间已清理')} />

          {/* 数据恢复工具 */}
          <DataRecovery onRecoveryComplete={(count) => setMsg(`已恢复 ${count} 只动物的数据`) } />
        </div>
      );
    };

export default Publish;


