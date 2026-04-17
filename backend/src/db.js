const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'remoteok',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

// 测试连接
pool.on('connect', () => {
  console.log('✅ 数据库连接成功');
});

pool.on('error', (err) => {
  console.error('❌ 数据库连接错误:', err.message);
});

// 执行迁移（如果是 --migrate 模式）
if (process.argv.includes('--migrate')) {
  const fs = require('fs');
  const path = require('path');

  async function runMigrations() {
    const migrationsDir = path.join(__dirname, '../migrations');
    const files = fs.readdirSync(migrationsDir).sort();

    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8');
      console.log(`执行迁移：${file}`);
      await pool.query(sql);
    }

    console.log('✅ 所有迁移执行完成');
    pool.end();
  }

  runMigrations().catch(err => {
    console.error('❌ 迁移失败:', err);
    pool.end();
    process.exit(1);
  });
}

module.exports = pool;
