import React from 'react';

const DeleteConfirmModal = ({ animal, isOpen, onClose, onConfirm }) => {
  if (!isOpen || !animal) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>确认删除</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '18px', marginBottom: '16px', color: '#333' }}>
              您确定要删除这只动物吗？
            </div>
            
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '16px',
              marginBottom: '20px',
              padding: '16px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px'
            }}>
              <img 
                src={animal.cover} 
                alt={animal.name}
                style={{ 
                  width: '80px', 
                  height: '80px', 
                  objectFit: 'cover', 
                  borderRadius: '8px',
                  border: '2px solid #ddd'
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                  {animal.name}
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  {animal.species} · {animal.city}
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  状态：{animal.status}
                </div>
              </div>
            </div>

            <div style={{ 
              fontSize: '14px', 
              color: '#dc3545', 
              backgroundColor: '#f8d7da',
              padding: '12px',
              borderRadius: '6px',
              marginBottom: '20px'
            }}>
              ⚠️ 删除后无法恢复，请谨慎操作！
            </div>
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
              type="button" 
              className="auth-button" 
              onClick={onConfirm}
              style={{ backgroundColor: '#dc3545' }}
            >
              确认删除
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
