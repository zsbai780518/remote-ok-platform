const pool = require('../db');

// 获取职位列表（公开 API）
async function getJobs(req, res) {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      type,
      search,
      remote
    } = req.query;

    const offset = (page - 1) * limit;

    // 构建查询条件
    let conditions = ['is_published = TRUE'];
    let params = [];
    let paramIndex = 1;

    if (category) {
      conditions.push(`category = $${paramIndex}`);
      params.push(category);
      paramIndex++;
    }

    if (type) {
      conditions.push(`type = $${paramIndex}`);
      params.push(type);
      paramIndex++;
    }

    if (search) {
      conditions.push(`(title ILIKE $${paramIndex} OR company ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`);
      params.push(`%${search}%`);
      paramIndex++;
    }

    if (remote !== undefined) {
      conditions.push(`is_remote = $${paramIndex}`);
      params.push(remote === 'true');
      paramIndex++;
    }

    const whereClause = conditions.join(' AND ');

    // 获取总数
    const countQuery = `SELECT COUNT(*) FROM jobs WHERE ${whereClause}`;
    const countResult = await pool.query(countQuery, params);
    const total = parseInt(countResult.rows[0].count);

    // 获取数据
    const dataQuery = `
      SELECT id, title, company, location, type, category,
             salary_min, salary_max, salary_currency,
             is_remote, created_at, published_at
      FROM jobs
      WHERE ${whereClause}
      ORDER BY published_at DESC, created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
    const dataParams = [...params, parseInt(limit), offset];
    const dataResult = await pool.query(dataQuery, dataParams);

    res.json({
      success: true,
      data: dataResult.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    console.error('获取职位列表错误:', err);
    res.status(500).json({ error: '获取职位列表失败' });
  }
}

// 获取职位详情（公开 API）
async function getJobById(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM jobs WHERE id = $1 AND is_published = TRUE',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: '职位不存在或未发布' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('获取职位详情错误:', err);
    res.status(500).json({ error: '获取职位详情失败' });
  }
}

// 申请职位（公开 API）
async function applyForJob(req, res) {
  try {
    const { id } = req.params;
    const { name, email, resume_url, cover_letter } = req.body;

    // 验证职位存在
    const jobResult = await pool.query(
      'SELECT apply_email, apply_url FROM jobs WHERE id = $1 AND is_published = TRUE',
      [id]
    );

    if (jobResult.rows.length === 0) {
      return res.status(404).json({ error: '职位不存在或未发布' });
    }

    const job = jobResult.rows[0];

    // 返回申请方式
    res.json({
      success: true,
      message: '申请信息已接收',
      apply_methods: {
        email: job.apply_email,
        url: job.apply_url
      },
      application: {
        name,
        email,
        resume_url,
        cover_letter
      }
    });
  } catch (err) {
    console.error('申请职位错误:', err);
    res.status(500).json({ error: '申请职位失败' });
  }
}

module.exports = { getJobs, getJobById, applyForJob };
