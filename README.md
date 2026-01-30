# PixelBean Online - 拼豆图纸生成器

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.21-yellow.svg)](https://vitejs.dev/)
[![Version](https://img.shields.io/badge/version-0.2.0-green.svg)]()
[![Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black.svg)](https://pixelbean-online.vercel.app/)

🖼️ **免费在线将照片转为拼豆图纸** - 支持 Perler、Artkal、Mard、盼盼等多种品牌，一键导出 PNG 格式的完整图纸和材料统计。

## ✨ 主要功能

### 🎨 智能图片处理
- **自动比例识别**：导入图片后自动检测并适应原始宽高比
- **智能像素化**：将照片转换为拼豆图案，支持多种尺寸调节
- **多种上传方式**：支持点击上传、拖拽上传和粘贴图片

### 🏷️ 品牌色卡支持
- **Perler (国际)**：60种经典颜色，国际标准
- **Artkal (国产高端)**：50种专业配色，高品质选择
- **Mard (国产)**：200+种丰富色彩，全面覆盖
- **盼盼 (平价)**：40种基础颜色，性价比之选

### 📊 智能统计
- **实时色卡统计**：自动统计每种颜色使用数量
- **字母顺序排序**：按色卡ID字母顺序排列，便于查找
- **材料清单**：清晰显示每种颜色的ID、名称和使用数量

### 🎯 导出功能
- **PNG导出**：导出包含图案和完整统计信息的PNG文件
- **高清画质**：支持高分辨率导出，适合打印
- **完整信息**：导出文件包含图案、网格和材料统计

### 🎛️ 个性化设置
- **尺寸调节**：16-96像素范围自由调节
- **显示选项**：可选择显示色卡ID、名称或十六进制值
- **网格显示**：可选显示网格线和坐标标注
- **品牌切换**：一键切换不同品牌色卡

## 🚀 快速开始

### 在线使用
访问 [PixelBean Online](https://pixelbean-online.vercel.app/) 直接在线使用，无需安装。

### 本地开发
```bash
# 克隆项目
git clone https://github.com/MoriXream/pixelbean-online.git
cd pixelbean-online

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

### 部署到Vercel
```bash
# 安装Vercel CLI
npm install -g vercel

# 登录Vercel
vercel login

# 部署项目
vercel --prod

# 或使用npx
npx vercel --prod
```

## 📋 版本更新日志

### v0.2.0 (2026-01-30)
- 🎨 **UI全面重设计** - 参考iOS系统风格优化界面
- ✨ **现代化视觉效果** - 添加平滑动画、卡片布局和圆角设计
- 📱 **响应式优化** - 改进移动端适配和触摸体验
- 🎯 **交互增强** - 按钮波纹效果、悬停动画和加载状态
- 🚀 **部署优化** - 配置Vercel自动部署，提升访问速度
- 🛠️ **开发体验** - 添加Vercel配置文件，支持一键部署

### v0.1.2 (2025-01-30)
- 🎨 **智能优化**
- 🔄 实现图片自动比例适应，无需手动选择画幅比例
- 📊 优化色卡统计，按ID字母顺序排序
- 🎯 移除PDF导出功能，专注PNG导出体验
- 🧹 清理代码，移除未使用的依赖

### v0.1.1 (2025-01-30)
- 🏷️ **新增品牌支持**
- ➕ 添加Artkal品牌色卡（50种颜色）
- ➕ 添加Mard品牌色卡（200+种颜色）
- ➕ 添加盼盼品牌色卡（40种颜色）
- 🎯 优化PNG导出功能，包含完整统计信息

### v0.1.0 (2025-01-30)
- ✨ **初始发布**
- 🎨 支持图片上传和自动比例识别
- 🏷️ 添加Perler品牌色卡支持（60种颜色）
- 📊 实现基础色卡统计功能
- 🎯 支持PNG格式导出

## 🛠️ 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式处理**：CSS Modules
- **图片处理**：Canvas API
- **导出功能**：html2canvas
- **颜色匹配**：欧几里得距离算法

## 📁 项目结构

```
pixelbean-online/
├── public/
│   └── vite.svg
├── src/
│   ├── App.tsx          # 主应用组件
│   ├── App.css          # 样式文件
│   ├── main.tsx         # 应用入口
│   ├── types.ts         # TypeScript类型定义
│   └── palettes.ts      # 品牌色卡数据
├── index.html
├── package.json
├── vercel.json          # Vercel部署配置
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- 感谢所有为拼豆艺术贡献的艺术家和设计师
- 感谢开源社区提供的优秀工具和库
- 特别感谢Perler、Artkal、Mard、盼盼等品牌的优质产品

---

**PixelBean Online** - 让创意从像素开始！🎨✨
