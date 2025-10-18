import React, { useState, useRef } from 'react';
import { compressImages, checkLocalStorageUsage, cleanupLocalStorage } from '../utils/imageUtils';

const FileUpload = ({ onFilesSelected, maxFiles = 5, maxSizeMB = 5 }) => {
  const [dragActive, setDragActive] = useState(false);
  const [previewImages, setPreviewImages] = useState([]);
  const fileInputRef = useRef(null);

  const acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

  const validateFile = (file) => {
    if (!acceptedTypes.includes(file.type)) {
      throw new Error(`不支持的文件类型: ${file.type}。请选择 JPG、PNG、GIF 或 WebP 格式的图片。`);
    }
    
    if (file.size > maxSizeMB * 1024 * 1024) {
      throw new Error(`文件大小超过限制: ${maxSizeMB}MB。当前文件大小: ${(file.size / 1024 / 1024).toFixed(2)}MB`);
    }
    
    return true;
  };

  const processFiles = async (files) => {
    const validFiles = [];
    const errors = [];

    // 检查localStorage使用情况
    const storageInfo = checkLocalStorageUsage();
    if (storageInfo.isNearLimit) {
      const shouldCleanup = window.confirm(
        `本地存储空间不足 (已使用 ${storageInfo.usedMB}MB/${storageInfo.maxMB}MB)。\n` +
        `是否清理旧的图片数据以释放空间？`
      );
      if (shouldCleanup) {
        cleanupLocalStorage();
      }
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        validateFile(file);
        validFiles.push(file);
      } catch (error) {
        errors.push(`${file.name}: ${error.message}`);
      }
    }

    if (errors.length > 0) {
      alert('文件验证失败:\n' + errors.join('\n'));
    }

    if (validFiles.length > 0) {
      try {
        // 压缩图片
        const compressedResults = await compressImages(validFiles);
        
        // 创建预览
        const previews = compressedResults.map(result => ({
          id: Math.random().toString(36).substr(2, 9),
          file: result.file,
          url: result.dataUrl,
          name: result.file.name,
          size: result.compressedSize,
          originalSize: result.originalSize,
          compressionRatio: result.compressionRatio
        }));
        
        setPreviewImages(prev => [...prev, ...previews]);
        onFilesSelected(compressedResults.map(r => r.file));
        
        // 显示压缩信息
        const totalOriginalSize = compressedResults.reduce((sum, r) => sum + r.originalSize, 0);
        const totalCompressedSize = compressedResults.reduce((sum, r) => sum + r.compressedSize, 0);
        const totalCompressionRatio = ((totalOriginalSize - totalCompressedSize) / totalOriginalSize * 100).toFixed(1);
        
        if (totalCompressionRatio > 0) {
          console.log(`图片压缩完成: 原始大小 ${(totalOriginalSize / 1024 / 1024).toFixed(2)}MB, 压缩后 ${(totalCompressedSize / 1024 / 1024).toFixed(2)}MB, 压缩率 ${totalCompressionRatio}%`);
        }
      } catch (error) {
        console.error('图片压缩失败:', error);
        alert('图片处理失败，请重试');
      }
    }
  };

  const createPreview = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          id: Math.random().toString(36).substr(2, 9),
          file: file,
          url: e.target.result,
          name: file.name,
          size: file.size
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      if (previewImages.length + files.length > maxFiles) {
        alert(`最多只能上传 ${maxFiles} 张图片`);
        return;
      }
      processFiles(files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const files = Array.from(e.target.files);
      if (previewImages.length + files.length > maxFiles) {
        alert(`最多只能上传 ${maxFiles} 张图片`);
        return;
      }
      processFiles(files);
    }
  };

  const removePreview = (id) => {
    setPreviewImages(prev => prev.filter(img => img.id !== id));
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="file-upload-container">
      {/* 文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        onChange={handleFileInput}
        style={{ display: 'none' }}
      />

      {/* 拖拽上传区域 */}
      <div
        className={`file-upload-area ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <div className="file-upload-content">
          <div className="file-upload-icon">📁</div>
          <div className="file-upload-text">
            <div className="file-upload-title">
              {dragActive ? '松开鼠标上传图片' : '点击或拖拽上传图片'}
            </div>
            <div className="file-upload-subtitle">
              支持 JPG、PNG、GIF、WebP 格式，单个文件不超过 {maxSizeMB}MB
            </div>
            <div className="file-upload-subtitle">
              最多可上传 {maxFiles} 张图片
            </div>
          </div>
        </div>
      </div>

      {/* 预览区域 */}
      {previewImages.length > 0 && (
        <div className="file-preview-container">
          <div className="file-preview-header">
            <span>已选择的图片 ({previewImages.length}/{maxFiles})</span>
          </div>
          <div className="file-preview-grid">
            {previewImages.map((preview) => (
              <div key={preview.id} className="file-preview-item">
                <img
                  src={preview.url}
                  alt={preview.name}
                  className="file-preview-image"
                />
                <div className="file-preview-info">
                  <div className="file-preview-name" title={preview.name}>
                    {preview.name.length > 15 
                      ? preview.name.substring(0, 15) + '...' 
                      : preview.name
                    }
                  </div>
                  <div className="file-preview-size">
                    {(preview.size / 1024 / 1024).toFixed(2)}MB
                    {preview.compressionRatio > 0 && (
                      <span style={{ color: '#28a745', fontSize: '10px' }}>
                        (压缩{preview.compressionRatio}%)
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className="file-preview-remove"
                  onClick={() => removePreview(preview.id)}
                  title="删除图片"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
