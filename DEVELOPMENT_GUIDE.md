# 微信小程序：表情包预览与 AI 创作（FastAPI + uni-app Vue3）

目标：在本机运行一个“表情包预览 + AI 创作”小程序，前端展示表情分类与创作面板，后端提供基础 API 占位接口。

项目结构
```
backend/   # Python 后端（FastAPI）
weapp/     # uni-app 小程序前端（Vue 3）
```

---

## 1. 环境准备

### 1.1 基础工具
- Python 3.10
- Node.js v24.13.0
- npm 11.6.2
- 微信开发者工具（预览/调试小程序）

验证版本：
```
python --version
node --version
npm --version
```

### 1.2 Python 虚拟环境（backend）
在项目根目录执行：
```
python -m venv .venv
.\.venv\Scripts\activate
```

安装后端依赖：
```
pip install fastapi uvicorn
```

---

## 2. 后端 API（FastAPI）

后端提供基础健康检查与 AI 创作占位接口：
- `GET /health`
- `POST /ai/create`

启动后端（在根目录执行）：
```
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

---

## 3. 前端小程序开发（uni-app Vue 3）

前端页面为表情包预览 + AI 创作面板，位于：
```
weapp/src/pages/index/index.vue
```

编译小程序：
```
cd weapp
npm install
npm run dev:mp-weixin
```

微信开发者工具导入：
```
weapp/dist/dev/mp-weixin
```

---

## 4. 运行顺序（简版）
1. `uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000`
2. `cd weapp && npm run dev:mp-weixin`
3. 微信开发者工具导入 `weapp/dist/dev/mp-weixin`

---

## 5. 发布上线（简要）
- 小程序发布需要账号与审核。
- 若接入真实 AI 服务，后端必须部署在公网 HTTPS 域名。
- 微信公众平台配置合法请求域名后再发布。
