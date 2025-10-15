import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <h3>捐赠入口</h3>
        <p>支持救助站与治疗费用，链上可追溯。</p>
        <Link className="sidebar-btn" to="#donate">去捐赠</Link>
      </div>
      <div className="sidebar-card">
        <h3>领养入口</h3>
        <p>与它相伴，给TA一个温暖的家。</p>
        <Link className="sidebar-btn" to="#adopt">去领养</Link>
      </div>
      <div className="sidebar-card">
        <h3>发布求助</h3>
        <p>救助组织可发布动物救助信息。</p>
        <Link className="sidebar-btn" to="#rescue">发布</Link>
      </div>
    </aside>
  );
};

export default Sidebar;



