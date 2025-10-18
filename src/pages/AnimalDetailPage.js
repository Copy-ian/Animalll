import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAnimals } from '../contexts/AnimalsContext';
import { useAuth } from '../contexts/AuthContext';

const AnimalDetailPage = () => {
  const { id } = useParams();
  const { findById, likes, toggleLike } = useAnimals();
  const { user } = useAuth();
  const item = findById(id);
  const [activeImg, setActiveImg] = useState(0);

  const mediaList = useMemo(() => (item?.media && item.media.length ? item.media : [item?.cover].filter(Boolean)), [item]);

  if (!item) return (
    <div className="auth-container"><div className="error-message">未找到该动物</div></div>
  );

  return (
    <div className="auth-container">
      <div className="breadcrumb"><Link to="/home">首页</Link> / 详情</div>
      <div className="detail-head">
        <div>
          <h1 className="auth-title" style={{ marginBottom: 4 }}>{item.name}</h1>
          <div className="detail-tags">
            <span className={`tag tag-status status-${item.status}`}>{item.status}</span>
            <span className="tag">{item.species}</span>
            <span className="tag">{item.city}</span>
            {item.age && <span className="tag">{item.age}</span>}
          </div>
        </div>
        <div className="detail-actions">
          <button className="auth-button" onClick={() => toggleLike(item.id)} style={{ background: likes[item.id] ? 'linear-gradient(135deg, #f56565 0%, #c53030 100%)' : undefined }}>
            {likes[item.id] ? '已点赞' : '点赞'}
          </button>
          <button className="auth-button" onClick={() => navigator.share ? navigator.share({ title: item.name, url: window.location.href }).catch(()=>{}) : navigator.clipboard?.writeText(window.location.href)}>
            分享
          </button>
          {user?.userType === '领养人' && item.status !== '已领养' && (
            <Link className="auth-button" to={`/adopt/${item.id}/apply`} style={{ textDecoration: 'none', display: 'inline-block' }}>申请领养</Link>
          )}
        </div>
      </div>

      <div className="detail-grid">
        <div className="detail-media">
          {mediaList[activeImg] && (
            <img src={mediaList[activeImg]} alt={item.name} className="detail-main" />
          )}
          <div className="thumbs">
            {mediaList.map((m, i) => (
              <img key={i} src={m} alt="thumb" className={`thumb ${i===activeImg?'active':''}`} onClick={()=>setActiveImg(i)} />
            ))}
          </div>
        </div>
        <div className="detail-info">
          <h3 className="section-title" style={{ marginBottom: 8 }}>关于TA</h3>
          <p className="animal-desc" style={{ marginBottom: 12 }}>{item.description}</p>

          <h3 className="section-title" style={{ marginBottom: 8 }}>领养条件</h3>
          <p className="animal-desc" style={{ marginBottom: 12 }}>{item.adoptionRequirements || '需年满18岁，有稳定住所与经济来源，接受回访。'}</p>

          <h3 className="section-title" style={{ marginBottom: 8 }}>链上标识</h3>
          {item.nft ? (
            <div className="onchain">
              <div>合约：{item.nft.contract}</div>
              <div>TokenID：{item.nft.tokenId}</div>
              <div>发布交易：{item.nft.txHash?.slice(0, 16)}...</div>
            </div>
          ) : (
            <div className="onchain">未上链信息</div>
          )}
        </div>
      </div>

      <h3 className="section-title" style={{ marginTop: 12, marginBottom: 8 }}>历史记录</h3>
      <div className="timeline">
        {(item.history || []).map((h, i) => (
          <div key={i} className="timeline-item">
            <div className="t-title">{h.type}</div>
            <div className="t-sub">by {h.by} · {new Date(h.at).toLocaleString()} · tx: {h.tx?.slice(0, 12)}...</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimalDetailPage;


