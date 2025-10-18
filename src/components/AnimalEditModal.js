import React, { useState, useEffect } from 'react';
import { useAnimals } from '../contexts/AnimalsContext';
import ImageSelector from './ImageSelector';

const AnimalEditModal = ({ animal, isOpen, onClose, onSuccess }) => {
  const { updateAnimal } = useAnimals();
  const [form, setForm] = useState({
    name: '',
    species: '猫',
    city: '',
    status: '救助中',
    description: '',
    media: [],
    healthReport: ''
  });
  const [mediaInput, setMediaInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (animal && isOpen) {
      setForm({
        name: animal.name || '',
        species: animal.species || '猫',
        city: animal.city || '',
        status: animal.status || '救助中',
        description: animal.description || '',
        media: animal.media || [],
        healthReport: animal.healthReport || ''
      });
      setMsg('');
    }
  }, [animal, isOpen]);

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

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      await updateAnimal({
        id: animal.id,
        ...form
      });
      setMsg('更新成功！');
      setTimeout(() => {
        onSuccess && onSuccess();
        onClose();
      }, 1000);
    } catch (err) {
      setMsg(err.message || '更新失败');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !animal) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>编辑动物信息</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {msg && (
            <div className={msg.includes('成功') ? 'success-message' : 'error-message'}>
              {msg}
            </div>
          )}

          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label className="form-label">名称</label>
              <input 
                className="form-input" 
                name="name" 
                value={form.name} 
                onChange={onChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">种类</label>
              <select 
                className="form-select" 
                name="species" 
                value={form.species} 
                onChange={onChange}
              >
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
              <select 
                className="form-select" 
                name="status" 
                value={form.status} 
                onChange={onChange}
              >
                <option>救助中</option>
                <option>可领养</option>
                <option>紧急求助</option>
                <option>已领养</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">位置（城市）</label>
              <input 
                className="form-input" 
                name="city" 
                value={form.city} 
                onChange={onChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">健康报告（可填链接或摘要）</label>
              <input 
                className="form-input" 
                name="healthReport" 
                value={form.healthReport} 
                onChange={onChange} 
              />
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
                    gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', 
                    gap: '8px',
                    padding: '8px',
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
                            height: '80px', 
                            objectFit: 'cover', 
                            borderRadius: '4px',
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
                            height: '80px', 
                            backgroundColor: '#f5f5f5',
                            borderRadius: '4px',
                            border: '1px solid #ddd',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px',
                            color: '#999'
                          }}
                        >
                          加载失败
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMedia(index)}
                          style={{
                            position: 'absolute',
                            top: '2px',
                            right: '2px',
                            background: 'rgba(255, 0, 0, 0.8)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '16px',
                            height: '16px',
                            fontSize: '10px',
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
              <textarea 
                className="form-input" 
                name="description" 
                value={form.description} 
                onChange={onChange} 
                rows={4} 
                required 
              />
            </div>

            <div className="modal-actions">
              <button 
                type="button" 
                className="auth-button" 
                onClick={onClose}
                style={{ backgroundColor: '#6c757d' }}
              >
                取消
              </button>
              <button 
                type="submit" 
                className={`auth-button ${loading ? 'loading' : ''}`} 
                disabled={loading}
              >
                {loading ? '更新中...' : '保存更改'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AnimalEditModal;
