import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { donate, fetchDonationHistory, createProject, listProjects, persistDonation } from '../services/donation';
import { useAuth } from './AuthContext';

const DonationContext = createContext();

export const useDonation = () => {
  const ctx = useContext(DonationContext);
  if (!ctx) throw new Error('useDonation必须在DonationProvider内使用');
  return ctx;
};

export const DonationProvider = ({ children }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [history, setHistory] = useState([]);

  const refresh = useCallback(async () => {
    const ps = await listProjects();
    setProjects(ps);
    const hs = await fetchDonationHistory(user?.walletAddress);
    setHistory(hs);
  }, [user?.walletAddress]);

  useEffect(() => { refresh(); }, [refresh]);

  const makeDonation = useCallback(async ({ amount, method, projectId }) => {
    const res = await donate({ amount, method, projectId, from: user?.walletAddress || user?.userId || 'guest' });
    persistDonation(res);
    await refresh();
    return res;
  }, [refresh, user]);

  const addProject = useCallback(async ({ title, goal, description }) => {
    if (!user || user.userType !== '救助组织') throw new Error('仅救助组织可创建项目');
    const p = await createProject({ title, goal, description });
    await refresh();
    return p;
  }, [refresh, user]);

  const value = useMemo(() => ({ projects, history, makeDonation, addProject, refresh }), [projects, history, makeDonation, addProject, refresh]);

  return <DonationContext.Provider value={value}>{children}</DonationContext.Provider>;
};



