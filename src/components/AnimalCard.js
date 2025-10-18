import React from 'react';
import { Link } from 'react-router-dom';
import { useAnimals } from '../contexts/AnimalsContext';

const AnimalCard = ({ item, onClick }) => {
  const { likes, toggleLike, favorites, toggleFavorite } = useAnimals();

  const handleShare = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/animals/${item.id}`;
    if (navigator.share) {
      navigator.share({ title: item.name, text: item.description, url }).catch(() => {});
    } else {
      navigator.clipboard && navigator.clipboard.writeText(url);
      // 简单反馈可以在页面顶部或toast，这里保持静默
    }
  };

  return (
    <div className="animal-card" onClick={() => onClick && onClick(item)}>
      {/* 收藏爱心按钮 */}
      <button 
        className={`fav-btn ${favorites[item.id] ? 'active' : ''}`}
        aria-label={favorites[item.id] ? '取消收藏' : '收藏'}
        title={favorites[item.id] ? '已收藏' : '收藏'}
        onClick={(e) => { e.stopPropagation(); toggleFavorite(item.id); }}
      >
        {/* 使用字符 ♥ 以避免额外依赖 */}
        <span className="fav-icon">♥</span>
      </button>

      <Link to={`/animals/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="animal-cover" style={{ backgroundImage: `url(${item.cover})` }} />
      </Link>
      <div className="animal-body">
        <div className="animal-tags">
          <span className={`tag tag-status status-${item.status}`}>{item.status}</span>
          <span className="tag">{item.species}</span>
          <span className="tag">{item.city}</span>
        </div>
        <h4 className="animal-name">{item.name}</h4>
        <p className="animal-desc">{item.description}</p>

        <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
          <button 
            className="auth-button"
            style={{ padding: '8px 12px' }}
            onClick={(e) => { e.stopPropagation(); toggleLike(item.id); }}
          >
            {likes[item.id] ? '已点赞' : '点赞'}
          </button>
          <button 
            className="auth-button"
            style={{ padding: '8px 12px' }}
            onClick={handleShare}
          >
            分享
          </button>
          <Link 
            to={`/animals/${item.id}`}
            className="auth-button"
            style={{ padding: '8px 12px', textDecoration: 'none' }}
            onClick={(e) => e.stopPropagation()}
          >
            查看详情
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;


