import React, { useState } from 'react';
import { getSystemImagesBySpecies } from '../data/systemImages';
import FileUpload from './FileUpload';

const ImageSelector = ({ species, onImageSelect, onCustomUrlAdd, onFilesUpload }) => {
  const [showSystemImages, setShowSystemImages] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);

  const systemImages = getSystemImagesBySpecies(species);

  const handleSystemImageSelect = (imageUrl) => {
    onImageSelect(imageUrl);
    setShowSystemImages(false);
  };

  const handleCustomUrlSubmit = (e) => {
    e.preventDefault();
    if (customUrl.trim()) {
      onCustomUrlAdd(customUrl.trim());
      setCustomUrl('');
      setShowCustomInput(false);
    }
  };

  const handleFilesSelected = (files) => {
    if (onFilesUpload) {
      onFilesUpload(files);
    }
  };

  return (
    <div className="image-selector">
      <div className="image-selector-buttons">
        <button 
          type="button" 
          className="auth-button"
          onClick={() => setShowSystemImages(!showSystemImages)}
        >
          {showSystemImages ? '隐藏系统图片' : '选择系统图片'}
        </button>
        <button 
          type="button" 
          className="auth-button"
          onClick={() => setShowFileUpload(!showFileUpload)}
        >
          {showFileUpload ? '隐藏文件上传' : '上传本地图片'}
        </button>
        <button 
          type="button" 
          className="auth-button"
          onClick={() => setShowCustomInput(!showCustomInput)}
        >
          {showCustomInput ? '隐藏自定义URL' : '添加自定义URL'}
        </button>
      </div>

      {showSystemImages && (
        <div className="system-images-grid">
          <h4 style={{ margin: '16px 0 8px 0', fontSize: '14px', color: '#666' }}>
            选择{species}的系统图片：
          </h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', 
            gap: '8px',
            maxHeight: '200px',
            overflowY: 'auto',
            padding: '8px',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            backgroundColor: '#f9f9f9'
          }}>
            {systemImages.map((image) => (
              <div 
                key={image.id}
                className="system-image-item"
                onClick={() => handleSystemImageSelect(image.url)}
                style={{
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '6px',
                  transition: 'background-color 0.2s',
                  textAlign: 'center'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#e3f2fd'}
                onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
              >
                <img 
                  src={image.url} 
                  alt={image.name}
                  style={{ 
                    width: '60px', 
                    height: '60px', 
                    objectFit: 'cover', 
                    borderRadius: '4px',
                    border: '1px solid #ddd'
                  }}
                />
                <div style={{ 
                  fontSize: '10px', 
                  color: '#666', 
                  marginTop: '2px',
                  wordBreak: 'break-all'
                }}>
                  {image.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showFileUpload && (
        <div className="file-upload-section" style={{ marginTop: '16px' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666' }}>
            上传本地图片文件：
          </h4>
          <FileUpload 
            onFilesSelected={handleFilesSelected}
            maxFiles={5}
            maxSizeMB={5}
          />
        </div>
      )}

      {showCustomInput && (
        <div className="custom-url-input" style={{ marginTop: '16px' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666' }}>
            添加自定义图片URL：
          </h4>
          <form onSubmit={handleCustomUrlSubmit} style={{ display: 'flex', gap: '8px' }}>
            <input 
              className="form-input"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="auth-button">
              添加
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ImageSelector;
