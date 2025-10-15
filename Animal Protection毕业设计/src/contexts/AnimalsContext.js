import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { sampleAnimals } from '../data/mock';
import { mintAnimalNFT, recordAdoptionApplication } from '../services/blockchain';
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
  const [likes, setLikes] = useState(() => JSON.parse(localStorage.getItem('likes') || '{}'));

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('animals') || 'null');
    setAnimals(saved || sampleAnimals);
  }, []);

  useEffect(() => {
    localStorage.setItem('animals', JSON.stringify(animals));
  }, [animals]);

  useEffect(() => {
    localStorage.setItem('likes', JSON.stringify(likes));
  }, [likes]);

  const toggleLike = useCallback((id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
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
    setAnimals((prev) => [newItem, ...prev]);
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

  const findById = useCallback((id) => animals.find((a) => a.id === id), [animals]);

  const value = useMemo(() => ({ animals, likes, toggleLike, publishAnimal, applyForAdoption, findById }), [animals, likes, toggleLike, publishAnimal, applyForAdoption, findById]);

  return (
    <AnimalsContext.Provider value={value}>
      {children}
    </AnimalsContext.Provider>
  );
};


