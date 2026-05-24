# Memoria - 面试记忆工具

一个基于渐进式提示与视觉色彩流的高效闪卡系统。

## 功能特点

- 🎯 **结构化记忆**：告别死记硬背，科学规划复习路径
- 📚 **题库管理**：支持多岗位题库，灵活管理面试题目
- 🎨 **色彩标注**：红黄绿三色标记掌握程度
- 🎭 **模拟面试**：随机抽查，实战演练

## 技术栈

**前端：**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide Icons

**后端：**
- Python
- FastAPI
- SQLAlchemy
- Pydantic

**数据库：**
- MySQL（生产环境）
- SQLite（开发环境）

## 项目结构

```
memoria-app/
├── backend/       # 后端服务
│   ├── __pycache__/
│   ├── .env
│   ├── database.py
│   ├── main.py
│   ├── memoria.db
│   ├── requirements.txt
│   └── schemas.py
├── database/      # 数据库初始化脚本
│   └── init_data.py
├── frontend/      # 前端应用
│   ├── public/
│   ├── src/
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
└── README.md
```

## 部署指南

详细部署步骤请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 本地开发

### 后端启动

```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 前端启动

```bash
cd frontend
npm install
npm run dev
```

## 掌握程度说明

- **未测试**：新添加的题目，尚未作答
- **生疏**：回答不完整或错误
- **模糊**：部分记得，但不够流畅
- **熟练**：对答如流，完全掌握
