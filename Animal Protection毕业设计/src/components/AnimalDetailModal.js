import React from 'react';

const AnimalDetailModal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-media">
          {item.media && item.media.length > 0 ? (
            <img src={item.media[0]} alt={item.name} />
          ) : (
            <div className="media-placeholder" />
          )}
        </div>
        <div className="modal-body">
          <h3>{item.name}</h3>
          <div className="modal-tags">
            <span className="tag">{item.species}</span>
            <span className={`tag tag-status status-${item.status}`}>{item.status}</span>
            <span className="tag">{item.city}</span>
            {item.age && <span className="tag">{item.age}</span>}
          </div>
          <p className="modal-desc">{item.description}</p>
          <div className="modal-actions">
            <button className="auth-button" style={{ width: '100%' }}>我要{item.status === '可领养' ? '领养' : '帮助'}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimalDetailModal;



