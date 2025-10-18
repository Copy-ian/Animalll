export const animalCategories = [
  '猫', '狗', '兔', '鸟', '爬宠', '其他'
];

export const animalStatuses = [
  '可领养', '救助中', '紧急求助', '已领养'
];

export const locations = [
  '北京','上海','天津','重庆',
  '广州','深圳','杭州','南京','苏州','宁波','厦门','青岛','大连',
  '成都','武汉','西安','长沙','合肥','郑州','济南','太原','南昌','昆明','贵阳','南宁','哈尔滨','长春','沈阳','福州','海口','拉萨','乌鲁木齐','呼和浩特','石家庄','兰州','银川','西宁','台北','香港','澳门','汕头'
];

export const sampleAnimals = [
  {
    id: 'a1',
    name: '小橘',
    species: '猫',
    status: '可领养',
    city: '上海',
    age: '1岁',
    cover: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?q=80&w=1200&auto=format&fit=crop',
    media: [
      'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?q=80&w=1200&auto=format&fit=crop'
    ],
    description: '温顺亲人，已驱虫体检，等待一个温暖的家。'
  },
  {
    id: 'a2',
    name: '豆包',
    species: '狗',
    status: '救助中',
    city: '成都',
    age: '3岁',
    cover: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=1200&auto=format&fit=crop',
    media: [
      'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?q=80&w=1200&auto=format&fit=crop'
    ],
    description: '腿部受伤正在康复，性格温和，适合有耐心的家庭。'
  },
  {
    id: 'a3',
    name: '雪球',
    species: '兔',
    status: '可领养',
    city: '北京',
    age: '8个月',
    cover: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1200&auto=format&fit=crop',
    media: [
      'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1200&auto=format&fit=crop'
    ],
    description: '活泼可爱，喜欢胡萝卜和安静的环境。'
  },
  {
    id: 'a4',
    name: '可可',
    species: '猫',
    status: '紧急求助',
    city: '深圳',
    age: '2岁',
    cover: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=1200&auto=format&fit=crop',
    media: [
      'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=1200&auto=format&fit=crop'
    ],
    description: '需要手术费用支持，请伸出援手。'
  }
];

// 模拟链上统计（后续可替换为区块链查询接口）
export const chainStats = {
  totalDonations: 12876.52, // 单位：CNY 等值
  totalAdoptions: 342,
  totalRescues: 1298
};

export const heroSlides = [
  {
    id: 's1',
    title: '为生命点亮一盏灯',
    subtitle: '每一次伸手，都是改变命运的开始',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1400&auto=format&fit=crop'
  },
  {
    id: 's2',
    title: '与爱同行，领养代替购买',
    subtitle: '给它一个家，它将用一生感谢你',
    image: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1400&auto=format&fit=crop'
  },
  {
    id: 's3',
    title: '透明公益，链上可追溯',
    subtitle: '每一笔捐赠都清清楚楚',
    image: 'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=1400&auto=format&fit=crop'
  }
];





