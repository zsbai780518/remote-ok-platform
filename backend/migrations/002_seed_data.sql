-- 示例职位数据（用于演示和测试）

INSERT INTO jobs (title, company, location, type, category, salary_min, salary_max, salary_currency, description, requirements, benefits, apply_email, apply_url, is_published, is_remote, published_at) VALUES
('高级前端工程师', 'TechCorp', '全球远程', 'full-time', '工程开发', 80000, 120000, 'USD',
 '我们正在寻找一位经验丰富的前端工程师加入我们的远程团队。你将负责构建和维护我们的核心产品前端。',
 '• 5 年以上 React/Vue 开发经验\n• 精通 TypeScript\n• 熟悉前端工程化工具链\n• 良好的英语读写能力',
 '• 完全远程工作\n• 弹性工作时间\n• 年度学习预算 $2000\n• 每年两次团队团建旅行',
 'hr@techcorp.com', 'https://techcorp.com/careers', true, true, NOW()),

('产品经理（远程）', 'StartupXYZ', '中国/东南亚', 'full-time', '产品设计', 60000, 90000, 'USD',
 '加入一个快速增长的 SaaS 创业公司，负责产品规划和用户增长。',
 '• 3 年以上产品经理经验\n• 熟悉敏捷开发流程\n• 有 B2B SaaS 产品经验优先\n• 优秀的沟通协调能力',
 '• 远程办公\n• 期权激励\n• 灵活的工作时间\n• 无限期 PTO',
 'careers@startupxyz.io', 'https://startupxyz.io/jobs', true, true, NOW()),

('全栈开发工程师', 'RemoteFirst Inc', '全球远程', 'full-time', '工程开发', 70000, 110000, 'USD',
 '我们需要一位全栈工程师来帮助我们构建下一代远程协作工具。',
 '• 3 年以上 Node.js/Python 开发经验\n• 熟悉 React 或 Vue\n• 有数据库设计和优化经验\n• 了解 CI/CD 流程',
 '• 完全分布式团队\n• 每年 $3000 居家办公预算\n• 健康保险\n• 401k 匹配',
 'jobs@remotefirst.dev', 'https://remotefirst.dev/apply', true, true, NOW()),

('UI/UX 设计师', 'DesignHub', '欧洲时区优先', 'contract', '产品设计', 50000, 80000, 'USD',
 '为我们的电商平台重新设计用户体验，需要一位有电商经验的设计师。',
 '• 5 年以上 UI/UX 设计经验\n• 精通 Figma\n• 有电商或 SaaS 设计经验\n• 良好的用户研究能力',
 '• 6 个月合同，可续签\n• 远程工作\n• 灵活的交付时间',
 'design@designhub.co', NULL, true, true, NOW()),

('DevOps 工程师', 'CloudNative Co', '全球远程', 'full-time', '工程开发', 90000, 140000, 'USD',
 '帮助我们构建和维护云原生基础设施，支持百万级用户。',
 '• 熟悉 AWS/GCP/Azure 至少一个平台\n• 精通 Docker 和 Kubernetes\n• 有 Terraform 或 Pulumi 经验\n• 了解监控和日志系统',
 '• 完全远程\n• 顶级硬件配置\n• 年度技术会议参与\n• 股权激励',
 'devops@cloudnative.io', 'https://cloudnative.io/careers', true, true, NOW()),

('内容营销经理', 'GrowthLab', '中文母语', 'part-time', '市场营销', 30000, 50000, 'USD',
 '负责我们的中文内容营销策略，包括博客、白皮书和社交媒体。',
 '• 3 年以上内容营销经验\n• 优秀的中文写作能力\n• 熟悉 SEO 最佳实践\n• 有 B2B 科技行业经验优先',
 '• 兼职远程\n• 每周 20 小时\n• 按成果奖励',
 'marketing@growthlab.com', NULL, true, true, NOW()),

('客户成功经理', 'SaaS Platform', '全球远程', 'full-time', '客户支持', 45000, 65000, 'USD',
 '帮助我们的大客户实现产品价值，降低流失率。',
 '• 2 年以上客户成功或客户支持经验\n• 优秀的沟通能力\n• 有 SaaS 行业经验\n• 能熟练使用 CRM 工具',
 '• 远程工作\n• 季度奖金\n• 职业发展培训\n• 健康福利',
 'success@saasplatform.com', 'https://saasplatform.com/jobs', true, true, NOW()),

('数据分析师（实习）', 'DataDriven', '中国远程', 'internship', '其他', 20000, 30000, 'USD',
 '为在校学生或应届毕业生提供数据分析实习机会。',
 '• 统计学、计算机科学或相关专业\n• 熟悉 SQL 和 Python\n• 有数据分析项目经验\n• 对数据可视化有兴趣',
 '• 远程实习\n• 导师指导\n• 转正机会\n• 灵活的时间安排',
 'intern@datadriven.cn', NULL, true, true, NOW());
