const express = require('express');
const { body, validationResult } = require('express-validator');
const Animal = require('../models/Animal');
const { auth, requireRole } = require('../middleware/auth');

const router = express.Router();

// 测试路由
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Animals API 工作正常',
    timestamp: new Date().toISOString()
  });
});

// @route   GET /api/animals
// @desc    获取动物列表
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      species, 
      status, 
      city, 
      search 
    } = req.query;

    const query = { isActive: true };

    // 筛选条件
    if (species) query.species = species;
    if (status) query.status = status;
    if (city) query.city = city;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const animals = await Animal.find(query)
      .populate('publisher', 'userId userType profile')
      .populate('adopter', 'userId userType profile')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Animal.countDocuments(query);

    res.json({
      success: true,
      data: {
        animals,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('获取动物列表错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// @route   GET /api/animals/:id
// @desc    获取单个动物详情
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id)
      .populate('publisher', 'userId userType profile')
      .populate('adopter', 'userId userType profile');

    if (!animal || !animal.isActive) {
      return res.status(404).json({
        success: false,
        message: '动物信息不存在'
      });
    }

    res.json({
      success: true,
      data: { animal }
    });
  } catch (error) {
    console.error('获取动物详情错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// @route   POST /api/animals
// @desc    发布动物信息
// @access  Private (仅救助组织)
router.post('/', auth, requireRole(['救助组织']), [
  body('name').notEmpty().withMessage('动物名称不能为空'),
  body('species').isIn(['猫', '狗', '兔', '鸟', '爬宠', '其他']).withMessage('动物种类无效'),
  body('status').isIn(['可领养', '救助中', '已领养', '紧急求助']).withMessage('状态无效'),
  body('city').notEmpty().withMessage('城市不能为空'),
  body('description').notEmpty().withMessage('描述不能为空')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '输入验证失败',
        errors: errors.array()
      });
    }

    const {
      name,
      species,
      status,
      city,
      age,
      cover,
      media,
      description,
      healthReport,
      adoptionRequirements
    } = req.body;

    const animal = new Animal({
      name,
      species,
      status,
      city,
      age,
      cover: cover || (media && media.length > 0 ? media[0] : ''),
      media: media || [],
      description,
      healthReport,
      adoptionRequirements,
      publisher: req.user._id,
      history: [{
        type: '发布',
        by: req.user._id,
        at: new Date(),
        details: '发布动物信息'
      }]
    });

    await animal.save();
    await animal.populate('publisher', 'userId userType profile');

    res.status(201).json({
      success: true,
      message: '动物信息发布成功',
      data: { animal }
    });
  } catch (error) {
    console.error('发布动物信息错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// @route   PUT /api/animals/:id
// @desc    更新动物信息
// @access  Private (仅发布者)
router.put('/:id', auth, async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: '动物信息不存在'
      });
    }

    // 检查权限
    if (animal.publisher.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '无权限修改此动物信息'
      });
    }

    const updateData = req.body;
    delete updateData.publisher; // 不允许修改发布者
    delete updateData._id;

    const updatedAnimal = await Animal.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('publisher', 'userId userType profile');

    res.json({
      success: true,
      message: '动物信息更新成功',
      data: { animal: updatedAnimal }
    });
  } catch (error) {
    console.error('更新动物信息错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// @route   DELETE /api/animals/:id
// @desc    删除动物信息
// @access  Private (仅发布者)
router.delete('/:id', auth, async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: '动物信息不存在'
      });
    }

    // 检查权限
    if (animal.publisher.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '无权限删除此动物信息'
      });
    }

    // 软删除
    animal.isActive = false;
    await animal.save();

    res.json({
      success: true,
      message: '动物信息删除成功'
    });
  } catch (error) {
    console.error('删除动物信息错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// @route   POST /api/animals/:id/like
// @desc    点赞/取消点赞动物
// @access  Private
router.post('/:id/like', auth, async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: '动物信息不存在'
      });
    }

    const userId = req.user._id;
    const isLiked = animal.likes.includes(userId);

    if (isLiked) {
      animal.likes.pull(userId);
    } else {
      animal.likes.push(userId);
    }

    await animal.save();

    res.json({
      success: true,
      message: isLiked ? '取消点赞成功' : '点赞成功',
      data: {
        isLiked: !isLiked,
        likesCount: animal.likes.length
      }
    });
  } catch (error) {
    console.error('点赞操作错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// @route   POST /api/animals/:id/favorite
// @desc    收藏/取消收藏动物
// @access  Private
router.post('/:id/favorite', auth, async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: '动物信息不存在'
      });
    }

    const userId = req.user._id;
    const isFavorited = animal.favorites.includes(userId);

    if (isFavorited) {
      animal.favorites.pull(userId);
    } else {
      animal.favorites.push(userId);
    }

    await animal.save();

    res.json({
      success: true,
      message: isFavorited ? '取消收藏成功' : '收藏成功',
      data: {
        isFavorited: !isFavorited,
        favoritesCount: animal.favorites.length
      }
    });
  } catch (error) {
    console.error('收藏操作错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// @route   POST /api/animals/:id/adopt
// @desc    申请领养动物
// @access  Private (仅领养人)
router.post('/:id/adopt', auth, requireRole(['领养人']), [
  body('profile').notEmpty().withMessage('个人资料不能为空'),
  body('motivation').notEmpty().withMessage('领养动机不能为空')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: '输入验证失败',
        errors: errors.array()
      });
    }

    const animal = await Animal.findById(req.params.id);
    
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: '动物信息不存在'
      });
    }

    if (animal.status !== '可领养') {
      return res.status(400).json({
        success: false,
        message: '该动物当前不可领养'
      });
    }

    const { profile, motivation } = req.body;

    // 添加领养申请记录
    animal.history.push({
      type: '领养申请',
      by: req.user._id,
      at: new Date(),
      details: `申请领养，个人资料：${profile}，领养动机：${motivation}`
    });

    await animal.save();

    res.json({
      success: true,
      message: '领养申请提交成功',
      data: { animal }
    });
  } catch (error) {
    console.error('领养申请错误:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
});

