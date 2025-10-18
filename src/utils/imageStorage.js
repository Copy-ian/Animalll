// 图片存储管理工具
export const ImageStorage = {
  // 将图片转换为Base64并压缩
  async compressAndStoreImage(file, maxWidth = 800, maxHeight = 600, quality = 0.8) {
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

        canvas.width = width;
        canvas.height = height;

        // 绘制压缩后的图片
        ctx.drawImage(img, 0, 0, width, height);

        // 转换为Data URL
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        
        resolve({
          originalSize: file.size,
          compressedSize: compressedDataUrl.length,
          dataUrl: compressedDataUrl,
          compressionRatio: ((file.size - compressedDataUrl.length) / file.size * 100).toFixed(1)
        });
      };

      img.onerror = () => reject(new Error('图片加载失败'));
      img.src = URL.createObjectURL(file);
    });
  },

  // 检查localStorage使用情况
  checkStorageUsage() {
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
      isNearLimit: totalSize > (maxSize * 1024 * 1024 * 0.8)
    };
  },

  // 清理存储空间
  cleanupStorage() {
    const keysToCheck = ['animals', 'likes'];
    let cleaned = false;
    
    keysToCheck.forEach(key => {
      const data = localStorage.getItem(key);
      if (data && data.length > 1024 * 1024) { // 大于1MB的数据
        try {
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed)) {
            // 如果是动物数据，只保留基本信息，移除图片
            const cleanedData = parsed.map(animal => ({
              ...animal,
              media: [], // 清空图片数组
              cover: '' // 清空封面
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
  },

  // 保存动物数据到IndexedDB（更可靠的存储）
  async saveToIndexedDB(animals) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('AnimalProtectionDB', 1);
      
      request.onerror = () => reject(request.error);
      
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(['animals'], 'readwrite');
        const store = transaction.objectStore('animals');
        
        const saveRequest = store.put(animals, 'animalsData');
        saveRequest.onsuccess = () => resolve();
        saveRequest.onerror = () => reject(saveRequest.error);
      };
      
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('animals')) {
          db.createObjectStore('animals');
        }
      };
    });
  },

  // 从IndexedDB加载动物数据
  async loadFromIndexedDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('AnimalProtectionDB', 1);
      
      request.onerror = () => reject(request.error);
      
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(['animals'], 'readonly');
        const store = transaction.objectStore('animals');
        
        const getRequest = store.get('animalsData');
        getRequest.onsuccess = () => resolve(getRequest.result || []);
        getRequest.onerror = () => reject(getRequest.error);
      };
      
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('animals')) {
          db.createObjectStore('animals');
        }
      };
    });
  }
};
