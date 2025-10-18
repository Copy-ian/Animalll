// 系统预设的动物图片库
export const systemImages = {
  cat: [
    {
      id: 'cat1',
      url: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?q=80&w=400&auto=format&fit=crop',
      name: '橘猫'
    },
    {
      id: 'cat2', 
      url: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=400&auto=format&fit=crop',
      name: '白猫'
    },
    {
      id: 'cat3',
      url: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=400&auto=format&fit=crop',
      name: '黑猫'
    },
    {
      id: 'cat4',
      url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=400&auto=format&fit=crop',
      name: '花猫'
    },
    {
      id: 'cat5',
      url: 'https://images.unsplash.com/photo-1571566882372-1598d88abd90?q=80&w=400&auto=format&fit=crop',
      name: '灰猫'
    },
    {
      id: 'cat6',
      url: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?q=80&w=400&auto=format&fit=crop',
      name: '三花猫'
    }
  ],
  dog: [
    {
      id: 'dog1',
      url: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=400&auto=format&fit=crop',
      name: '金毛'
    },
    {
      id: 'dog2',
      url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=400&auto=format&fit=crop',
      name: '哈士奇'
    },
    {
      id: 'dog3',
      url: 'https://images.unsplash.com/photo-1583337130417-b6a4aae1c304?q=80&w=400&auto=format&fit=crop',
      name: '拉布拉多'
    },
    {
      id: 'dog4',
      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=400&auto=format&fit=crop',
      name: '泰迪'
    },
    {
      id: 'dog5',
      url: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=400&auto=format&fit=crop',
      name: '边牧'
    },
    {
      id: 'dog6',
      url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=400&auto=format&fit=crop',
      name: '德牧'
    }
  ],
  rabbit: [
    {
      id: 'rabbit1',
      url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=400&auto=format&fit=crop',
      name: '白兔'
    },
    {
      id: 'rabbit2',
      url: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?q=80&w=400&auto=format&fit=crop',
      name: '灰兔'
    },
    {
      id: 'rabbit3',
      url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=400&auto=format&fit=crop',
      name: '花兔'
    },
    {
      id: 'rabbit4',
      url: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=400&auto=format&fit=crop',
      name: '长毛兔'
    }
  ],
  bird: [
    {
      id: 'bird1',
      url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=400&auto=format&fit=crop',
      name: '鹦鹉'
    },
    {
      id: 'bird2',
      url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=400&auto=format&fit=crop',
      name: '金丝雀'
    },
    {
      id: 'bird3',
      url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=400&auto=format&fit=crop',
      name: '文鸟'
    },
    {
      id: 'bird4',
      url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=400&auto=format&fit=crop',
      name: '虎皮鹦鹉'
    }
  ],
  reptile: [
    {
      id: 'reptile1',
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=400&auto=format&fit=crop',
      name: '蜥蜴'
    },
    {
      id: 'reptile2',
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=400&auto=format&fit=crop',
      name: '龟'
    },
    {
      id: 'reptile3',
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=400&auto=format&fit=crop',
      name: '蛇'
    }
  ],
  other: [
    {
      id: 'other1',
      url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400&auto=format&fit=crop',
      name: '仓鼠'
    },
    {
      id: 'other2',
      url: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=400&auto=format&fit=crop',
      name: '龙猫'
    },
    {
      id: 'other3',
      url: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=400&auto=format&fit=crop',
      name: '刺猬'
    }
  ]
};

// 根据动物种类获取对应的系统图片
export const getSystemImagesBySpecies = (species) => {
  const speciesMap = {
    '猫': 'cat',
    '狗': 'dog', 
    '兔': 'rabbit',
    '鸟': 'bird',
    '爬宠': 'reptile',
    '其他': 'other'
  };
  
  return systemImages[speciesMap[species]] || systemImages.other;
};

// 获取所有系统图片
export const getAllSystemImages = () => {
  return Object.values(systemImages).flat();
};
