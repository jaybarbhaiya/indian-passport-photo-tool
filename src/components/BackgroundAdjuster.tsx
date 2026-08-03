import React from 'react';
import { Sliders, Sun, Contrast, Wand2, RotateCcw } from 'lucide-react';
import { ImageState } from '../types';

interface BackgroundAdjusterProps {
  imageState: ImageState;
  onChange: (updated: Partial<ImageState>) => void;
}

export const BackgroundAdjuster: React.FC<BackgroundAdjusterProps> = ({
  imageState,
  onChange,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg">
            <Wand2 className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 font-outfit">Background & Color Fine-Tuning</h3>
        </div>
        <button
          onClick={() =>
            onChange({
              brightness: 0,
              contrast: 0,
              backgroundWhitening: 0,
            })
          }
          className="text-[11px] font-medium text-slate-400 hover:text-slate-200 flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-md transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> Reset Adjustments
        </button>
      </div>

      <div className="space-y-4">
        {/* Background Whitening Magic Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-indigo-300 flex items-center gap-1.5">
              <Wand2 className="w-3.5 h-3.5 text-indigo-400" /> Background Whitener
            </span>
            <span className="font-mono text-slate-400">{imageState.backgroundWhitening}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={imageState.backgroundWhitening}
            onChange={(e) => onChange({ backgroundWhitening: Number(e.target.value) })}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <p className="text-[11px] text-slate-400">
            Converts off-white / light grey studio backgrounds to crisp white.
          </p>
        </div>

        {/* Brightness Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300 flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-amber-400" /> Brightness
            </span>
            <span className="font-mono text-slate-400">{imageState.brightness}</span>
          </div>
          <input
            type="range"
            min="-50"
            max="50"
            value={imageState.brightness}
            onChange={(e) => onChange({ brightness: Number(e.target.value) })}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
        </div>

        {/* Contrast Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300 flex items-center gap-1.5">
              <Contrast className="w-3.5 h-3.5 text-sky-400" /> Contrast
            </span>
            <span className="font-mono text-slate-400">{imageState.contrast}</span>
          </div>
          <input
            type="range"
            min="-50"
            max="50"
            value={imageState.contrast}
            onChange={(e) => onChange({ contrast: Number(e.target.value) })}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
          />
        </div>
      </div>
    </div>
  );
};
