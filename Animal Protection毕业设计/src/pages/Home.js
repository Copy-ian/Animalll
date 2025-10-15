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

  return (
    <div className="home">
      <div className="home-main">
        <Carousel slides={heroSlides} />

        <div className="home-toolbar">
          <h3 className="section-title">探索可爱伙伴</h3>
          <SearchFilter query={query} onChange={setQuery} role={role} />
        </div>

        <div className="reference-row">
          <div className="reference-head">
            <h4 className="section-title" style={{ fontSize: 18 }}>参考详情页</h4>
            <span className="reference-note">点开看看不同物种的详情布局示例</span>
          </div>
          <div className="reference-scroller">
            {(animals.length ? animals : sampleAnimals).slice(0, 6).map((item) => (
              <Link to={`/animals/${item.id}`} key={item.id} className="ref-card">
                <div className="ref-cover" style={{ backgroundImage: `url(${item.cover})` }} />
                <div className="ref-body">
                  <div className="animal-tags">
                    <span className={`tag tag-status status-${item.status}`}>{item.status}</span>
                    <span className="tag">{item.species}</span>
                    <span className="tag">{item.city}</span>
                  </div>
                  <div className="ref-name">{item.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid">
          {list.map((item) => (
            <AnimalCard key={item.id} item={item} onClick={setActive} />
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


