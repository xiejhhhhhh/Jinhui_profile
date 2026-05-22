# 个人主页方案

## 目标

为 `https://xiejhhhhhh.github.io` 生成一个轻量、可部署、可中英切换的个人主页 UI。内容不做传统学术简历堆叠，而是突出个人能力、AI agent 方向、未来人生目标、探索型人格、项目作品、荣誉经历和兴趣爱好。

## 参考项目理解

`AaronYang0628/docs` 是偏知识库/文档站的信息架构：左侧导航、About Me、Tools、Highlights、Dev Path，并使用类似 `gitGraph` 的路径叙事。你的主页不照搬技术文档，而是吸收其“可扫描、像个人知识地图一样组织内容”的特点。

## 信息架构

1. Hero：ENFP、Earth Needs Fearless Player、Jinray 英文名、三大目标入口。
2. Profile：三个目标作为个人操作系统：AI for Science、地球 online、AIGC + 赛博永生。
3. AI for Science：整合科研项目经历、ResearchDraft.ai、马铃薯病害早检、Euclid VIS AI-ready 表征和相关技术栈。
4. 地球 online：页面内 3D 地球标记已去过的地点，并提供 Google Earth Web 跳转。
5. Life System：用图片卡片和交互文案展示徒步、滑雪、潜水、摄影/绘画。
6. AIGC + 赛博永生：整合 AI Worker Clone、长期记忆、人在回路、世界模型与多模态城市空间理解。
7. Contact：邮箱与 GitHub。

## 设计策略

- 中文优先，英文可切换。
- 深浅色可切换，适合科研个人主页和 GitHub Pages。
- 不依赖构建工具，直接静态部署。
- 保留文档站的侧栏气质，但首屏更像赛博朋克个人操作系统与探索者面板。
