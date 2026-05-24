# Memoria 部署指南

本指南将帮助你完成完整的部署流程，分为三个主要步骤：

---

## 📋 部署总览

| 步骤 | 平台 | 说明 | 文件位置 |
|------|------|------|----------|
| 0 | GitHub | 上传完整代码 | `memoria-app/` (根目录) |
| 1 | Vercel | 部署前端 | `frontend/` 目录 |
| 2 | Render | 部署后端 | `backend/` 目录 |
| 3 | 云数据库 | 配置数据库 | 使用 `database/schema.sql` |

---

## 🔧 前置准备：上传代码到 GitHub

### 需要上传的文件

```
memoria-app/
├── .gitignore
├── README.md
├── DEPLOYMENT.md
├── render.yaml
├── backend/
│   ├── requirements.txt
│   ├── main.py
│   ├── database.py
│   ├── schemas.py
│   └── .env.example
├── frontend/
│   ├── package.json
│   ├── vite.config.ts
│   ├── vercel.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   ├── public/
│   ├── src/
│   └── .env.example
└── database/
    └── schema.sql
```

### 上传步骤

1. 在 GitHub 创建新仓库
2. 将 `memoria-app` 目录内容上传到仓库
3. 确保包含上述所有文件

---

## 🌐 第一步：部署前端到 Vercel

### 需要的文件（来自 `frontend/` 目录）

```
frontend/
├── package.json
├── vite.config.ts
├── vercel.json
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── public/
│   └── vite.svg
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── api.ts
└── .env.example
```

### 部署步骤

1. **登录 Vercel**
   - 访问 https://vercel.com
   - 使用 GitHub 账号登录

2. **新建项目**
   - 点击 "Add New" → "Project"
   - 选择你的 GitHub 仓库

3. **配置项目**
   - **Project Name**: `memoria` (或你喜欢的名字)
   - **Framework Preset**: Vite
   - **Root Directory**: 选择 `frontend`
   - **Build Command**: `npm run build` (默认)
   - **Output Directory**: `dist` (默认)
   - **Install Command**: `npm install` (默认)

4. **配置环境变量**
   - 在 "Environment Variables" 部分添加：
     - **Key**: `VITE_API_URL`
     - **Value**: 先留空，等后端部署完成后填写
   - 点击 "Add" 保存

5. **开始部署**
   - 点击 "Deploy"
   - 等待部署完成（约 1-2 分钟）

6. **获取前端地址**
   - 部署完成后，复制分配的 URL，例如：`https://memoria-abc123.vercel.app`

---

## 🚀 第二步：部署后端到 Render

### 需要的文件（来自 `backend/` 目录）

```
backend/
├── requirements.txt
├── main.py
├── database.py
└── schemas.py
```

### 部署方式一：使用 render.yaml（推荐）

1. **登录 Render**
   - 访问 https://render.com
   - 使用 GitHub 账号登录

2. **新建 Blueprint**
   - 点击 "New" → "Blueprint"
   - 选择你的 GitHub 仓库
   - Render 会自动检测 `render.yaml` 配置

3. **确认配置**
   - Review 配置信息
   - 点击 "Apply" 开始部署

4. **等待部署**
   - 部署约需 2-5 分钟
   - 数据库和后端服务会自动创建

### 部署方式二：手动部署

1. **创建数据库**
   - 点击 "New" → "PostgreSQL"
   - **Name**: `memoria-db`
   - **Database**: `memoria_db`
   - **User**: `memoria_user`
   - **Plan**: Free
   - 点击 "Create Database"
   - 等待数据库准备就绪，复制 `Internal Database URL`

2. **创建 Web 服务**
   - 点击 "New" → "Web Service"
   - 选择你的 GitHub 仓库
   - **Name**: `memoria-backend`
   - **Root Directory**: `backend`
   - **Runtime**: Python
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port 10000`
   - **Plan**: Free

3. **配置环境变量**
   - 添加环境变量：
     - **Key**: `DATABASE_URL`
     - **Value**: 粘贴刚才复制的数据库 URL
   - 如果想用 MySQL，也可以在这里配置 MySQL 连接 URL

4. **开始部署**
   - 点击 "Create Web Service"
   - 等待部署完成

5. **获取后端地址**
   - 部署完成后，复制分配的 URL，例如：`https://memoria-backend-abc123.onrender.com`

