import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth必须在AuthProvider内部使用');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 用户身份类型
  const userTypes = {
    ALL_USERS: '所有用户',
    RESCUE_ORGANIZATION: '救助组织',
    ADOPTER: '领养人',
    DONOR: '捐赠者'
  };

  // 模拟用户数据存储（实际项目中应该连接到后端API）
  const users = JSON.parse(localStorage.getItem('users') || '[]');

  useEffect(() => {
    // 检查本地存储中是否有用户信息
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const register = async (userData) => {
    try {
      // 检查用户ID是否已存在
      const existingUser = users.find(u => u.userId === userData.userId);
      if (existingUser) {
        throw new Error('用户ID已存在，请选择其他ID');
      }

      // 检查邮箱是否已存在
      const existingEmail = users.find(u => u.email === userData.email);
      if (existingEmail) {
        throw new Error('邮箱已被注册，请使用其他邮箱');
      }

      // 创建新用户
      const newUser = {
        id: Date.now().toString(),
        userId: userData.userId,
        phone: userData.phone,
        email: userData.email,
        userType: userData.userType,
        createdAt: new Date().toISOString()
      };

      // 保存到本地存储
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      setUser(newUser);
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const login = async (userId, password, userType) => {
    try {
      // 在实际项目中，这里应该验证密码
      // 现在只是简单检查用户是否存在
      const foundUser = users.find(u => 
        u.userId === userId && u.userType === userType
      );

      if (!foundUser) {
        throw new Error('用户ID或身份类型不正确');
      }

      // 保存当前用户到本地存储
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      setUser(foundUser);
      
      return { success: true, user: foundUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  // 更新当前用户资料并持久化
  const updateUser = async (partial) => {
    if (!user) return { success: false, error: '未登录' };
    try {
      const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const idx = allUsers.findIndex(u => u.id === user.id);
      if (idx === -1) return { success: false, error: '用户不存在' };

      const updatedUser = { ...allUsers[idx], ...partial };
      allUsers[idx] = updatedUser;
      localStorage.setItem('users', JSON.stringify(allUsers));
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      return { success: true, user: updatedUser };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  const value = {
    user,
    userTypes,
    register,
    login,
    logout,
    loading,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};



