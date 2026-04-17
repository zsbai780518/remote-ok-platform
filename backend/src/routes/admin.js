const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken } = require('../middleware/auth');
const { validateLogin, validateJob } = require('../middleware/validate');

// 公开路由 - 登录
router.post('/login', validateLogin, adminController.login);

// 需要认证的路由
router.use(authenticateToken);

// 职位管理
router.get('/jobs', adminController.getAllJobs);
router.get('/jobs/:id', adminController.getJobById);
router.post('/jobs', validateJob, adminController.createJob);
router.put('/jobs/:id', validateJob, adminController.updateJob);
router.delete('/jobs/:id', adminController.deleteJob);
router.patch('/jobs/:id/publish', adminController.togglePublish);

module.exports = router;
