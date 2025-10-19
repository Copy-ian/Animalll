import React from 'react';
import { Link } from 'react-router-dom';
import { useAnimals } from '../contexts/AnimalsContext';

const AnimalCard = ({ item, onClick }) => {
  const { likes, favorites, toggleLike, toggleFavorite } = useAnimals();

  const handleShare = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/animals/${item.id || item._id}`;
    if (navigator.share) {
      navigator.share({ title: item.name, text: item.description, url }).catch(() => {});
    } else {
      navigator.clipboard && navigator.clipboard.writeText(url);
      // 简单反馈可以在页面顶部或toast，这里保持静默
    }
  };

  return (
    <div className="animal-card" onClick={() => onClick && onClick(item)}>
      <div className="animal-cover-container">
        <Link to={`/animals/${item.id || item._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div 
            className="animal-cover" 
            style={{ 
              backgroundImage: `url(${item.cover || 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400&auto=format&fit=crop'})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }} 
          />
        </Link>
        <button 
          className="favorite-btn"
          onClick={(e) => { 
            e.stopPropagation(); 
            toggleFavorite(item.id || item._id); 
          }}
          title={favorites[item.id || item._id] ? '取消收藏' : '收藏'}
        >
          {favorites[item.id || item._id] ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="animal-body">
        <div className="animal-tags">
          <span className={`tag tag-status status-${item.status}`}>{item.status}</span>
          <span className="tag">{item.species}</span>
          <span className="tag">{item.city}</span>
        </div>
        <h4 className="animal-name">{item.name}</h4>
        <p className="animal-desc">{item.description}</p>

        <div className="animal-actions">
          <button 
            className="animal-action-btn like-btn"
            onClick={(e) => { e.stopPropagation(); toggleLike(item.id || item._id); }}
          >
            {likes[item.id || item._id] ? '❤️ 已点赞' : '🤍 点赞'}
          </button>
          <button 
            className="animal-action-btn share-btn"
            onClick={handleShare}
          >
            📤 分享
          </button>
          <Link 
            to={`/animals/${item.id || item._id}`}
            className="animal-action-btn detail-btn"
            onClick={(e) => e.stopPropagation()}
          >
            👁️ 查看详情
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;


