const pool = require('../db');
const bcrypt = require('bcrypt');
const { generateToken } = require('../middleware/auth');

// 管理员登录
async function login(req, res) {
  try {
    const { username, password } = req.body;

    const result = await pool.query(
      'SELECT * FROM admins WHERE username = $1',
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    const admin = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, admin.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({ error: '用户名或密码错误' });
    }

    const token = generateToken(admin);

    res.json({
      success: true,
      data: {
        token,
        admin: {
          id: admin.id,
          username: admin.username
        }
      }
    });
  } catch (err) {
    console.error('管理员登录错误:', err);
    res.status(500).json({ error: '登录失败' });
  }
}

// 获取所有职位（管理面板）
async function getAllJobs(req, res) {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const offset = (page - 1) * limit;

    let conditions = [];
    let params = [];
    let paramIndex = 1;

    if (search) {
      conditions.push(`(title ILIKE $${paramIndex} OR company ILIKE $${paramIndex})`);
      params.push(`%${search}%`);
      paramIndex++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // 获取总数
    const countQuery = `SELECT COUNT(*) FROM jobs ${whereClause}`;
    const countResult = await pool.query(countQuery, params);
    const total = parseInt(countResult.rows[0].count);

    // 获取数据
    const dataQuery = `
      SELECT * FROM jobs
      ${whereClause}
      ORDER BY created_at DESC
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

// 获取单个职位详情
async function getJobById(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: '职位不存在' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('获取职位详情错误:', err);
    res.status(500).json({ error: '获取职位详情失败' });
  }
}

// 创建职位
async function createJob(req, res) {
  try {
    const {
      title, company, location, type, category,
      salary_min, salary_max, salary_currency,
      description, requirements, benefits,
      apply_email, apply_url, is_published, is_remote
    } = req.body;

    const result = await pool.query(
      `INSERT INTO jobs (
        title, company, location, type, category,
        salary_min, salary_max, salary_currency,
        description, requirements, benefits,
        apply_email, apply_url, is_published, is_remote, published_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
      RETURNING *`,
      [
        title, company, location || null, type || 'full-time', category || null,
        salary_min || null, salary_max || null, salary_currency || 'USD',
        description || null, requirements || null, benefits || null,
        apply_email || null, apply_url || null,
        is_published || false, is_remote !== undefined ? is_remote : true,
        is_published ? new Date() : null
      ]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('创建职位错误:', err);
    res.status(500).json({ error: '创建职位失败' });
  }
}

// 更新职位
async function updateJob(req, res) {
  try {
    const { id } = req.params;
    const {
      title, company, location, type, category,
      salary_min, salary_max, salary_currency,
      description, requirements, benefits,
      apply_email, apply_url, is_published, is_remote
    } = req.body;

    // 检查职位是否存在
    const existingResult = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
    if (existingResult.rows.length === 0) {
      return res.status(404).json({ error: '职位不存在' });
    }

    const existing = existingResult.rows[0];

    // 如果从 false 变为 true，设置 published_at
    const newPublishedAt = (!existing.is_published && is_published) ? new Date() : existing.published_at;

    const result = await pool.query(
      `UPDATE jobs SET
        title = COALESCE($1, title),
        company = COALESCE($2, company),
        location = COALESCE($3, location),
        type = COALESCE($4, type),
        category = COALESCE($5, category),
        salary_min = COALESCE($6, salary_min),
        salary_max = COALESCE($7, salary_max),
        salary_currency = COALESCE($8, salary_currency),
        description = COALESCE($9, description),
        requirements = COALESCE($10, requirements),
        benefits = COALESCE($11, benefits),
        apply_email = COALESCE($12, apply_email),
        apply_url = COALESCE($13, apply_url),
        is_published = COALESCE($14, is_published),
        is_remote = COALESCE($15, is_remote),
        published_at = COALESCE($16, published_at)
      WHERE id = $17
      RETURNING *`,
      [
        title, company, location, type, category,
        salary_min, salary_max, salary_currency,
        description, requirements, benefits,
        apply_email, apply_url, is_published, is_remote,
        newPublishedAt, id
      ]
    );

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('更新职位错误:', err);
    res.status(500).json({ error: '更新职位失败' });
  }
}

// 删除职位
async function deleteJob(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: '职位不存在' });
    }

    res.json({ success: true, message: '职位已删除' });
  } catch (err) {
    console.error('删除职位错误:', err);
    res.status(500).json({ error: '删除职位失败' });
  }
}

// 发布/取消发布职位
async function togglePublish(req, res) {
  try {
    const { id } = req.params;
    const { is_published } = req.body;

    const publishedAt = is_published ? new Date() : null;

    const result = await pool.query(
      'UPDATE jobs SET is_published = $1, published_at = $2 WHERE id = $3 RETURNING *',
      [is_published, publishedAt, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: '职位不存在' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('切换发布状态错误:', err);
    res.status(500).json({ error: '操作失败' });
  }
}

module.exports = {
  login,
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  togglePublish
};
