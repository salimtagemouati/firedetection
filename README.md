# Fire Detection: YOLOv8 Capstone

A web interface for my computer science capstone at Al Akhawayn University: upload a photo, and a YOLOv8 fire detector returns the fire regions it finds, drawn as bounding boxes with confidence scores.

![Upload interface and reported capstone results](docs/preview.png)

## Quick start

```bash
git clone https://github.com/salimtagemouati/firedetection.git
cd firedetection
npm ci
# Optional for hosted inference only
cp .env.example .env   # set your own Roboflow API key locally
npm run dev
```

Open the address Vite prints (usually http://localhost:8080).

> **Note:** `VITE_*` variables are bundled into the browser build. For a public deployment, send images through a small backend that holds the key instead of calling Roboflow from the browser.

## Results

The project took a YOLOv8 detector from dataset preparation through four training iterations to this interface.

- **Dataset work:** four successive dataset versions, comparing the effect of resizing, contrast and exposure augmentation.
- **Final dataset (version 4):** 12,553 labeled images split into training, validation and test sets.
- **Results on version 4, from the capstone report:**

| Precision | Recall | mAP@50 |
|-----------|--------|--------|
| 77.0% | 57.6% | 59.3% |

Recall is the weak point: the model misses some fire regions, which is the main thing to improve next (see [What's next](#whats-next)).

## What it does

This repo is the **front end** only.

- **Upload and preview:** choose an image under 5 MB and see it before you run detection.
- **Inference:** the image is sent as base64 to a YOLOv8 model hosted on [Roboflow](https://roboflow.com/) (`fire-detection-g9ebb`, version 8).
- **Results:** bounding boxes are scaled onto the preview, with the class and confidence of each detection listed below it.

Training notebooks, model weights and the inference API are not in this repository.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Roboflow hosted inference

## Project structure

```
src/
├── pages/Index.tsx                 # Upload flow and the call to Roboflow
├── components/ImagePreview.tsx     # Draws bounding boxes over the image
├── components/DetectionResults.tsx # Class and confidence per detection
├── components/TrainingDatasetInfo.tsx
├── lib/predictions.ts
└── components/ui/                  # shadcn/ui primitives
```

## Tests

Run `npm run lint` and `npm run build`. Run `npm test` with Node.js 22.13 or later to check prediction parsing and overlay coordinates without an API key. For a manual check, preview an image before submitting it to Roboflow.

## What's next

- Raise recall, for example with more small and distant fire examples and smoke as a separate class
- Serve the model behind a FastAPI endpoint so the API key stays on the server
- Add the training notebook and evaluation results to the repository

## Author

Built by [Salim Tagemouati](https://salimtagemouati.dev) · [LinkedIn](https://www.linkedin.com/in/salim-tagemouati/) · [GitHub](https://github.com/salimtagemouati)

## License

[MIT](LICENSE)
