import React, { useState, useEffect } from 'react';
import { ImageStorage } from '../utils/imageStorage';

const StorageManager = ({ onStorageCleared }) => {
  const [storageInfo, setStorageInfo] = useState(null);
  const [isCleaning, setIsCleaning] = useState(false);

  useEffect(() => {
    updateStorageInfo();
  }, []);

  const updateStorageInfo = () => {
    const info = ImageStorage.checkStorageUsage();
    setStorageInfo(info);
  };

  const handleCleanup = async () => {
    setIsCleaning(true);
    try {
      ImageStorage.cleanupStorage();
      updateStorageInfo();
      onStorageCleared && onStorageCleared();
      alert('存储空间清理完成！');
    } catch (error) {
      console.error('清理失败:', error);
      alert('清理失败，请重试');
    } finally {
      setIsCleaning(false);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('确定要清空所有本地数据吗？这将删除所有已保存的动物信息和设置。')) {
      try {
        localStorage.clear();
        updateStorageInfo();
        onStorageCleared && onStorageCleared();
        alert('所有本地数据已清空！');
      } catch (error) {
        console.error('清空失败:', error);
        alert('清空失败，请重试');
      }
    }
  };

  if (!storageInfo) return null;

  const getStatusColor = () => {
    if (storageInfo.percentage > 90) return '#dc3545'; // 红色
    if (storageInfo.percentage > 70) return '#ffc107'; // 黄色
    return '#28a745'; // 绿色
  };

  return (
    <div className="storage-manager">
      <div className="storage-info">
        <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#2d3748' }}>
          本地存储使用情况
        </h4>
        
        <div className="storage-bar">
          <div className="storage-bar-bg">
            <div 
              className="storage-bar-fill"
              style={{ 
                width: `${Math.min(storageInfo.percentage, 100)}%`,
                backgroundColor: getStatusColor()
              }}
            />
          </div>
          <div className="storage-text">
            {storageInfo.usedMB}MB / {storageInfo.maxMB}MB ({storageInfo.percentage}%)
          </div>
        </div>

        {storageInfo.isNearLimit && (
          <div style={{ 
            fontSize: '12px', 
            color: '#dc3545', 
            marginTop: '8px',
            padding: '8px',
            backgroundColor: '#f8d7da',
            borderRadius: '4px'
          }}>
            ⚠️ 存储空间不足，建议清理旧数据
          </div>
        )}
      </div>

      <div className="storage-actions" style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
        <button 
          className="auth-button"
          onClick={handleCleanup}
          disabled={isCleaning}
          style={{ 
            padding: '6px 12px', 
            fontSize: '12px',
            backgroundColor: '#17a2b8'
          }}
        >
          {isCleaning ? '清理中...' : '清理图片'}
        </button>
        
        <button 
          className="auth-button"
          onClick={handleClearAll}
          style={{ 
            padding: '6px 12px', 
            fontSize: '12px',
            backgroundColor: '#dc3545'
          }}
        >
          清空所有
        </button>
        
        <button 
          className="auth-button"
          onClick={updateStorageInfo}
          style={{ 
            padding: '6px 12px', 
            fontSize: '12px',
            backgroundColor: '#6c757d'
          }}
        >
          刷新
        </button>
      </div>
    </div>
  );
};

export default StorageManager;
