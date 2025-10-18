import React, { useMemo } from 'react';
import { animalCategories, animalStatuses, locations } from '../data/mock';
import { useAnimals } from '../contexts/AnimalsContext';

const SearchFilter = ({ query, onChange, role }) => {
  const { animals } = useAnimals();
  // role: '所有用户' | '领养人' | '救助组织' | '捐赠者'
  const dynamicStatuses = useMemo(() => {
    // 基础必显的三种状态（业务要求始终展示）
    const required = ['可领养', '救助中', '紧急求助'];
    const present = new Set(animals.map(a => a.status).filter(Boolean));
    // 合并：先放必显，再追加真实存在的其他状态（如 已领养）
    const merged = [...required, ...animalStatuses.filter(s => present.has(s) && !required.includes(s))];
    // 去重保持顺序
    return Array.from(new Set(merged));
  }, [animals]);

  const statusOptions = useMemo(() => {
    if (role === '领养人') return dynamicStatuses.filter(s => ['可领养','救助中','紧急求助'].includes(s));
    if (role === '救助组织') return dynamicStatuses.filter(s => ['救助中','紧急求助','已领养','可领养'].includes(s));
    return dynamicStatuses;
  }, [role, dynamicStatuses]);

  const dynamicCities = useMemo(() => {
    const set = new Set(animals.map(a => a.city).filter(Boolean));
    const base = locations.filter(c => set.has(c));
    return base.length ? base : locations;
  }, [animals]);

  return (
    <div className="search-filter">
      <input
        className="form-input"
        placeholder="搜索动物名称..."
        value={query.keyword || ''}
        onChange={(e) => onChange({ ...query, keyword: e.target.value })}
      />
      <select
        className="form-select"
        value={query.species || ''}
        onChange={(e) => onChange({ ...query, species: e.target.value })}
      >
        <option value="">全部种类</option>
        {animalCategories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select
        className="form-select"
        value={query.city || ''}
        onChange={(e) => onChange({ ...query, city: e.target.value })}
      >
        <option value="">全部地区</option>
        {dynamicCities.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select
        className="form-select"
        value={query.status || ''}
        onChange={(e) => onChange({ ...query, status: e.target.value })}
      >
        <option value="">全部状态</option>
        {statusOptions.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  );
};

export default SearchFilter;





