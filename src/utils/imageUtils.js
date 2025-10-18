// 图片压缩工具函数
export const compressImage = (file, maxWidth = 800, maxHeight = 600, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // 计算压缩后的尺寸
      let { width, height } = img;
      
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = width * ratio;
        height = height * ratio;
      }

      // 设置canvas尺寸
      canvas.width = width;
      canvas.height = height;

      // 绘制压缩后的图片
      ctx.drawImage(img, 0, 0, width, height);

      // 转换为Data URL
      const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
      
      // 创建新的文件对象
      canvas.toBlob((blob) => {
        const compressedFile = new File([blob], file.name, {
          type: 'image/jpeg',
          lastModified: Date.now()
        });
        
        resolve({
          file: compressedFile,
          dataUrl: compressedDataUrl,
          originalSize: file.size,
          compressedSize: blob.size,
          compressionRatio: ((file.size - blob.size) / file.size * 100).toFixed(1)
        });
      }, 'image/jpeg', quality);
    };

    img.onerror = () => reject(new Error('图片加载失败'));
    img.src = URL.createObjectURL(file);
  });
};

// 批量压缩图片
export const compressImages = async (files, maxWidth = 800, maxHeight = 600, quality = 0.8) => {
  const results = [];
  
  for (const file of files) {
    try {
      const result = await compressImage(file, maxWidth, maxHeight, quality);
      results.push(result);
    } catch (error) {
      console.error('压缩图片失败:', file.name, error);
      // 如果压缩失败，使用原始文件
      const reader = new FileReader();
      reader.onload = (e) => {
        results.push({
          file: file,
          dataUrl: e.target.result,
          originalSize: file.size,
          compressedSize: file.size,
          compressionRatio: 0
        });
      };
      reader.readAsDataURL(file);
    }
  }
  
  return results;
};

// 检查localStorage使用情况
export const checkLocalStorageUsage = () => {
  let totalSize = 0;
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      totalSize += localStorage[key].length;
    }
  }
  
  const sizeInMB = (totalSize / 1024 / 1024).toFixed(2);
  const maxSize = 5; // localStorage通常限制在5MB
  
  return {
    used: totalSize,
    usedMB: sizeInMB,
    maxMB: maxSize,
    percentage: (totalSize / (maxSize * 1024 * 1024) * 100).toFixed(1),
    isNearLimit: totalSize > (maxSize * 1024 * 1024 * 0.8) // 超过80%时警告
  };
};

// 清理localStorage中的大文件
export const cleanupLocalStorage = () => {
  const keysToCheck = ['animals', 'likes'];
  let cleaned = false;
  
  keysToCheck.forEach(key => {
    const data = localStorage.getItem(key);
    if (data && data.length > 1024 * 1024) { // 大于1MB的数据
      try {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          // 如果是动物数据，移除图片数据
          const cleanedData = parsed.map(animal => ({
            ...animal,
            media: animal.media ? animal.media.slice(0, 1) : [], // 只保留第一张图片
            cover: animal.cover || ''
          }));
          localStorage.setItem(key, JSON.stringify(cleanedData));
          cleaned = true;
        }
      } catch (e) {
        console.error('清理localStorage失败:', e);
      }
    }
  });
  
  return cleaned;
};
