import { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { useTranslation } from 'react-i18next';
import './App.css';
import { BRANDS } from './palettes';
import { BeadColor } from './types';

function findClosestColor(r: number, g: number, b: number, palette: BeadColor[]) {
  let minDist = Infinity;
  let closest = palette[0];
  for (const color of palette) {
    const [cr, cg, cb] = color.rgb;
    const dist = Math.pow(r - cr, 2) + Math.pow(g - cg, 2) + Math.pow(b - cb, 2);
    if (dist < minDist) {
      minDist = dist;
      closest = color;
    }
  }
  return closest;
}

// ========== 主组件 ==========
export default function App() {
  const { t, i18n } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [size, setSize] = useState<number>(32);
  const [showIds, setShowIds] = useState<boolean>(false);
  const [displayType, setDisplayType] = useState<'id' | 'name' | 'hex'>('id');
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [selectedBrand, setSelectedBrand] = useState<string>('perler');
  const [colorStats, setColorStats] = useState<Record<string, number>>({});
  const [imageAspectRatio, setImageAspectRatio] = useState<number | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  const maxDim = size;
  let gridWidth: number, gridHeight: number;
  if (imageAspectRatio && imageAspectRatio >= 1) {
    // 宽大于高或相等
    gridWidth = maxDim;
    gridHeight = Math.round(maxDim / imageAspectRatio);
  } else if (imageAspectRatio) {
    // 高大于宽
    gridHeight = maxDim;
    gridWidth = Math.round(maxDim * imageAspectRatio);
  } else {
    // 默认1:1
    gridWidth = maxDim;
    gridHeight = maxDim;
  }

  // 图片上传处理
  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setImage(img);
        setImageAspectRatio(img.width / img.height);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // 粘贴 & 拖拽支持
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          if (blob) handleImageUpload(blob);
        }
      }
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith('image/')) {
        handleImageUpload(file);
      }
    };

    const handleDragOver = (e: DragEvent) => e.preventDefault();

    window.addEventListener('paste', handlePaste);
    window.addEventListener('drop', handleDrop);
    window.addEventListener('dragover', handleDragOver);

    return () => {
      window.removeEventListener('paste', handlePaste);
      window.removeEventListener('drop', handleDrop);
      window.removeEventListener('dragover', handleDragOver);
    };
  }, []);

  // 渲染拼豆预览
  useEffect(() => {
    if (!image || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const maxDim = size;
    let gridWidth: number, gridHeight: number;
    if (imageAspectRatio && imageAspectRatio >= 1) {
      // 宽大于高或相等
      gridWidth = maxDim;
      gridHeight = Math.round(maxDim / imageAspectRatio);
    } else if (imageAspectRatio) {
      // 高大于宽
      gridHeight = maxDim;
      gridWidth = Math.round(maxDim * imageAspectRatio);
    } else {
      // 默认1:1
      gridWidth = maxDim;
      gridHeight = maxDim;
    }
    const cellSize = 16;
    const margin = showGrid ? 20 : 0;
    canvas.width = gridWidth * cellSize + margin;
    canvas.height = gridHeight * cellSize + margin;

    // 清空canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = gridWidth;
    tempCanvas.height = gridHeight;
    const tempCtx = tempCanvas.getContext('2d')!;
    const cropSize = Math.min(image.width, image.height);
    const sx = (image.width - cropSize) / 2;
    const sy = (image.height - cropSize) / 2;
    tempCtx.drawImage(image, sx, sy, cropSize, cropSize, 0, 0, gridWidth, gridHeight);

    const imageData = tempCtx.getImageData(0, 0, gridWidth, gridHeight);
    const data = imageData.data;

    // 初始化颜色统计
    const colorCount: Record<string, number> = {};

    for (let y = 0; y < gridHeight; y++) {
      for (let x = 0; x < gridWidth; x++) {
        const idx = (y * gridWidth + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const closest = findClosestColor(r, g, b, BRANDS[selectedBrand].colors);
        ctx.fillStyle = closest.hex;
        ctx.fillRect(margin + x * cellSize, margin + y * cellSize, cellSize, cellSize);
        
        // 统计颜色使用数量
        colorCount[closest.id] = (colorCount[closest.id] || 0) + 1;
        
        if (showIds) {
          const displayText = displayType === 'id' ? closest.id : displayType === 'name' ? closest.name : closest.hex;
          ctx.fillStyle = '#fff';
          ctx.font = `${Math.floor(cellSize * 0.5)}px Arial`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(displayText, margin + x * cellSize + cellSize / 2, margin + y * cellSize + cellSize / 2);
        }
      }
    }

    if (showGrid) {
      // 绘制网格线
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1;
      for (let i = 0; i <= gridWidth; i++) {
        // 垂直线
        ctx.beginPath();
        ctx.moveTo(margin + i * cellSize, margin);
        ctx.lineTo(margin + i * cellSize, margin + gridHeight * cellSize);
        ctx.stroke();
      }
      for (let i = 0; i <= gridHeight; i++) {
        // 水平线
        ctx.beginPath();
        ctx.moveTo(margin, margin + i * cellSize);
        ctx.lineTo(margin + gridWidth * cellSize, margin + i * cellSize);
        ctx.stroke();
      }

      // 标注网格数
      ctx.fillStyle = '#000';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // 顶部列标注
      for (let x = 0; x < gridWidth; x++) {
        ctx.fillText((x + 1).toString(), margin + x * cellSize + cellSize / 2, margin / 2);
      }
      // 左侧行标注
      ctx.textAlign = 'right';
      for (let y = 0; y < gridHeight; y++) {
        ctx.fillText((y + 1).toString(), margin / 2, margin + y * cellSize + cellSize / 2);
      }
    }

    // 更新颜色统计状态
    setColorStats(colorCount);
  }, [image, size, showIds, displayType, showGrid, imageAspectRatio, selectedBrand]);

  // 导出 PNG
  const handleExportPNG = async () => {
    if (!canvasRef.current || !image || isExporting) return;

    setIsExporting(true);
    try {
      const printContainer = document.createElement("div");
      printContainer.style.position = "fixed";
      printContainer.style.left = "-9999px";
      printContainer.style.padding = "20px";
      printContainer.style.fontFamily = "Arial, sans-serif";
      printContainer.style.backgroundColor = "#fff";
      printContainer.style.display = "flex";
      printContainer.style.flexDirection = "column";
      printContainer.style.alignItems = "center";
      printContainer.style.gap = "20px";
      document.body.appendChild(printContainer);

      // 复制canvas
      const canvasClone = document.createElement("canvas");
      canvasClone.width = canvasRef.current.width;
      canvasClone.height = canvasRef.current.height;
      const cloneCtx = canvasClone.getContext("2d")!;
      cloneCtx.drawImage(canvasRef.current, 0, 0);
      printContainer.appendChild(canvasClone);

      // 色卡统计
      if (Object.keys(colorStats).length > 0) {
        const legend = document.createElement("div");
        legend.style.display = "flex";
        legend.style.flexWrap = "wrap";
        legend.style.gap = "10px";
        legend.style.justifyContent = "center";
        legend.style.maxWidth = "800px";

        Object.entries(colorStats)
          .sort(([a], [b]) => a.localeCompare(b))
          .forEach(([colorId, count]) => {
            const colorInfo = BRANDS[selectedBrand].colors.find(c => c.id === colorId);
            const box = document.createElement("div");
            box.style.display = "flex";
            box.style.alignItems = "center";
            box.style.gap = "6px";
            box.style.background = "#f8f9fa";
            box.style.padding = "6px 10px";
            box.style.borderRadius = "6px";
            box.style.border = "1px solid #dee2e6";
            box.style.fontSize = "12px";

            const swatch = document.createElement("div");
            swatch.style.width = "16px";
            swatch.style.height = "16px";
            swatch.style.backgroundColor = colorInfo?.hex || '#000';
            swatch.style.border = "1px solid #333";
            swatch.style.borderRadius = "2px";

            const label = document.createElement("span");
            label.textContent = `${colorId} ${colorInfo?.name || ''} × ${count}`;
            label.style.color = "#495057";

            box.appendChild(swatch);
            box.appendChild(label);
            legend.appendChild(box);
          });

        printContainer.appendChild(legend);
      }

      // 生成 PNG
      const canvasImg = await html2canvas(printContainer, { scale: 2, backgroundColor: "#fff" });
      const imgData = canvasImg.toDataURL("image/png");
      const link = document.createElement('a');
      link.download = `PixelBean_${gridWidth}x${gridHeight}.png`;
      link.href = imgData;
      link.click();

      document.body.removeChild(printContainer);
    } finally {
      setIsExporting(false);
    }
  };



  return (
    <div className="app">
      <header>
        <h1>{t('title')}</h1>
        <p>{t('subtitle')}</p>
        <div className="language-selector">
          <button 
            onClick={() => changeLanguage('zh')} 
            className={i18n.language === 'zh' ? 'active' : ''}
          >
            中文
          </button>
          <button 
            onClick={() => changeLanguage('en')} 
            className={i18n.language === 'en' ? 'active' : ''}
          >
            English
          </button>
        </div>
      </header>

      {!image ? (
        <div
          className="upload-area"
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <div style={{ fontSize: '64px', marginBottom: '16px', opacity: 0.7 }}>📸</div>
          <h2 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: '600', color: 'var(--ios-text)' }}>
            {t('uploadTitle')}
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--ios-secondary-text)', margin: '0 0 16px 0', textAlign: 'center' }}>
            {t('uploadDesc')}
          </p>
          <div style={{ display: 'flex', gap: '12px', fontSize: '14px', color: 'var(--ios-gray)' }}>
            <span>{t('dragDrop')}</span>
            <span>{t('paste')}</span>
            <span>{t('clickSelect')}</span>
          </div>
          <input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
            style={{ display: 'none' }}
          />
        </div>
      ) : (
        <div className="editor">
          <div className="controls">
            <label>
              <span>{t('brand')}</span>
              <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                {Object.values(BRANDS).map(brand => (
                  <option key={brand.key} value={brand.key}>{brand.name}</option>
                ))}
              </select>
            </label>
            <label>
              <span>{t('size')}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '13px', color: 'var(--ios-secondary-text)' }}>
                  {gridWidth}×{gridHeight}
                  {imageAspectRatio && t('ratio', { ratio: (imageAspectRatio).toFixed(2) })}
                </span>
                <input
                  type="range"
                  min="16"
                  max="96"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="slider"
                />
              </div>
            </label>
            <label>
              <input
                type="checkbox"
                checked={showIds}
                onChange={(e) => setShowIds(e.target.checked)}
              />
              <span>{t('showColorIds')}</span>
            </label>
            {showIds && (
              <label>
                <span>{t('displayType')}</span>
                <select
                  value={displayType}
                  onChange={(e) => setDisplayType(e.target.value as 'id' | 'name' | 'hex')}
                >
                  <option value="id">{t('id')}</option>
                  <option value="name">{t('name')}</option>
                  <option value="hex">{t('hex')}</option>
                </select>
              </label>
            )}
            <label>
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
              />
              <span>{t('showGrid')}</span>
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setImage(null)} style={{ backgroundColor: 'var(--ios-gray)' }}>
                {t('changeImage')}
              </button>
              <button onClick={handleExportPNG} disabled={isExporting}>
                {isExporting ? t('exporting') : t('exportPNG')}
              </button>
            </div>
          </div>

          <div className="preview">
            <canvas ref={canvasRef} />
            {Object.keys(colorStats).length > 0 && (
              <div className="color-legend">
                <h3>{t('colorStats', { count: Object.keys(colorStats).length })}</h3>
                <div className="color-stats">
                  {Object.entries(colorStats)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([colorId, count]) => {
                      const colorInfo = BRANDS[selectedBrand].colors.find(c => c.id === colorId);
                      return (
                        <div key={colorId} className="color-stat-item">
                          <div 
                            className="color-swatch" 
                            style={{ backgroundColor: colorInfo?.hex || '#000' }}
                          ></div>
                          <span className="color-info">
                            {colorId} {colorInfo?.name || ''} × {count}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
