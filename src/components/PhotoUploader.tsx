import React, { useRef } from 'react';
import { Upload, Image as ImageIcon, AlertCircle, Sparkles } from 'lucide-react';
import { ImageState } from '../types';

interface PhotoUploaderProps {
  onImageLoaded: (imgState: Partial<ImageState>) => void;
  currentImage: string | null;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({ onImageLoaded, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadImageFromFile(file);
    }
  };

  const loadImageFromFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        onImageLoaded({
          originalUrl: url,
          width: img.naturalWidth,
          height: img.naturalHeight,
          fileName: file.name,
          zoom: 1.0,
          panX: 0,
          panY: 0,
          rotation: 0,
        });
      };
      img.src = url;
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      loadImageFromFile(file);
    }
  };

  // Generate a sample portrait svg data URL for quick user testing
  const loadSamplePortrait = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 3000;
    canvas.height = 3000;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Light grey studio background
      const gradient = ctx.createLinearGradient(0, 0, 0, 3000);
      gradient.addColorStop(0, '#f0f3f8');
      gradient.addColorStop(1, '#e2e7f0');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 3000, 3000);

      // Dark clothing / suit shoulders
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.ellipse(1500, 2900, 1100, 700, 0, 0, Math.PI * 2);
      ctx.fill();

      // Neck
      ctx.fillStyle = '#f5d0b0';
      ctx.fillRect(1350, 1900, 300, 450);

      // Face Oval
      ctx.fillStyle = '#fcd9bd';
      ctx.beginPath();
      ctx.ellipse(1500, 1400, 650, 850, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hair (Forehead visible)
      ctx.fillStyle = '#331e11';
      ctx.beginPath();
      ctx.arc(1500, 1000, 660, Math.PI * 1.1, Math.PI * 1.9);
      ctx.fill();

      // Ears
      ctx.fillStyle = '#f8cfb0';
      ctx.beginPath();
      ctx.ellipse(820, 1400, 90, 160, 0, 0, Math.PI * 2);
      ctx.ellipse(2180, 1400, 90, 160, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(1250, 1300, 90, 50, 0, 0, Math.PI * 2);
      ctx.ellipse(1750, 1300, 90, 50, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(1250, 1300, 35, 0, Math.PI * 2);
      ctx.arc(1750, 1300, 35, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.strokeStyle = '#e2ab84';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(1500, 1300);
      ctx.lineTo(1470, 1550);
      ctx.lineTo(1530, 1550);
      ctx.stroke();

      // Neutral Mouth
      ctx.strokeStyle = '#cb7d62';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(1360, 1750);
      ctx.lineTo(1640, 1750);
      ctx.stroke();

      const sampleUrl = canvas.toDataURL('image/png');
      onImageLoaded({
        originalUrl: sampleUrl,
        width: 3000,
        height: 3000,
        fileName: 'sample_passport_portrait.png',
        zoom: 1.0,
        panX: 0,
        panY: 0,
        rotation: 0,
      });
    }
  };

  return (
    <div className="space-y-3">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
      />

      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 ${
          currentImage
            ? 'border-indigo-500/50 bg-indigo-950/20 hover:bg-indigo-950/30'
            : 'border-slate-700 bg-slate-900/50 hover:border-indigo-500 hover:bg-slate-800/40'
        }`}
      >
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">
              {currentImage ? 'Click or drop to replace portrait photo' : 'Upload your portrait photo'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Supports JPEG, PNG, WEBP. High resolution (&gt; 2500 x 2500 px) recommended.
            </p>
          </div>
        </div>
      </div>

      {!currentImage && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={loadSamplePortrait}
            className="inline-flex items-center space-x-2 text-xs font-medium text-indigo-400 hover:text-indigo-300 bg-indigo-950/60 hover:bg-indigo-900/80 border border-indigo-500/30 px-3.5 py-2 rounded-xl transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample High-Res Demo Portrait (3000x3000px)</span>
          </button>
        </div>
      )}
    </div>
  );
};
