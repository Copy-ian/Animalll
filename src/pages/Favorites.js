import React, { useMemo } from 'react';
import { useAnimals } from '../contexts/AnimalsContext';
import AnimalCard from '../components/AnimalCard';

const Favorites = () => {
  const { animals, favorites } = useAnimals();
  const list = useMemo(() => animals.filter(a => favorites[a.id]), [animals, favorites]);

  return (
    <div className="auth-container auth-page-container">
      <div className="auth-header">
        <h1 className="auth-title">我的收藏</h1>
        <p className="auth-subtitle">你标记喜欢的动物会显示在这里</p>
      </div>

      {list.length === 0 ? (
        <div className="no-results" style={{ background: 'transparent' }}>
          <div className="no-results-icon">🐾</div>
          <h3>还没有收藏</h3>
          <p>在首页点击动物卡片上的❤即可收藏</p>
        </div>
      ) : (
        <div className="grid">
          {list.map(item => (
            <AnimalCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;


