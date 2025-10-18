import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAnimals } from '../contexts/AnimalsContext';
import { useAuth } from '../contexts/AuthContext';
import AnimalCard from '../components/AnimalCard';
import AnimalDetailModal from '../components/AnimalDetailModal';
import SearchFilter from '../components/SearchFilter';

const Adopt = () => {
  const { animals } = useAnimals();
  const { user } = useAuth();
  const [query, setQuery] = useState({ keyword: '', species: '', city: '', status: '' });
  const [active, setActive] = useState(null);

  // 过滤出可展示的动物（可领养、救助中、紧急求助）
  const adoptableAnimals = useMemo(() => {
    const allowed = new Set(['可领养', '救助中', '紧急求助']);
    return animals.filter(animal => allowed.has(animal.status));
  }, [animals]);

  // 应用搜索过滤
  const filteredAnimals = useMemo(() => {
    return adoptableAnimals.filter((item) => {
      if (query.keyword && !item.name.includes(query.keyword)) return false;
      if (query.species && item.species !== query.species) return false;
      if (query.city && item.city !== query.city) return false;
      if (query.status && item.status !== query.status) return false;
      return true;
    });
  }, [adoptableAnimals, query]);

  return (
    <div className="adopt-page">
      <div className="adopt-header">
        <h1 className="adopt-title">领养中心</h1>
        <p className="adopt-subtitle">找到您心仪的毛孩子，给它一个温暖的家</p>
      </div>

      <div className="adopt-content">
        <div className="adopt-filters">
          <SearchFilter 
            query={query} 
            onChange={setQuery} 
            role={user?.userType || '所有用户'}
            showStatusFilter={true}
          />
        </div>

        <div className="adopt-stats">
          <div className="stat-card">
            <div className="stat-number">{adoptableAnimals.length}</div>
            <div className="stat-label">可领养动物</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{filteredAnimals.length}</div>
            <div className="stat-label">筛选结果</div>
          </div>
        </div>

        {filteredAnimals.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🐾</div>
            <h3>暂无符合条件的动物</h3>
            <p>请尝试调整搜索条件，或者稍后再来看看</p>
          </div>
        ) : (
          <div className="adopt-grid">
            {filteredAnimals.map((animal) => (
              <AnimalCard 
                key={animal.id} 
                item={animal} 
                onClick={setActive}
                showAdoptButton={true}
              />
            ))}
          </div>
        )}
      </div>

      <AnimalDetailModal item={active} onClose={() => setActive(null)} />
    </div>
  );
};

export default Adopt;
