import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck, FileCheck, HardDrive } from 'lucide-react';
import { ComplianceStatus, ImageState } from '../types';

interface ComplianceCheckerProps {
  status: ComplianceStatus;
  imageState: ImageState;
}

export const ComplianceChecker: React.FC<ComplianceCheckerProps> = ({ status, imageState }) => {
  const sizeInKb = (status.fileSizeBytes / 1024).toFixed(1);
  const allPassed = status.dimensionsValid && status.formatValid && status.fileSizeValid;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <div className={`p-1.5 rounded-lg ${allPassed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 font-outfit">Passport Seva Compliance Audit</h3>
            <p className="text-[11px] text-slate-400">Live validation against portal rules</p>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold font-outfit flex items-center gap-1 border ${
            allPassed
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
          }`}
        >
          {allPassed ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> PASSED AUDIT
            </>
          ) : (
            <>
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> ACTION NEEDED
            </>
          )}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {/* Exact Dimensions Check */}
        <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <FileCheck className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-slate-200">Pixel Dimensions</p>
              <p className="text-[11px] text-slate-400">Must be exactly 630 x 810 px</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs text-indigo-300 font-bold bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-500/20">
              630 x 810 px
            </span>
            {status.dimensionsValid ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-400" />
            )}
          </div>
        </div>

        {/* File Size Check */}
        <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <HardDrive className="w-4 h-4 text-sky-400 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-slate-200">File Size (&lt; 250 KB)</p>
              <p className="text-[11px] text-slate-400">Mandatory max size limit</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span
              className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${
                status.fileSizeValid
                  ? 'text-emerald-300 bg-emerald-950/60 border-emerald-500/30'
                  : 'text-rose-300 bg-rose-950/60 border-rose-500/30'
              }`}
            >
              {sizeInKb} KB
            </span>
            {status.fileSizeValid ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-400" />
            )}
          </div>
        </div>

        {/* Format Check */}
        <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-slate-200">Image Format</p>
              <p className="text-[11px] text-slate-400">Must be JPEG (.jpg / .jpeg)</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs text-emerald-300 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
              JPEG
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
        </div>

        {/* Source Resolution Check Recommendation */}
        <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-200">Source Photo Quality</p>
            <p className="text-[11px] text-slate-400">
              Uploaded: {imageState.width} x {imageState.height} px
            </p>
          </div>
          <span
            className={`text-[11px] font-medium px-2 py-0.5 rounded ${
              status.resolutionRecommended
                ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
            }`}
          >
            {status.resolutionRecommended ? 'High Resolution (>2500px)' : 'Standard Resolution'}
          </span>
        </div>
      </div>
    </div>
  );
};
