# 多通道 5G 消息融合分发处理系统

基于 AI 驱动的多模态融合与智能分发平台，旨在展示复杂的 5G 消息处理算法流程。本系统通过模拟接收、融合、决策、分发和监控五个核心步骤，为运营商和企业用户提供直观的算法效果展示和性能对比分析。

![System Status](https://img.shields.io/badge/Status-Development-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 核心功能

*   **智能处理流程 (Smart Process)**: 可视化展示消息接收、多模态融合、智能决策、加密分发、反馈优化 5 步闭环流程。
*   **多场景模拟 (Scenario Simulator)**: 内置金融、医疗、交通、电商四大典型业务场景，一键演示不同场景下的算法调度策略。
*   **实时监控 (Dashboard)**: 实时展示 RCS/SMS/OTT/5G 专用通道的负载、延迟及系统吞吐量。
*   **性能对比 (Comparison)**: 直观对比本系统与传统单通道分发系统在成功率、时延、能耗等方面的性能差异。
*   **系统管理 (Admin)**: 支持动态配置通道权重、安全加密等级及自动优化策略。

## 🚀 快速开始

### 在线体验
本项目支持一键部署到 Vercel。
访问我们的演示地址：(在此处填写您的 Vercel 部署链接，例如 https://5gnews.vercel.app)

### 本地运行

如果您是开发者，希望在本地运行或二次开发，请按照以下步骤操作：

**1. 克隆项目**
```bash
git clone https://github.com/jijidai/5Gnews.git
cd 5Gnews
```

**2. 安装依赖**
```bash
npm install
# 或者使用 yarn
yarn
```

**3. 启动开发服务器**
```bash
npm run dev
```
启动后，访问 `http://localhost:5173` 即可查看系统。

**4. 构建生产版本**
```bash
npm run build
```

## 🛠️ 技术栈

*   **前端框架**: React 18 + TypeScript
*   **构建工具**: Vite
*   **UI 框架**: Tailwind CSS
*   **路由管理**: React Router v6
*   **图标库**: Lucide React
*   **可视化**: 自定义 Canvas/CSS 动画模拟

## 📂 目录结构

```
src/
├── components/      # 公共组件 (Layout, Sidebar等)
├── pages/           # 页面组件
│   ├── Home.tsx        # 首页
│   ├── ProcessFlow.tsx # 智能处理流程演示
│   ├── Simulator.tsx   # 场景模拟器
│   ├── Dashboard.tsx   # 实时监控
│   ├── Comparison.tsx  # 性能对比
│   └── Admin.tsx       # 系统管理
├── lib/             # 工具函数
└── App.tsx          # 根组件与路由配置
```

## 🤝 贡献指南

欢迎提交 Issue 或 Pull Request 来改进本项目！

1. Fork 本仓库
2. 创建您的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

---
© 2024 5G Message Fusion System. All Rights Reserved.
