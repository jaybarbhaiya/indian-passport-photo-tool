import React, { useState } from 'react';
import { Camera, CheckCircle2, AlertTriangle, Info, ChevronDown, ChevronUp, ShieldAlert } from 'lucide-react';

export const CaptureGuidelines: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl backdrop-blur-md transition-all">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-indigo-950/60 to-slate-900/80 border-b border-slate-800 text-left hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-100 font-outfit">Passport Seva Photo Capture Checklist</h2>
            <p className="text-xs text-slate-400">Official Indian Passport Portal rules & recommendations</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full font-medium flex items-center gap-1 border border-amber-500/30">
            <ShieldAlert className="w-3.5 h-3.5" /> 12 Attempt Limit
          </span>
          {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-6 space-y-4 text-sm text-slate-300 bg-slate-950/40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left Column: Requirements */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-outfit flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Essential Photo Rules
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span><strong>Distance & Clothes:</strong> Shoot from &gt;= 1.5m away with flashlight off. Wear <strong>dark clothes</strong>.</span>
                </li>
                <li className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span><strong>Lighting & Expression:</strong> Light-colored background, even lighting across face, no shadows or red-eye. Eyes open, neutral expression.</span>
                </li>
                <li className="flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                  <span className="text-indigo-400 font-bold">•</span>
                  <span><strong>Face Visibility:</strong> Forehead visible (no hair/caps). Ears must be clearly visible. Head straight. Turban must be light color (white/light blue).</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Dimensions & Specs */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-outfit flex items-center gap-1.5">
                <Info className="w-4 h-4 text-indigo-400" /> Mandatory Technical Output
              </h3>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-indigo-950/40 border border-indigo-500/30 rounded-lg flex items-center justify-between">
                  <span className="text-slate-300">Exact Dimensions</span>
                  <span className="font-mono text-indigo-300 font-bold bg-indigo-900/60 px-2 py-0.5 rounded">630 x 810 px</span>
                </div>
                <div className="p-2.5 bg-emerald-950/40 border border-emerald-500/30 rounded-lg flex items-center justify-between">
                  <span className="text-slate-300">Maximum File Size</span>
                  <span className="font-mono text-emerald-300 font-bold bg-emerald-900/60 px-2 py-0.5 rounded">&lt; 250 KB (JPEG)</span>
                </div>
                <div className="p-2.5 bg-sky-950/40 border border-sky-500/30 rounded-lg flex items-center justify-between">
                  <span className="text-slate-300">Face Height Coverage</span>
                  <span className="font-mono text-sky-300 font-bold bg-sky-900/60 px-2 py-0.5 rounded">~80% of area</span>
                </div>
                <div className="p-2.5 bg-purple-950/40 border border-purple-500/30 rounded-lg flex items-center justify-between">
                  <span className="text-slate-300">Source Resolution Tip</span>
                  <span className="font-mono text-purple-300 font-bold bg-purple-900/60 px-2 py-0.5 rounded">&gt; 2500 x 2500 px</span>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Box for 12 Attempt Limit */}
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-200/90 leading-relaxed">
              <strong>Passport Seva Warning:</strong> The official portal allows up to <strong>12 uploads maximum</strong>. After 12 attempts, your account will be locked from uploading further images. Our tool auto-verifies resolution, aspect ratio, 80% head coverage, and file size to ensure your photo passes on attempt #1!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
