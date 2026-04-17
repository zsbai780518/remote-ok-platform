const { body, validationResult } = require('express-validator');

// 验证结果处理
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: '数据验证失败',
      details: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
}

// 职位创建/更新验证规则
const validateJob = [
  body('title')
    .trim()
    .notEmpty().withMessage('职位名称不能为空')
    .isLength({ max: 255 }).withMessage('职位名称不能超过 255 个字符'),
  body('company')
    .trim()
    .notEmpty().withMessage('公司名称不能为空')
    .isLength({ max: 255 }).withMessage('公司名称不能超过 255 个字符'),
  body('type')
    .optional()
    .isIn(['full-time', 'part-time', 'contract', 'freelance', 'internship'])
    .withMessage('职位类型必须是 full-time, part-time, contract, freelance 或 internship'),
  body('apply_email')
    .optional()
    .isEmail().withMessage('申请邮箱格式不正确'),
  body('apply_url')
    .optional()
    .isURL().withMessage('申请链接格式不正确'),
  body('salary_min')
    .optional()
    .isFloat({ min: 0 }).withMessage('最低薪资必须是非负数'),
  body('salary_max')
    .optional()
    .isFloat({ min: 0 }).withMessage('最高薪资必须是非负数'),
  handleValidationErrors
];

// 管理员登录验证规则
const validateLogin = [
  body('username')
    .trim()
    .notEmpty().withMessage('用户名不能为空'),
  body('password')
    .notEmpty().withMessage('密码不能为空'),
  handleValidationErrors
];

module.exports = { validateJob, validateLogin, handleValidationErrors };
