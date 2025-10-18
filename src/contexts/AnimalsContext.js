import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { sampleAnimals } from '../data/mock';
import { mintAnimalNFT, recordAdoptionApplication } from '../services/blockchain';
import { useAuth } from './AuthContext';
import { ImageStorage } from '../utils/imageStorage';
import { AnimalsAPI } from '../services/api';

const AnimalsContext = createContext();

export const useAnimals = () => {
  const ctx = useContext(AnimalsContext);
  if (!ctx) throw new Error('useAnimals必须在AnimalsProvider内使用');
  return ctx;
};

export const AnimalsProvider = ({ children }) => {
  const { user } = useAuth();
  const [animals, setAnimals] = useState([]);
  const [likes, setLikes] = useState(() => JSON.parse(localStorage.getItem('likes') || '{}'));
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '{}'));

  useEffect(() => {
    const loadAnimals = async () => {
      try {
        // 优先从API加载
        try {
          const apiAnimals = await AnimalsAPI.list();
          if (apiAnimals && apiAnimals.length) {
            setAnimals(apiAnimals);
            // 同步到本地持久化
            await ImageStorage.saveToIndexedDB(apiAnimals);
            localStorage.setItem('animals', JSON.stringify(apiAnimals));
            return;
          }
        } catch (_) { /* 无需报错，继续走本地 */ }

        // 首先尝试从IndexedDB加载
        const indexedData = await ImageStorage.loadFromIndexedDB();
        if (indexedData && indexedData.length > 0) {
          setAnimals(indexedData);
          console.log('从IndexedDB加载动物数据:', indexedData.length, '只');
          return;
        }
        
        // 如果IndexedDB没有数据，从localStorage加载
        const saved = JSON.parse(localStorage.getItem('animals') || 'null');
        if (saved && saved.length > 0) {
          setAnimals(saved);
          console.log('从localStorage加载动物数据:', saved.length, '只');
          // 同时保存到IndexedDB
          await ImageStorage.saveToIndexedDB(saved);
        } else {
          setAnimals(sampleAnimals);
          console.log('使用示例数据');
        }
      } catch (error) {
        console.error('加载动物数据失败:', error);
        setAnimals(sampleAnimals);
      }
    };
    
    loadAnimals();
  }, []);

  useEffect(() => {
    const saveAnimals = async () => {
      try {
        // 同步到API（尽力而为）
        try {
          const existing = await AnimalsAPI.list();
          const existingIds = new Set(existing.map(a => a.id));
          for (const a of animals) {
            if (existingIds.has(a.id)) {
              await AnimalsAPI.update(a.id, a);
            } else {
              await AnimalsAPI.create(a);
            }
          }
        } catch(_) { /* 离线或API未启动，忽略 */ }

        // 检查存储使用情况
        const storageInfo = ImageStorage.checkStorageUsage();
        console.log('存储使用情况:', storageInfo);
        
        if (storageInfo.isNearLimit) {
          console.warn('存储空间接近限制，进行清理...');
          ImageStorage.cleanupStorage();
        }
        
        // 保存到localStorage
        localStorage.setItem('animals', JSON.stringify(animals));
        
        // 同时保存到IndexedDB（更可靠）
        await ImageStorage.saveToIndexedDB(animals);
        
        console.log('动物数据已保存:', animals.length, '只');
      } catch (error) {
        if (error.name === 'QuotaExceededError') {
          console.warn('localStorage空间不足，尝试清理...');
          ImageStorage.cleanupStorage();
          try {
            // 只保存基本信息，移除图片数据
            const simplifiedAnimals = animals.map(animal => ({
              ...animal,
              media: animal.media ? animal.media.slice(0, 1) : [],
              cover: animal.cover || ''
            }));
            localStorage.setItem('animals', JSON.stringify(simplifiedAnimals));
            await ImageStorage.saveToIndexedDB(simplifiedAnimals);
            console.log('已清理图片数据并保存基本信息');
          } catch (retryError) {
            console.error('清理后仍无法保存:', retryError);
          }
        } else {
          console.error('保存动物数据失败:', error);
        }
      }
    };
    
    if (animals.length > 0) {
      saveAnimals();
    }
  }, [animals]);

  useEffect(() => {
    localStorage.setItem('likes', JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleLike = useCallback((id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const publishAnimal = useCallback(async ({ name, species, city, status, description, media, healthReport }) => {
    if (!user || user.userType !== '救助组织') {
      throw new Error('仅救助组织可发布动物');
    }
    const metadataURI = 'ipfs://mock/' + Math.random().toString(36).slice(2);
    const nft = await mintAnimalNFT({ name, species, metadataURI });
    const newItem = {
      id: 'nft-' + nft.tokenId,
      name,
      species,
      status,
      city,
      age: '',
      cover: media && media.length ? media[0] : '',
      media,
      healthReport,
      description,
      nft,
      history: [{ type: '发布', by: user.userId, at: new Date().toISOString(), tx: nft.txHash }],
      adoptionRequirements: '需年满18岁，有稳定住所与经济来源，接受回访。'
    };
    
    console.log('发布新动物:', newItem);
    setAnimals((prev) => {
      const updated = [newItem, ...prev];
      console.log('更新后的动物列表:', updated);
      return updated;
    });
    return newItem;
  }, [user]);

  const applyForAdoption = useCallback(async ({ animalId, profile, motivation }) => {
    if (!user || user.userType !== '领养人') {
      throw new Error('仅领养人可提交申请');
    }
    const rec = await recordAdoptionApplication({ animalId, applicant: { userId: user.userId, profile, motivation } });
    setAnimals((prev) => prev.map((a) => a.id === animalId ? {
      ...a,
      history: [
        { type: '领养申请', by: user.userId, at: new Date().toISOString(), tx: rec.txHash, matchedOrgId: rec.matchedOrgId },
        ...(a.history || [])
      ]
    } : a));
    return rec;
  }, [user]);

  const updateAnimal = useCallback(async ({ id, name, species, city, status, description, media, healthReport }) => {
    if (!user || user.userType !== '救助组织') {
      throw new Error('仅救助组织可修改动物信息');
    }
    
    const animal = animals.find(a => a.id === id);
    if (!animal) {
      throw new Error('动物不存在');
    }
    
    // 检查是否是发布者本人
    const isPublisher = animal.history && animal.history.some(h => h.type === '发布' && h.by === user.userId);
    if (!isPublisher) {
      throw new Error('只能修改自己发布的动物');
    }

    const updatedAnimal = {
      ...animal,
      name,
      species,
      city,
      status,
      description,
      media,
      healthReport,
      cover: media && media.length ? media[0] : animal.cover,
      history: [
        { type: '信息更新', by: user.userId, at: new Date().toISOString(), tx: 'mock-update-tx' },
        ...(animal.history || [])
      ]
    };

    setAnimals((prev) => prev.map((a) => a.id === id ? updatedAnimal : a));
    return updatedAnimal;
  }, [user, animals]);

  const deleteAnimal = useCallback(async (id) => {
    if (!user || user.userType !== '救助组织') {
      throw new Error('仅救助组织可删除动物信息');
    }
    
    const animal = animals.find(a => a.id === id);
    if (!animal) {
      throw new Error('动物不存在');
    }
    
    // 检查是否是发布者本人
    const isPublisher = animal.history && animal.history.some(h => h.type === '发布' && h.by === user.userId);
    if (!isPublisher) {
      throw new Error('只能删除自己发布的动物');
    }

    setAnimals((prev) => prev.filter((a) => a.id !== id));
    return true;
  }, [user, animals]);

  const getUserAnimals = useCallback(() => {
    if (!user || user.userType !== '救助组织') {
      return [];
    }
    return animals.filter(animal => 
      animal.history && animal.history.some(h => h.type === '发布' && h.by === user.userId)
    );
  }, [user, animals]);

  const findById = useCallback((id) => animals.find((a) => a.id === id), [animals]);

  const value = useMemo(() => ({ 
    animals, 
    likes, 
    favorites,
    toggleLike, 
    toggleFavorite,
    publishAnimal, 
    applyForAdoption, 
    updateAnimal,
    deleteAnimal,
    getUserAnimals,
    findById 
  }), [animals, likes, favorites, toggleLike, toggleFavorite, publishAnimal, applyForAdoption, updateAnimal, deleteAnimal, getUserAnimals, findById]);

  return (
    <AnimalsContext.Provider value={value}>
      {children}
    </AnimalsContext.Provider>
  );
};