// 获取申请管理数据
router.get('/applications', auth, async (req, res) => {
  try {
    console.log('申请管理API被调用');
    const user = req.user;
    
    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: '用户未登录' 
      });
    }
    
    if (user.userType !== '救助组织') {
      return res.status(403).json({ 
        success: false,
        error: '只有救助组织可以访问申请管理' 
      });
    }

    console.log('用户ID:', user._id);
    console.log('用户类型:', user.userType);

    // 获取该救助组织发布的动物的所有申请
    const animals = await Animal.find({ publisher: user._id })
      .populate('adoptionApplications.applicant', 'userId userType')
      .sort({ createdAt: -1 });

    console.log('找到的动物数量:', animals.length);

    const applications = [];
    animals.forEach(animal => {
      if (animal.adoptionApplications && animal.adoptionApplications.length > 0) {
        animal.adoptionApplications.forEach(app => {
          applications.push({
            id: `${animal._id}-${app.applicant._id}`,
            animalId: animal._id,
            animalName: animal.name,
            animalImage: animal.media?.[0] || '',
            animalStatus: animal.status,
            applicantId: app.applicant._id,
            applicantName: app.applicantName,
            applicantPhone: app.applicantPhone,
            applicantEmail: app.applicantEmail,
            message: app.message,
            status: app.status,
            applicationDate: app.applicationDate
          });
        });
      }
    });

    console.log('找到的申请数量:', applications.length);

    res.json({ 
      success: true,
      applications 
    });
  } catch (error) {
    console.error('获取申请管理数据失败:', error);
    res.status(500).json({ 
      success: false,
      error: '服务器错误' 
    });
  }
});

// 更新申请状态
router.put('/applications/:applicationId', auth, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;
    const user = req.user;

    if (!user) {
      return res.status(401).json({ 
        success: false,
        error: '用户未登录' 
      });
    }

    if (user.userType !== '救助组织') {
      return res.status(403).json({ 
        success: false,
        error: '只有救助组织可以更新申请状态' 
      });
    }

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ 
        success: false,
        error: '无效的状态值' 
      });
    }

    // 解析applicationId获取animalId和applicantId
    const [animalId, applicantId] = applicationId.split('-');
    
    const animal = await Animal.findOne({ 
      _id: animalId, 
      publisher: user._id 
    });

    if (!animal) {
      return res.status(404).json({ 
        success: false,
        error: '动物不存在或您没有权限' 
      });
    }

    // 更新申请状态
    const application = animal.adoptionApplications.find(
      app => app.applicant.toString() === applicantId
    );

    if (!application) {
      return res.status(404).json({ 
        success: false,
        error: '申请不存在' 
      });
    }

    application.status = status;
    await animal.save();

    res.json({ 
      success: true,
      message: '申请状态更新成功',
      status: application.status
    });
  } catch (error) {
    console.error('更新申请状态失败:', error);
    res.status(500).json({ 
      success: false,
      error: '服务器错误' 
    });
  }
});

module.exports = router;
