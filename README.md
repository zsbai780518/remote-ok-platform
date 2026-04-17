# RemoteOK - 远程工作招聘平台

一个类似 Remote OK 的远程工作招聘平台 MVP，包含前端展示和后台管理系统。

## 技术栈

- **前端**: Next.js 14 + React + Tailwind CSS
- **后端**: Express.js + PostgreSQL
- **部署**: Docker Compose

## 功能特性

### 前端（用户端）
- ✅ 职位列表展示（支持分页）
- ✅ 搜索与筛选（关键词、类型、类别、远程）
- ✅ 职位详情页
- ✅ 申请职位（表单提交）
- ✅ 响应式设计

### 后台管理
- ✅ 管理员登录（JWT 认证）
- ✅ 职位 CRUD（创建、读取、更新、删除）
- ✅ 发布/取消发布职位
- ✅ 职位搜索

## 快速开始

### 1. 克隆项目

```bash
cd remote-ok-platform
```

### 2. 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，修改数据库密码等配置。

### 3. 启动服务

```bash
docker compose up -d
```

### 4. 访问应用

- **前端**: http://localhost:3000
- **后端 API**: http://localhost:4000
- **健康检查**: http://localhost:4000/health
- **管理后台**: http://localhost:3000/admin

### 5. 默认账号

- 用户名: `admin`
- 密码: `admin123`

## 本地开发（不使用 Docker）

### 后端

```bash
cd backend
npm install
# 确保 PostgreSQL 已运行并配置 .env
npm run dev
```

### 前端

```bash
cd frontend
npm install
npm run dev
```

## 项目结构

```
remote-ok-platform/
├── docker-compose.yml          # Docker 编排
├── .env.example                # 环境变量模板
├── backend/                    # Express 后端
│   ├── src/
│   │   ├── index.js           # 入口文件
│   │   ├── db.js              # 数据库连接
│   │   ├── routes/            # 路由
│   │   ├── controllers/       # 控制器
│   │   └── middleware/        # 中间件
│   └── migrations/            # 数据库迁移
├── frontend/                   # Next.js 前端
│   └── src/
│       ├── pages/             # 页面
│       ├── components/        # 组件
│       ├── styles/            # 样式
│       └── utils/             # 工具函数
```

## API 文档

### 公开 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/jobs` | 获取职位列表 |
| GET | `/api/jobs/:id` | 获取职位详情 |
| POST | `/api/jobs/:id/apply` | 申请职位 |

### 管理 API

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/admin/login` | 管理员登录 |
| GET | `/api/admin/jobs` | 获取所有职位 |
| POST | `/api/admin/jobs` | 创建职位 |
| PUT | `/api/admin/jobs/:id` | 更新职位 |
| DELETE | `/api/admin/jobs/:id` | 删除职位 |
| PATCH | `/api/admin/jobs/:id/publish` | 发布/取消发布 |

## 云服务器部署

### 1. 安装 Docker

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
```

### 2. 上传项目

```bash
scp -r remote-ok-platform user@your-server:/opt/
```

### 3. 配置 Nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api/ {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}
```

### 4. 启动服务

```bash
cd /opt/remote-ok-platform
docker compose up -d
```

## License

MIT
