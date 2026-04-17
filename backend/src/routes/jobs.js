const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

// 公开 API 路由
router.get('/', jobController.getJobs);
router.get('/:id', jobController.getJobById);
router.post('/:id/apply', jobController.applyForJob);

module.exports = router;
