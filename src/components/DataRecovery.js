import React, { useState, useEffect } from 'react';
import { ImageStorage } from '../utils/imageStorage';

const DataRecovery = ({ onRecoveryComplete }) => {
  const [recoveryStatus, setRecoveryStatus] = useState('idle'); // idle, scanning, found, recovered, error
  const [foundData, setFoundData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    scanForData();
  }, []);

  const scanForData = async () => {
    setRecoveryStatus('scanning');
    setError(null);

    try {
      // 检查localStorage中的数据
      const localData = localStorage.getItem('animals');
      if (localData) {
        const parsed = JSON.parse(localData);
        if (parsed && parsed.length > 0) {
          setFoundData({
            source: 'localStorage',
            count: parsed.length,
            data: parsed,
            hasImages: parsed.some(animal => animal.media && animal.media.length > 0)
          });
          setRecoveryStatus('found');
          return;
        }
      }

      // 检查IndexedDB中的数据
      try {
        const indexedData = await ImageStorage.loadFromIndexedDB();
        if (indexedData && indexedData.length > 0) {
          setFoundData({
            source: 'indexedDB',
            count: indexedData.length,
            data: indexedData,
            hasImages: indexedData.some(animal => animal.media && animal.media.length > 0)
          });
          setRecoveryStatus('found');
          return;
        }
      } catch (e) {
        console.log('IndexedDB检查失败:', e);
      }

      // 检查浏览器缓存中是否有备份
      const backupKeys = Object.keys(localStorage).filter(key => 
        key.includes('animals') || key.includes('backup')
      );
      
      if (backupKeys.length > 0) {
        const backupData = backupKeys.map(key => ({
          key,
          data: JSON.parse(localStorage.getItem(key) || '[]'),
          size: localStorage.getItem(key)?.length || 0
        })).filter(item => item.data.length > 0);

        if (backupData.length > 0) {
          const largestBackup = backupData.reduce((max, current) => 
            current.size > max.size ? current : max
          );
          
          setFoundData({
            source: 'backup',
            count: largestBackup.data.length,
            data: largestBackup.data,
            hasImages: largestBackup.data.some(animal => animal.media && animal.media.length > 0),
            backupKey: largestBackup.key
          });
          setRecoveryStatus('found');
          return;
        }
      }

      setRecoveryStatus('notfound');
    } catch (error) {
      console.error('数据扫描失败:', error);
      setError(error.message);
      setRecoveryStatus('error');
    }
  };

  const recoverData = async () => {
    if (!foundData) return;

    try {
      setRecoveryStatus('recovering');
      
      // 恢复数据到当前系统
      if (foundData.source === 'localStorage' || foundData.source === 'backup') {
        localStorage.setItem('animals', JSON.stringify(foundData.data));
      }
      
      // 同时保存到IndexedDB
      await ImageStorage.saveToIndexedDB(foundData.data);
      
      setRecoveryStatus('recovered');
      onRecoveryComplete && onRecoveryComplete(foundData.count);
      
      // 刷新页面以加载恢复的数据
      setTimeout(() => {
        window.location.reload();
      }, 2000);
      
    } catch (error) {
      console.error('数据恢复失败:', error);
      setError(error.message);
      setRecoveryStatus('error');
    }
  };

  const renderStatus = () => {
    switch (recoveryStatus) {
      case 'scanning':
        return (
          <div className="recovery-status scanning">
            <div className="spinner" />
            <p>正在扫描数据...</p>
          </div>
        );
      
      case 'found':
        return (
          <div className="recovery-status found">
            <div className="success-icon">✅</div>
            <h4>找到数据！</h4>
            <div className="data-info">
              <p><strong>数据源:</strong> {foundData.source}</p>
              <p><strong>动物数量:</strong> {foundData.count} 只</p>
              <p><strong>包含图片:</strong> {foundData.hasImages ? '是' : '否'}</p>
            </div>
            <button 
              className="auth-button"
              onClick={recoverData}
            >
              恢复数据
            </button>
          </div>
        );
      
      case 'recovered':
        return (
          <div className="recovery-status recovered">
            <div className="success-icon">🎉</div>
            <h4>数据恢复成功！</h4>
            <p>已恢复 {foundData.count} 只动物的信息</p>
            <p>页面将自动刷新...</p>
          </div>
        );
      
      case 'notfound':
        return (
          <div className="recovery-status notfound">
            <div className="warning-icon">⚠️</div>
            <h4>未找到数据</h4>
            <p>没有找到可恢复的动物数据</p>
            <button 
              className="auth-button secondary"
              onClick={scanForData}
            >
              重新扫描
            </button>
          </div>
        );
      
      case 'error':
        return (
          <div className="recovery-status error">
            <div className="error-icon">❌</div>
            <h4>扫描失败</h4>
            <p>错误: {error}</p>
            <button 
              className="auth-button secondary"
              onClick={scanForData}
            >
              重试
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="data-recovery">
      <h3>数据恢复工具</h3>
      <p>帮助您找回可能丢失的动物数据</p>
      {renderStatus()}
    </div>
  );
};

export default DataRecovery;
