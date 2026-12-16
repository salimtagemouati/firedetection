# 🔥 Fire Detection: YOLOv8 Capstone

[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![YOLOv8](https://img.shields.io/badge/YOLOv8-Ultralytics-00FFFF)](https://github.com/ultralytics/ultralytics)
[![Roboflow](https://img.shields.io/badge/Inference-Roboflow-6706CE)](https://roboflow.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A web interface for my computer science capstone at Al Akhawayn University: upload a photo, and a YOLOv8 fire detector returns the fire regions it finds, drawn as bounding boxes with confidence scores.

## The capstone in brief

The project took a YOLOv8 detector from dataset preparation through four training iterations to this interface.

- **Dataset work:** four successive dataset versions, comparing the effect of resizing, contrast and exposure augmentation.
- **Final dataset (version 4):** 12,553 labeled images split into training, validation and test sets.
- **Results on version 4, from the capstone report:**

| Precision | Recall | mAP@50 |
|-----------|--------|--------|
| 77.0% | 57.6% | 59.3% |

Recall is the weak point: the model misses some fire regions, which is the main thing to improve next (see [What's next](#whats-next)).

## What this repository contains

This repo is the **front end** only.

- **Upload and preview:** choose an image under 5 MB and see it before you run detection.
- **Inference:** the image is sent as base64 to a YOLOv8 model hosted on [Roboflow](https://roboflow.com/) (`fire-detection-g9ebb`, version 8).
- **Results:** bounding boxes are scaled onto the preview, with the class and confidence of each detection listed below it.

Training notebooks, model weights and the inference API are not in this repository.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Recharts · Roboflow hosted inference

## Run it locally

```bash
git clone https://github.com/salimtagemouati/firedetection.git
cd firedetection
npm install
cp .env.example .env   # then add your Roboflow API key
npm run dev
```

Open the address Vite prints (usually http://localhost:8080).

> **Note:** `VITE_*` variables are bundled into the browser build. For a public deployment, send images through a small backend that holds the key instead of calling Roboflow from the browser.

## Project structure

```
src/
├── pages/Index.tsx                 # Upload flow and the call to Roboflow
├── components/ImagePreview.tsx     # Draws bounding boxes over the image
├── components/DetectionResults.tsx # Class and confidence per detection
├── components/TrainingDatasetInfo.tsx
├── components/PerformanceChart.tsx
└── components/ui/                  # shadcn/ui primitives
```

## What's next

- Raise recall, for example with more small and distant fire examples and smoke as a separate class
- Serve the model behind a FastAPI endpoint so the API key stays on the server
- Add the training notebook and evaluation results to the repository

## Author

Built by [Salim Tagemouati](https://salimtagemouati.dev) · [LinkedIn](https://www.linkedin.com/in/salim-tagemouati/) · [GitHub](https://github.com/salimtagemouati)

## License

[MIT](LICENSE)
