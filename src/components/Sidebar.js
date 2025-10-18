import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <h3>领养中心</h3>
        <p>浏览可领养的动物卡片信息。</p>
        <Link className="sidebar-btn" to="/adopt">去领养</Link>
      </div>
      <div className="sidebar-card">
        <h3>我的收藏</h3>
        <p>快速查看你标记喜欢的动物。</p>
        <Link className="sidebar-btn" to="/favorites">打开收藏</Link>
      </div>
      <div className="sidebar-card">
        <h3>科普与指南</h3>
        <p>领养流程、照护知识与适应指南。</p>
        <Link className="sidebar-btn" to="/guides">去学习</Link>
      </div>
    </aside>
  );
};

export default Sidebar;





