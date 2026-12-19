---
title: VerdantScan Plant Disease API
emoji: 🌿
colorFrom: green
colorTo: gray
sdk: docker
app_port: 7860
---

# VerdantScan — Plant Disease Detection

Full-stack plant leaf disease classifier combining:
- **Backend (`main.py`, `database.py`)**: FastAPI + TensorFlow MobileNetV2 + PyTorch/Transformers CLIP leaf validator + SQLite scan history.
- **Frontend (`extra/verdantscan-frontend/`)**: React 18 + Vite 6 + Tailwind CSS.

## Backend deployment (Docker / Hugging Face Spaces / Railway / Render)
- Uses the root `Dockerfile` (listens on `${PORT:-7860}`, fetches `openai/clip-vit-base-patch32` during image build via `download.py`, runs offline at runtime).
- Requires **2+ GB RAM** (Hugging Face Spaces CPU basic provides 16 GB RAM free).
- Set environment variable `ALLOWED_ORIGINS` to your deployed frontend URL (comma-separated if multiple).

## Frontend deployment (Vercel)
- Root Directory: `extra/verdantscan-frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_API_URL=<your backend URL>`
