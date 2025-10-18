import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Carousel from '../components/Carousel';
import Sidebar from '../components/Sidebar';
import FooterStats from '../components/FooterStats';
import SearchFilter from '../components/SearchFilter';
import AnimalCard from '../components/AnimalCard';
import AnimalDetailModal from '../components/AnimalDetailModal';
import { heroSlides, chainStats, sampleAnimals } from '../data/mock';
import { useAnimals } from '../contexts/AnimalsContext';
import { useAuth } from '../contexts/AuthContext';

const applyFilters = (list, { keyword, species, city, status }) => {
  return list.filter((item) => {
    if (keyword && !item.name.includes(keyword)) return false;
    if (species && item.species !== species) return false;
    if (city && item.city !== city) return false;
    if (status && item.status !== status) return false;
    return true;
  });
};

const Home = () => {
  const { user } = useAuth();
  const { animals } = useAnimals();
  const role = user?.userType || '所有用户';
  const [query, setQuery] = useState({ keyword: '', species: '', city: '', status: '' });
  const [active, setActive] = useState(null);

  const list = useMemo(() => applyFilters(animals, query), [animals, query]);

  // 处理右侧功能卡片的简单路由参数（收藏/附近/指南）
  const params = new URLSearchParams(window.location.search);
  const tab = params.get('tab');

  return (
    <div className="home">
      <div className="home-main">
        <Carousel slides={heroSlides} />

        <div className="home-toolbar">
          <h3 className="section-title with-paw">探索可爱伙伴</h3>
          <SearchFilter query={query} onChange={setQuery} role={role} />
        </div>

        {/* 精选模块移除，直接进入列表 */}

        <div className="grid">
          {list.map((item) => (
            <AnimalCard key={item.id} item={item} onClick={setActive} />
          ))}
        </div>

        {tab === 'guides' && (
          <div style={{ marginTop: 24 }}>
            <h3 className="section-title">养护与领养指南</h3>
            <ul style={{ paddingLeft: 20, color: '#4a5568' }}>
              <li>领养流程：筛选—沟通—家访—签约—回访</li>
              <li>基础照护：定期驱虫疫苗、科学饮食、绝育</li>
              <li>行为适应：环境安置、互动陪伴、正向训练</li>
            </ul>
          </div>
        )}
      </div>
      <div className="home-side">
        <Sidebar />
      </div>

      <FooterStats stats={chainStats} />

      <AnimalDetailModal item={active} onClose={() => setActive(null)} />
    </div>
  );
};

export default Home;


