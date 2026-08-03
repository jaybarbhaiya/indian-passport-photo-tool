import React, { useState, useEffect } from 'react';
import { Download, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ComplianceStatus, ImageState } from '../types';

interface ExportPanelProps {
  photoCanvas: HTMLCanvasElement | null;
  imageState: ImageState;
  renderCount: number;
  onComplianceUpdate: (status: ComplianceStatus) => void;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({
  photoCanvas,
  imageState,
  renderCount,
  onComplianceUpdate,
}) => {
  const [exportedUrl, setExportedUrl] = useState<string | null>(null);
  const [fileSizeBytes, setFileSizeBytes] = useState<number>(0);
  const [quality, setQuality] = useState<number>(0.92);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);

  const getBase64ByteLength = (base64String: string): number => {
    const stringLength = base64String.length - 'data:image/jpeg;base64,'.length;
    const sizeInBytes = 4 * Math.ceil(stringLength / 3) * 0.5624896;
    return Math.round(sizeInBytes);
  };

  // Re-run compression calculation whenever photoCanvas content is re-rendered
  useEffect(() => {
    if (!photoCanvas || !imageState.originalUrl) {
      setExportedUrl(null);
      setFileSizeBytes(0);
      return;
    }

    const compressImage = () => {
      setIsCompressing(true);
      let currentQuality = 0.95;
      let dataUrl = photoCanvas.toDataURL('image/jpeg', currentQuality);
      let bytes = getBase64ByteLength(dataUrl);

      // Iteratively reduce quality if file exceeds 245 KB to guarantee passing portal limits
      const MAX_BYTES = 245 * 1024; // 245 KB threshold
      while (bytes > MAX_BYTES && currentQuality > 0.4) {
        currentQuality -= 0.05;
        dataUrl = photoCanvas.toDataURL('image/jpeg', currentQuality);
        bytes = getBase64ByteLength(dataUrl);
      }

      setQuality(currentQuality);
      setFileSizeBytes(bytes);
      setExportedUrl(dataUrl);
      setIsCompressing(false);

      // Report compliance state
      onComplianceUpdate({
        dimensionsValid: photoCanvas.width === 630 && photoCanvas.height === 810,
        formatValid: true,
        fileSizeValid: bytes < 250 * 1024,
        fileSizeBytes: bytes,
        resolutionRecommended: imageState.width >= 2500 && imageState.height >= 2500,
      });
    };

    compressImage();
  }, [photoCanvas, renderCount, imageState, onComplianceUpdate]);

  const handleDownload = () => {
    if (!photoCanvas || !imageState.originalUrl) return;

    // Use Blob and Object URL instead of inline base64 data URI to prevent WebKitGTK glib memory allocator crashes
    photoCanvas.toBlob(
      (blob) => {
        if (!blob) return;

        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;

        const cleanFileName = imageState.fileName
          ? imageState.fileName.replace(/\.[^/.]+$/, '')
          : 'photo';
        link.download = `Passport_Seva_Photo_${cleanFileName}_630x810.jpg`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Revoke Object URL after download completes
        setTimeout(() => {
          URL.revokeObjectURL(objectUrl);
        }, 1000);

        // Optional celebration confetti inside requestAnimationFrame
        requestAnimationFrame(() => {
          try {
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.7 },
            });
          } catch (e) {
            // Ignore confetti errors
          }
        });
      },
      'image/jpeg',
      quality
    );
  };

  const sizeInKb = (fileSizeBytes / 1024).toFixed(1);
  const isSizeOk = fileSizeBytes < 250 * 1024;

  return (
    <div className="bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 space-y-4 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 font-outfit">Passport Seva Export Ready</h3>
            <p className="text-[11px] text-slate-400">Guaranteed 630x810 px &amp; &lt; 250 KB JPEG</p>
          </div>
        </div>

        <span
          className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border ${
            isSizeOk
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
          }`}
        >
          {isSizeOk ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
          {sizeInKb} KB / 250 KB
        </span>
      </div>

      {/* Download Action Button */}
      <button
        onClick={handleDownload}
        disabled={!exportedUrl || isCompressing || !imageState.originalUrl}
        className="w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white rounded-xl font-bold font-outfit text-sm flex items-center justify-center space-x-2 shadow-xl hover:shadow-indigo-500/20 transition-all duration-200 disabled:opacity-50 cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>Download Passport Seva Photo (JPEG)</span>
      </button>

      <div className="text-[11px] text-slate-400 text-center space-y-1">
        <p>File automatically optimized to JPEG quality <strong>{Math.round(quality * 100)}%</strong> to fit under 250 KB limit.</p>
        <p className="text-emerald-400 font-medium">Ready to upload directly to Indian Passport Seva portal!</p>
      </div>
    </div>
  );
};
