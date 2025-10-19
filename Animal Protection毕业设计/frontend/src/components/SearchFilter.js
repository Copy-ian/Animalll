import React, { useMemo } from 'react';
import { animalCategories, animalStatuses, locations } from '../data/mock';

const SearchFilter = ({ query, onChange, role, hideStatus = false }) => {
  // role: '所有用户' | '领养人' | '救助组织' | '捐赠者'
  // hideStatus: 是否隐藏状态筛选器（用于领养中心）
  const statusOptions = useMemo(() => {
    if (role === '领养人') return ['可领养'];
    if (role === '救助组织') return ['救助中', '紧急求助'];
    return animalStatuses;
  }, [role]);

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
        {locations.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      {!hideStatus && (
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
      )}
    </div>
  );
};

export default SearchFilter;



