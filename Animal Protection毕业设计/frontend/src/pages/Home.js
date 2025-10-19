import React, { useMemo, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
  const location = useLocation();
  const role = user?.userType || '所有用户';
  const [query, setQuery] = useState({ keyword: '', species: '', city: '', status: '' });
  const [active, setActive] = useState(null);

  const list = useMemo(() => applyFilters(animals, query), [animals, query]);

  // 处理从侧边栏传来的滚动信息
  useEffect(() => {
    if (location.state?.scrollToAnimals) {
      // 延迟执行滚动，确保页面渲染完成
      setTimeout(() => {
        const animalGrid = document.querySelector('.grid');
        if (animalGrid) {
          // 添加高亮效果
          animalGrid.style.border = '2px solid #667eea';
          animalGrid.style.borderRadius = '12px';
          animalGrid.style.padding = '8px';
          animalGrid.style.transition = 'all 0.3s ease';
          
          animalGrid.scrollIntoView({ behavior: 'smooth' });
          
          // 3秒后移除高亮效果
          setTimeout(() => {
            animalGrid.style.border = 'none';
            animalGrid.style.padding = '0';
          }, 3000);
        }
      }, 300);
      
      // 清除state，避免重复滚动
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className="home">
      <div className="home-main">
        <Carousel slides={heroSlides} />

        <div className="home-toolbar">
          <h3 className="section-title">探索可爱伙伴</h3>
          <SearchFilter query={query} onChange={setQuery} role={role} />
        </div>


        <div className="grid">
          {list.map((item) => (
            <AnimalCard key={item.id || item._id} item={item} onClick={setActive} />
          ))}
        </div>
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


