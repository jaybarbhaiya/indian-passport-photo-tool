import React, { useRef, useEffect, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, RotateCw, Maximize2, Move, Layers, RefreshCw, Eye } from 'lucide-react';
import { ImageState } from '../types';

interface PhotoEditorCanvasProps {
  imageState: ImageState;
  onChange: (updated: Partial<ImageState>) => void;
  onCanvasRendered: (canvas: HTMLCanvasElement) => void;
}

export const PhotoEditorCanvas: React.FC<PhotoEditorCanvasProps> = ({
  imageState,
  onChange,
  onCanvasRendered,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showOverlay, setShowOverlay] = useState(true);

  // Mandatory target dimensions for Indian Passport Seva photo
  const TARGET_WIDTH = 630;
  const TARGET_HEIGHT = 810;

  useEffect(() => {
    if (!imageState.originalUrl || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Set canvas size strictly to 630 x 810 pixels
      canvas.width = TARGET_WIDTH;
      canvas.height = TARGET_HEIGHT;

      // Fill white background initially
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, TARGET_WIDTH, TARGET_HEIGHT);

      ctx.save();

      // Translate to center for rotation/pan
      const centerX = TARGET_WIDTH / 2 + imageState.panX;
      const centerY = TARGET_HEIGHT / 2 + imageState.panY;
      ctx.translate(centerX, centerY);

      // Rotation
      ctx.rotate((imageState.rotation * Math.PI) / 180);

      // Determine scale factor
      let drawWidth = img.width * imageState.zoom;
      let drawHeight = img.height * imageState.zoom;

      if (!imageState.maintainAspectRatio) {
        // MS Paint Mode: force stretch to fit box
        drawWidth = TARGET_WIDTH * imageState.zoom;
        drawHeight = TARGET_HEIGHT * imageState.zoom;
      } else {
        // Pro aspect fit scale
        const baseScale = Math.max(TARGET_WIDTH / img.width, TARGET_HEIGHT / img.height);
        drawWidth = img.width * baseScale * imageState.zoom;
        drawHeight = img.height * baseScale * imageState.zoom;
      }

      // Draw original image centered
      ctx.drawImage(img, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);

      // Apply Brightness & Contrast filter adjustments
      if (imageState.brightness !== 0 || imageState.contrast !== 0 || imageState.backgroundWhitening > 0) {
        const imageData = ctx.getImageData(0, 0, TARGET_WIDTH, TARGET_HEIGHT);
        const data = imageData.data;

        const contrastFactor = (259 * (imageState.contrast + 255)) / (255 * (259 - imageState.contrast));
        const brightnessOffset = imageState.brightness;
        const whiteningLevel = imageState.backgroundWhitening;

        for (let i = 0; i < data.length; i += 4) {
          let r = data[i];
          let g = data[i + 1];
          let b = data[i + 2];

          // Brightness
          r += brightnessOffset;
          g += brightnessOffset;
          b += brightnessOffset;

          // Contrast
          r = contrastFactor * (r - 128) + 128;
          g = contrastFactor * (g - 128) + 128;
          b = contrastFactor * (b - 128) + 128;

          // Background whitening algorithm (amplifies near-white/light pixels towards pure white)
          if (whiteningLevel > 0) {
            const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
            if (luminance > 180) {
              const blend = ((luminance - 180) / 75) * (whiteningLevel / 100);
              r = r + (255 - r) * blend;
              g = g + (255 - g) * blend;
              b = b + (255 - b) * blend;
            }
          }

          // Clamp 0-255
          data[i] = Math.min(255, Math.max(0, r));
          data[i + 1] = Math.min(255, Math.max(0, g));
          data[i + 2] = Math.min(255, Math.max(0, b));
        }

        ctx.putImageData(imageData, 0, 0);
      }

      ctx.restore();

      // Callback to update export preview & compliance auditor
      onCanvasRendered(canvas);
    };

    img.src = imageState.originalUrl;
  }, [imageState, onCanvasRendered]);

  // Drag Pan handling
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    onChange({
      panX: imageState.panX + dx,
      panY: imageState.panY + dy,
    });
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);

  const resetTransform = () => {
    onChange({
      zoom: 1.0,
      panX: 0,
      panY: 0,
      rotation: 0,
      maintainAspectRatio: true,
      brightness: 0,
      contrast: 0,
      backgroundWhitening: 0,
    });
  };

  return (
    <div className="space-y-4">
      {/* Editor Main Canvas Container */}
      <div className="relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-6 flex flex-col items-center justify-center min-h-[460px] shadow-2xl">
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative cursor-grab active:cursor-grabbing select-none shadow-2xl rounded border-2 border-indigo-500/30"
          style={{ width: '315px', height: '405px' }} // Scale preview to 50% for display
        >
          {/* Main 630x810 Rendered Canvas */}
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain rounded bg-white"
          />

          {/* SVG Guidelines Overlay (80% Head area, Eye line, Ears spacing) */}
          {showOverlay && (
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 630 810"
            >
              {/* Outer border highlight */}
              <rect x="0" y="0" width="630" height="810" fill="none" stroke="#6366f1" strokeWidth="4" opacity="0.6" />

              {/* 80% Head Coverage Zone Oval & Rectangle */}
              <ellipse
                cx="315"
                cy="370"
                rx="160"
                ry="230"
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                strokeDasharray="8 6"
              />
              
              {/* Top Space Limit Guide (space above head should not exceed ~100px) */}
              <line x1="100" y1="120" x2="530" y2="120" stroke="#f59e0b" strokeWidth="2" strokeDasharray="6 4" />
              <text x="315" y="105" fill="#f59e0b" fontSize="20" fontWeight="bold" textAnchor="middle">
                Top Space Guide (&lt;= 15%)
              </text>

              {/* Eye Alignment Line */}
              <line x1="80" y1="330" x2="550" y2="330" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="4 4" />
              <text x="315" y="320" fill="#60a5fa" fontSize="18" fontWeight="bold" textAnchor="middle">
                Eye Alignment Level
              </text>

              {/* Ear Distance Margin Guidelines */}
              <line x1="145" y1="200" x2="145" y2="580" stroke="#ec4899" strokeWidth="2" strokeDasharray="6 4" />
              <line x1="485" y1="200" x2="485" y2="580" stroke="#ec4899" strokeWidth="2" strokeDasharray="6 4" />
              <text x="315" y="650" fill="#10b981" fontSize="22" fontWeight="bold" textAnchor="middle">
                Target 80% Face Area
              </text>

              {/* Bottom Chin Guide */}
              <line x1="120" y1="590" x2="510" y2="590" stroke="#10b981" strokeWidth="2.5" strokeDasharray="4 4" />
            </svg>
          )}

          {/* Canvas Drag Hint Overlay */}
          <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-700 text-[10px] font-medium text-slate-300 flex items-center gap-1.5 pointer-events-none">
            <Move className="w-3 h-3 text-indigo-400" /> Pan &amp; Drag photo
          </div>

          <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-slate-700 text-[10px] font-mono font-bold text-emerald-400 pointer-events-none">
            630 x 810 px
          </div>
        </div>

        {/* Toolbar Controls below canvas */}
        <div className="mt-4 w-full max-w-lg bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 shadow-lg">
          {/* Zoom buttons */}
          <div className="flex items-center space-x-1">
            <button
              onClick={() => onChange({ zoom: Math.max(0.2, imageState.zoom - 0.1) })}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-300 w-12 text-center">
              {Math.round(imageState.zoom * 100)}%
            </span>
            <button
              onClick={() => onChange({ zoom: Math.min(4.0, imageState.zoom + 0.1) })}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Rotation buttons */}
          <div className="flex items-center space-x-1 border-l border-r border-slate-800 px-2">
            <button
              onClick={() => onChange({ rotation: (imageState.rotation - 90) % 360 })}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              title="Rotate Left 90°"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-slate-300 w-10 text-center">
              {imageState.rotation}°
            </span>
            <button
              onClick={() => onChange({ rotation: (imageState.rotation + 90) % 360 })}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              title="Rotate Right 90°"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Toggle Overlay & Reset */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowOverlay(!showOverlay)}
              className={`p-2 text-xs font-medium rounded-lg border transition-all flex items-center gap-1 ${
                showOverlay
                  ? 'bg-indigo-600/30 border-indigo-500/50 text-indigo-300'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
              title="Toggle Passport Seva Guidelines Overlay"
            >
              <Eye className="w-4 h-4" /> <span>80% Guide</span>
            </button>
            <button
              onClick={resetTransform}
              className="p-2 text-slate-400 hover:text-rose-400 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
              title="Reset Position & Zoom"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Aspect Ratio Toggle (Passport Seva MS Paint Rule) */}
        <div className="mt-3 w-full max-w-lg bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-3 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-indigo-200">MS Paint Dimension Mode</p>
            <p className="text-[11px] text-slate-400">Turn off "Maintain aspect ratio" to stretch image directly into 630 x 810 px</p>
          </div>
          <button
            onClick={() => onChange({ maintainAspectRatio: !imageState.maintainAspectRatio })}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all border ${
              !imageState.maintainAspectRatio
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                : 'bg-indigo-600 text-white border-indigo-500 shadow-md'
            }`}
          >
            {imageState.maintainAspectRatio ? 'Aspect Ratio: LOCKED' : 'Maintain Ratio: OFF (MS Paint)'}
          </button>
        </div>
      </div>
    </div>
  );
};
