# 微信小程序项目

这是一个基础的微信小程序项目，包含前后端功能。

## 项目结构

```
├── miniprogram/          # 小程序前端代码
│   ├── pages/           # 页面文件
│   │   ├── index/       # 首页
│   │   └── user/        # 个人中心
│   ├── app.js          # 小程序入口文件
│   ├── app.json        # 小程序配置文件
│   └── app.wxss        # 全局样式
├── backend/            # 后端服务
│   ├── server.js       # Express服务器
│   └── package.json    # 后端依赖配置
└── README.md          # 项目说明
```

## 功能特性

### 前端功能
- 首页：数据输入和展示
- 个人中心：用户信息和数据统计
- 数据管理：添加、查看、清除数据

### 后端API
- `GET /api/data` - 获取所有数据
- `POST /api/data` - 添加新数据
- `GET /api/stats` - 获取统计信息
- `POST /api/clear` - 清除所有数据

## 快速开始

### 1. 安装后端依赖
```bash
cd backend
npm install
```

### 2. 启动后端服务
```bash
npm start
```
服务将在 http://localhost:3000 启动

### 3. 导入小程序
- 打开微信开发者工具
- 导入 `miniprogram` 目录
- 在详情中勾选"不校验合法域名"（用于本地开发）

### 4. 开始开发
- 前端代码在 `miniprogram/` 目录
- 后端代码在 `backend/` 目录
- 数据存储在 `backend/data.json`

## 技术栈

### 前端
- 微信小程序原生开发
- WXML + WXSS + JavaScript

### 后端
- Node.js + Express
- CORS 跨域支持
- 文件系统数据存储

## 注意事项

1. 开发时需要在微信开发者工具中关闭域名校验
2. 生产环境需要配置HTTPS和正式域名
3. 当前使用文件存储，生产环境建议使用数据库