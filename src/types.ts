export interface ImageState {
  originalUrl: string | null;
  width: number;
  height: number;
  fileName: string;
  zoom: number;
  panX: number;
  panY: number;
  rotation: number; // degrees
  maintainAspectRatio: boolean;
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  backgroundWhitening: number; // 0 to 100
  bgColorSample: string | null;
  jpegQuality: number; // 0.1 to 1.0
}

export interface ComplianceStatus {
  dimensionsValid: boolean;
  formatValid: boolean;
  fileSizeValid: boolean;
  fileSizeBytes: number;
  resolutionRecommended: boolean;
}
