import React from 'react';

const Guides = () => {
  return (
    <div className="auth-container auth-page-container">
      <div className="auth-header">
        <h1 className="auth-title">科普与指南</h1>
        <p className="auth-subtitle">领养流程、照护知识与适应指南</p>
      </div>

      <div className="adopt-content" style={{ marginTop: 0 }}>
        <h3 className="section-title">领养流程</h3>
        <ol style={{ paddingLeft: 20, color: '#4a5568' }}>
          <li>筛选并联系救助站</li>
          <li>家访审核与匹配</li>
          <li>签约与试养</li>
          <li>回访跟进</li>
        </ol>

        <h3 className="section-title" style={{ marginTop: 20 }}>基础照护</h3>
        <ul style={{ paddingLeft: 20, color: '#4a5568' }}>
          <li>定期驱虫与疫苗</li>
          <li>科学饮食与运动</li>
          <li>绝育与行为管理</li>
        </ul>
      </div>
    </div>
  );
};

export default Guides;


