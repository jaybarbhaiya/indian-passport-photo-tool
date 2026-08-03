import React, { useRef, useEffect, useState } from 'react';
import { Printer, Download, Grid } from 'lucide-react';

interface PrintSheetGeneratorProps {
  photoCanvas: HTMLCanvasElement | null;
  renderCount: number;
}

export const PrintSheetGenerator: React.FC<PrintSheetGeneratorProps> = ({ photoCanvas, renderCount }) => {
  const sheetCanvasRef = useRef<HTMLCanvasElement>(null);
  const [sheetUrl, setSheetUrl] = useState<string | null>(null);

  // Standard 4x6 inch (1200 x 1800 px at 300 DPI) sheet size
  const SHEET_WIDTH = 1200;
  const SHEET_HEIGHT = 1800;

  useEffect(() => {
    if (!photoCanvas || !sheetCanvasRef.current) return;

    const canvas = sheetCanvasRef.current;
    canvas.width = SHEET_WIDTH;
    canvas.height = SHEET_HEIGHT;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill white paper background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, SHEET_WIDTH, SHEET_HEIGHT);

    // Title / Border guidelines header
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Indian Passport Photo Print Sheet (4x6 Inch / 300 DPI)', SHEET_WIDTH / 2, 60);

    // Grid layout: 2 columns x 3 rows = 6 passport photos
    const photoWidthOnSheet = 500;
    const photoHeightOnSheet = 500 * (810 / 630); // ~642px

    const startX = 75;
    const gapX = 50;
    const startY = 100;
    const gapY = 40;

    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 2; col++) {
        const x = startX + col * (photoWidthOnSheet + gapX);
        const y = startY + row * (photoHeightOnSheet + gapY);

        // Draw light grey cutting line border
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(x - 4, y - 4, photoWidthOnSheet + 8, photoHeightOnSheet + 8);
        ctx.setLineDash([]);

        // Draw photo
        ctx.drawImage(photoCanvas, x, y, photoWidthOnSheet, photoHeightOnSheet);
      }
    }

    setSheetUrl(canvas.toDataURL('image/jpeg', 0.95));
  }, [photoCanvas, renderCount]);

  const handlePrint = () => {
    if (!sheetUrl) return;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Print Passport Photos (4x6 Inches)</title>
            <style>
              @page { size: 4in 6in; margin: 0; }
              body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: white; }
              img { width: 100%; height: auto; max-width: 4in; }
            </style>
          </head>
          <body>
            <img src="${sheetUrl}" onload="window.print();window.close();" />
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg">
            <Grid className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 font-outfit">4x6" Multi-Photo Print Sheet</h3>
            <p className="text-[11px] text-slate-400">6 Passport photos ready for home / studio print</p>
          </div>
        </div>
        <button
          onClick={handlePrint}
          disabled={!sheetUrl}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md transition-all disabled:opacity-50 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" /> Print 4x6" Sheet
        </button>
      </div>

      <div className="hidden">
        <canvas ref={sheetCanvasRef} />
      </div>

      {sheetUrl && (
        <div className="flex flex-col items-center justify-center p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
          <img
            src={sheetUrl}
            alt="4x6 Print Sheet Preview"
            className="w-48 h-auto rounded border border-slate-700 shadow-md"
          />
          <a
            href={sheetUrl}
            download="Passport_Photos_4x6_Sheet.jpg"
            className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" /> Download 4x6 Sheet JPEG
          </a>
        </div>
      )}
    </div>
  );
};
