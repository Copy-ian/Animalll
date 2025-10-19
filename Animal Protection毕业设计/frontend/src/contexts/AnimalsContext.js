import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { animalsAPI } from '../services/api';
import { useAuth } from './AuthContext';

const AnimalsContext = createContext();

export const useAnimals = () => {
  const ctx = useContext(AnimalsContext);
  if (!ctx) throw new Error('useAnimals必须在AnimalsProvider内使用');
  return ctx;
};

export const AnimalsProvider = ({ children }) => {
  const { user } = useAuth();
  const [animals, setAnimals] = useState([]);
  const [likes, setLikes] = useState({});
  const [favorites, setFavorites] = useState({});
  const [loading, setLoading] = useState(false);

  // 加载动物列表
  const loadAnimals = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      const response = await animalsAPI.getAnimals(params);
      if (response.success) {
        setAnimals(response.data.animals);
      }
    } catch (error) {
      console.error('加载动物列表失败:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnimals();
  }, [loadAnimals]);

  const toggleLike = useCallback(async (id) => {
    try {
      const response = await animalsAPI.toggleLike(id);
      if (response.success) {
        setLikes((prev) => ({ ...prev, [id]: response.data.isLiked }));
      }
    } catch (error) {
      console.error('点赞操作失败:', error);
    }
  }, []);

  const toggleFavorite = useCallback(async (id) => {
    try {
      const response = await animalsAPI.toggleFavorite(id);
      if (response.success) {
        setFavorites((prev) => ({ ...prev, [id]: response.data.isFavorited }));
      }
    } catch (error) {
      console.error('收藏操作失败:', error);
    }
  }, []);

  const publishAnimal = useCallback(async (animalData) => {
    try {
      const response = await animalsAPI.publishAnimal(animalData);
      if (response.success) {
        setAnimals((prev) => [response.data.animal, ...prev]);
        return response.data.animal;
      }
      throw new Error(response.message);
    } catch (error) {
      console.error('发布动物信息失败:', error);
      throw error;
    }
  }, []);

  const applyForAdoption = useCallback(async ({ animalId, profile, motivation }) => {
    try {
      const response = await animalsAPI.applyAdoption(animalId, { profile, motivation });
      if (response.success) {
        // 重新加载动物列表以获取最新状态
        await loadAnimals();
        return response.data;
      }
      throw new Error(response.message);
    } catch (error) {
      console.error('领养申请失败:', error);
      throw error;
    }
  }, [loadAnimals]);

  const findById = useCallback((id) => animals.find((a) => (a._id === id) || (a.id === id)), [animals]);

  const value = useMemo(() => ({ 
    animals, 
    likes, 
    favorites,
    loading,
    loadAnimals,
    toggleLike, 
    toggleFavorite,
    publishAnimal, 
    applyForAdoption, 
    findById 
  }), [animals, likes, favorites, loading, loadAnimals, toggleLike, toggleFavorite, publishAnimal, applyForAdoption, findById]);

  return (
    <AnimalsContext.Provider value={value}>
      {children}
    </AnimalsContext.Provider>
  );
};


