# Indian Passport Seva Photo Studio Tool 📸

A modern, responsive web application designed specifically for preparing portrait photos according to official **Indian Passport Seva** portal upload specifications.

---

## 🌟 Key Features & Passport Seva Compliance

### 1. Photo Capture Guidance & Pre-Checks
* **Passport Seva Checklist**: Built-in interactive guidelines covering capture distance (>= 1.5m), dark clothing, light background, even lighting, visible ears and forehead, and turban rules.
* **Source Quality Pre-Check**: Checks uploaded image resolution and highlights recommendations (> 2500 x 2500 px).

### 2. Interactive Canvas Editor & 80% Head Overlay
* **Visual Framing Guidelines**:
  * Outer 630 x 810 px aspect ratio box.
  * Inner dashed guide for **~80% Face Area** height coverage.
  * Eye-alignment level horizontal guide.
  * Top head free space limit guide (<= 15%).
  * Ear distance margin markers.
* **Transform Tools**: Smooth Zoom (20% to 400%), Pan (Drag & Drop), and 90° rotation buttons.
* **MS Paint Mode Toggle (Aspect Ratio Unlock)**: Switch between keeping aspect-ratio locked or forcing direct non-proportional stretch to 630 x 810 px (as described in Passport Seva MS Paint guidelines).

### 3. Background Fine-Tuning & Whitener
* **Background Whitener Slider**: Automatically converts light grey / off-white studio backdrops to pure white (#FFFFFF).
* **Brightness & Contrast Sliders**: Adjust lighting across the face.

### 4. Smart JPEG Auto-Compressor (< 250 KB)
* **Automated Quality Compression Engine**: Iteratively optimizes JPEG compression quality to guarantee output file size is strictly below **250 KB**.
* **Instant Download**: Single-click JPEG download ready for direct portal upload.

### 5. Live Compliance Audit Dashboard & 12-Attempt Guard
* Real-time validation checks for:
  - [x] Exact Dimensions: **630 x 810 pixels**
  - [x] Maximum File Size: **< 250 KB**
  - [x] Format: **JPEG**
* **12 Attempt Safety Guard**: Visual banner reminding users of the 12-attempt limit on the official portal to ensure approval on the 1st attempt.

### 6. 4x6" Multi-Photo Print Sheet Generator
* Generates a printable 4x6 inch (1200 x 1800 px at 300 DPI) sheet with 6 passport photos and crop lines for printing at home or photo lab.

---

## ⚙️ Prerequisites

* **Node.js**: v18.0 or higher
* **NPM**: v9.0 or higher

---

## 🚀 Setup & Execution Instructions

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/indian-passport-photo-tool.git
cd indian-passport-photo-tool
npm install
```

### 2. Run Local Development Server
Runs the local Vite web server with hot module reloading:
```bash
npm run dev
```
Open your web browser at: `http://localhost:1420`

### 3. Run Desktop Application (Tauri)
To run the application natively as a desktop app using Tauri:
```bash
npm run tauri dev
```

### 4. Build Static Web Production Bundle
Builds optimized static HTML, CSS, and JavaScript assets inside the `dist/` directory ready for deployment on GitHub Pages, Vercel, or Netlify:
```bash
npm run build
```

---

## 📁 Project Architecture

```
indian-passport-photo-tool/
├── index.html                      # Entry HTML document
├── package.json                    # NPM dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite build server config
├── src-tauri/                      # Tauri Rust Backend & Config
│   ├── tauri.conf.json             # Tauri V2 configuration
│   ├── Cargo.toml                  # Rust dependencies
│   └── src/                        # Rust backend source
├── src/                            # React / TypeScript Frontend
│   ├── App.tsx                     # Main layout dashboard
│   ├── index.css                   # Vanilla CSS utility design tokens
│   ├── types.ts                    # Application interfaces
│   └── components/
│       ├── CaptureGuidelines.tsx   # Passport Seva checklist & attempt guard
│       ├── PhotoUploader.tsx       # Drag-and-drop & demo portrait loader
│       ├── PhotoEditorCanvas.tsx   # 630x810 Canvas with 80% face SVG guide
│       ├── BackgroundAdjuster.tsx  # Background whitening & color controls
│       ├── ComplianceChecker.tsx   # Real-time compliance auditor
│       ├── ExportPanel.tsx         # Auto-compressor (< 250 KB) & download
│       └── PrintSheetGenerator.tsx # 4x6" multi-photo print sheet generator
```

---

## 🔒 Privacy Guarantee

All image processing (cropping, resizing, background whitening, compression) is performed **100% locally in your web browser**. No photos are ever uploaded to external servers.
