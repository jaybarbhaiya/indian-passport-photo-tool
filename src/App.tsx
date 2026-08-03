import React, { useState, useCallback } from 'react';
import { Camera, Globe, Shield, Image as ImageIcon } from 'lucide-react';
import { ImageState, ComplianceStatus } from './types';
import { CaptureGuidelines } from './components/CaptureGuidelines';
import { PhotoUploader } from './components/PhotoUploader';
import { PhotoEditorCanvas } from './components/PhotoEditorCanvas';
import { BackgroundAdjuster } from './components/BackgroundAdjuster';
import { ComplianceChecker } from './components/ComplianceChecker';
import { ExportPanel } from './components/ExportPanel';
import { PrintSheetGenerator } from './components/PrintSheetGenerator';

export const App: React.FC = () => {
  const [imageState, setImageState] = useState<ImageState>({
    originalUrl: null,
    width: 0,
    height: 0,
    fileName: '',
    zoom: 1.0,
    panX: 0,
    panY: 0,
    rotation: 0,
    maintainAspectRatio: true,
    brightness: 0,
    contrast: 0,
    backgroundWhitening: 0,
    bgColorSample: null,
    jpegQuality: 0.92,
  });

  const [photoCanvas, setPhotoCanvas] = useState<HTMLCanvasElement | null>(null);
  const [renderCount, setRenderCount] = useState<number>(0);
  const [complianceStatus, setComplianceStatus] = useState<ComplianceStatus>({
    dimensionsValid: true,
    formatValid: true,
    fileSizeValid: true,
    fileSizeBytes: 180000,
    resolutionRecommended: true,
  });

  const handleImageLoaded = (updatedState: Partial<ImageState>) => {
    setImageState((prev) => ({
      ...prev,
      ...updatedState,
    }));
  };

  const handleCanvasRendered = useCallback((canvas: HTMLCanvasElement) => {
    setPhotoCanvas(canvas);
    setRenderCount((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-12">
      {/* Background Glow Accents */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-tr from-indigo-600 to-emerald-500 text-white rounded-xl shadow-lg shadow-indigo-500/20">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-100 font-outfit tracking-tight flex items-center gap-2">
                Passport Seva Studio <span className="text-xs bg-indigo-500/20 text-indigo-300 font-mono px-2 py-0.5 rounded border border-indigo-500/30">630x810 Exact</span>
              </h1>
              <p className="text-xs text-slate-400">Official Indian Passport Photo Resizer &amp; Auto-Compressor (&lt; 250KB)</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs text-slate-300">
              <Globe className="w-3.5 h-3.5 text-emerald-400" /> Web Application
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Photo Capture & Upload Guidelines Accordion */}
        <CaptureGuidelines />

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Image Canvas & Tools (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Uploader Box */}
            <PhotoUploader onImageLoaded={handleImageLoaded} currentImage={imageState.originalUrl} />

            {/* Interactive Canvas Editor */}
            {imageState.originalUrl ? (
              <PhotoEditorCanvas
                imageState={imageState}
                onChange={handleImageLoaded}
                onCanvasRendered={handleCanvasRendered}
              />
            ) : (
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center text-slate-500 space-y-3">
                <ImageIcon className="w-12 h-12 mx-auto text-slate-700" />
                <p className="text-sm font-medium">No portrait photo loaded yet</p>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Upload your photo above or click "Load Sample High-Res Demo Portrait" to test all tools instantly.
                </p>
              </div>
            )}

            {/* Background Fine-Tuning */}
            {imageState.originalUrl && (
              <BackgroundAdjuster imageState={imageState} onChange={handleImageLoaded} />
            )}
          </div>

          {/* Right Column: Compliance Audit, Exporter & Print Sheet (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Smart Exporter */}
            <ExportPanel
              photoCanvas={photoCanvas}
              imageState={imageState}
              renderCount={renderCount}
              onComplianceUpdate={setComplianceStatus}
            />

            {/* Compliance Audit Dashboard */}
            <ComplianceChecker status={complianceStatus} imageState={imageState} />

            {/* 4x6 Print Sheet Generator */}
            <PrintSheetGenerator photoCanvas={photoCanvas} renderCount={renderCount} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-800/80 pt-8 text-center text-xs text-slate-500 space-y-2">
        <div className="flex items-center justify-center space-x-2">
          <Shield className="w-4 h-4 text-indigo-400" />
          <span>Client-side Privacy Guaranteed — Photos process entirely in your web browser without server uploads.</span>
        </div>
        <p>© Passport Seva Photo Studio Tool. Designed according to official Indian Passport Seva photo upload specifications.</p>
      </footer>
    </div>
  );
};

export default App;
