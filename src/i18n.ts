import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 翻译资源
const resources = {
  en: {
    translation: {
      title: "PixelBean Online",
      subtitle: "Upload a photo and generate bead patterns instantly ✨",
      uploadTitle: "Upload Image",
      uploadDesc: "Convert photos to bead patterns",
      dragDrop: "📎 Drag & drop image",
      paste: "⌨️ Paste image",
      clickSelect: "🖱️ Click to select",
      brand: "Brand",
      size: "Size",
      showColorIds: "Show Color IDs",
      displayType: "Display Type",
      id: "ID",
      name: "Name",
      hex: "Hex",
      showGrid: "Show Grid",
      changeImage: "Change Image",
      exportPNG: "Export PNG",
      exporting: "Exporting...",
      colorStats: "Color Statistics ({{count}} colors)",
      ratio: " ({{ratio}}:1)"
    }
  },
  zh: {
    translation: {
      title: "PixelBean Online",
      subtitle: "上传照片，一键生成拼豆图纸 ✨",
      uploadTitle: "上传图片",
      uploadDesc: "将照片转换为拼豆图纸",
      dragDrop: "📎 拖拽图片",
      paste: "⌨️ 粘贴图片",
      clickSelect: "🖱️ 点击选择",
      brand: "品牌",
      size: "尺寸",
      showColorIds: "显示色卡ID",
      displayType: "显示类型",
      id: "ID",
      name: "名称",
      hex: "Hex",
      showGrid: "显示网格",
      changeImage: "换图",
      exportPNG: "导出 PNG",
      exporting: "导出中...",
      colorStats: "色卡统计 ({{count}} 种颜色)",
      ratio: " ({{ratio}}:1)"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh', // 默认语言
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;