---

## 🗄️ 第三步：配置云数据库

### 建表语句

使用以下 SQL 语句在数据库中创建表：

```sql
-- 创建数据库（如果使用外部数据库）
CREATE DATABASE IF NOT EXISTS memoria_db
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE memoria_db;

-- 创建 jobs 表
CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_job_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建 flashcards 表
CREATE TABLE IF NOT EXISTS flashcards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question TEXT NOT NULL,
    framework TEXT NOT NULL,
    answer TEXT DEFAULT '',
    mastery VARCHAR(20) DEFAULT 'untested',
    job_id INT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    INDEX idx_job_id (job_id),
    INDEX idx_mastery (mastery)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 如果使用 Render PostgreSQL

Render 会自动创建数据库，但我们需要手动建表：

1. **连接数据库**
   - 在 Render 数据库页面，使用提供的连接信息
   - 可以使用 pgAdmin、DBeaver 或其他 PostgreSQL 客户端
   - 或者使用 Render 提供的 "Shell" 功能

2. **执行建表语句**
   - PostgreSQL 建表语句（略有不同）：

```sql
-- 创建 jobs 表
CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_job_name ON jobs(name);

-- 创建 flashcards 表
CREATE TABLE IF NOT EXISTS flashcards (
    id SERIAL PRIMARY KEY,
    question TEXT NOT NULL,
    framework TEXT NOT NULL,
    answer TEXT DEFAULT '',
    mastery VARCHAR(20) DEFAULT 'untested',
    job_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_job_id ON flashcards(job_id);
CREATE INDEX IF NOT EXISTS idx_mastery ON flashcards(mastery);
```

3. **插入示例数据（可选）**

```sql
INSERT INTO jobs (name) VALUES 
    ('产品经理'),
    ('前端开发')
ON CONFLICT (name) DO NOTHING;
```

### 如果使用外部 MySQL 数据库（如 PlanetScale、TiDB）

1. 获取数据库连接 URL，格式：
   ```
   mysql+pymysql://username:password@host:port/database_name
   ```

2. 更新 Render 后端的 `DATABASE_URL` 环境变量

3. 执行 `database/schema.sql` 中的 SQL 语句

---

## 🔗 第四步：完成前后端连接

### 更新 Vercel 环境变量

1. 回到 Vercel 项目设置
2. 找到 Environment Variables
3. 更新 `VITE_API_URL` 的值为你的后端地址：
   ```
   https://memoria-backend-abc123.onrender.com
   ```
4. **重新部署** Vercel 项目（使环境变量生效）

### 更新 Render CORS 配置（可选）

如果想限制 CORS，在 `backend/main.py` 中更新：

```python
origins = [
    "https://memoria-abc123.vercel.app",  # 你的前端地址
    "http://localhost:5173",
]
```

---

## ✅ 完成检查清单

- [ ] 代码已上传到 GitHub
- [ ] 前端已部署到 Vercel
- [ ] 后端已部署到 Render
- [ ] 数据库已配置并建表
- [ ] 前后端已连接（环境变量已更新）
- [ ] 应用可以正常访问

---

## 🎯 最终访问地址

- **前端**: `https://your-name.vercel.app`
- **后端**: `https://your-backend.onrender.com`
- **后端 API 文档**: `https://your-backend.onrender.com/docs`

---

## 💡 常见问题

### 1. Render 部署超时
- 确保 `requirements.txt` 包含所有依赖
- Free 计划首次部署较慢，耐心等待

### 2. 数据库连接失败
- 检查 `DATABASE_URL` 是否正确
- 确认数据库服务已启动
- 检查防火墙/安全组设置

### 3. 前端无法调用后端
- 确认 `VITE_API_URL` 配置正确
- 检查 CORS 配置
- 查看浏览器控制台的网络请求错误

### 4. Render 服务休眠
- Free 计划会在 15 分钟无活动后休眠
- 首次访问可能需要等待几秒钟唤醒

---

## 📞 技术支持

如有问题，请检查：
1. Vercel 部署日志
2. Render 服务日志
3. 浏览器开发者工具控制台
4. 后端 API 文档 `/docs`
