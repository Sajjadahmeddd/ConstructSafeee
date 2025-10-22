# Quick Integration Guide for Your ML Models

## 🎯 How to Replace Mock Data with Your Real Detection Systems

This guide will help you integrate your actual hard hat detection, fall detection, and fire detection models into the website.

## 📁 Where Your Detection Code Goes

### 1. Hard Hat Detection
**File:** `src/pages/HardHatDetection.tsx`

**Functions to modify:**
```typescript
// Line ~40: Replace this function with your model
const handleStartDetection = () => {
  // TODO: Add your hard hat detection model here
  // Example:
  // - Load your trained model
  // - Start webcam/video processing
  // - Run inference on each frame
  // - Update detectionResults state with real results
}

// Line ~50: Process uploaded files
const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  if (file) {
    // TODO: Add your model inference here
    // - Read the uploaded file
    // - Run your hard hat detection model
    // - Extract results (compliance/violation, confidence, location)
    // - Update the UI with real detection results
  }
}
```

**Expected Output Format:**
```typescript
{
  id: number,
  timestamp: string,
  status: "compliant" | "violation",
  confidence: number,  // 0-100
  location: string
}
```

---

### 2. Fall Detection
**File:** `src/pages/FallDetection.tsx`

**Functions to modify:**
```typescript
// Line ~47: Replace with your fall detection model
const handleStartMonitoring = () => {
  // TODO: Add your fall detection model here
  // - Initialize your model
  // - Connect to camera feed
  // - Monitor for fall events
  // - Classify severity
  // - Update fallIncidents state
}

// Line ~68: Process uploaded videos
const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  if (file) {
    // TODO: Run fall detection on uploaded video
    // - Process video frames
    // - Detect fall incidents
    // - Extract timestamp, location, severity
    // - Update UI with results
  }
}
```

**Expected Output Format:**
```typescript
{
  id: number,
  timestamp: string,
  severity: "low" | "medium" | "high",
  location: string,
  workerName: string,
  responseTime: string,
  status: "pending" | "responded" | "resolved"
}
```

---

### 3. Fire Detection
**File:** `src/pages/FireDetection.tsx`

**Functions to modify:**
```typescript
// Line ~48: Replace with your fire detection model
const handleStartMonitoring = () => {
  // TODO: Add your fire detection model here
  // - Load your trained model
  // - Start video feed monitoring
  // - Detect fire/smoke
  // - Measure temperature and smoke levels
  // - Update fireAlerts state
}

// Line ~71: Process uploaded images/videos
const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  if (file) {
    // TODO: Run fire detection on uploaded file
    // - Analyze image/video for fire/smoke
    // - Calculate severity level
    // - Extract temperature and smoke percentage
    // - Update UI with alerts
  }
}
```

**Expected Output Format:**
```typescript
{
  id: number,
  timestamp: string,
  severity: "smoke" | "small-fire" | "large-fire",
  location: string,
  temperature: number,  // in Celsius
  smokeLevel: number,   // 0-100 percentage
  status: "detected" | "confirmed" | "extinguished"
}
```

---

## 🔌 Integration Methods

### Method 1: Python Backend (Recommended)

If your models are in Python (TensorFlow, PyTorch, OpenCV):

1. **Create a Python Flask/FastAPI backend:**
```python
# backend/app.py
from flask import Flask, request, jsonify
import cv2
import numpy as np

app = Flask(__name__)

@app.route('/api/detect-hardhat', methods=['POST'])
def detect_hardhat():
    file = request.files['video']
    # Run your model
    results = your_hardhat_model(file)
    return jsonify(results)

@app.route('/api/detect-fall', methods=['POST'])
def detect_fall():
    file = request.files['video']
    # Run your model
    results = your_fall_detection_model(file)
    return jsonify(results)

@app.route('/api/detect-fire', methods=['POST'])
def detect_fire():
    file = request.files['image']
    # Run your model
    results = your_fire_detection_model(file)
    return jsonify(results)
```

2. **Call from React:**
```typescript
// In your React component
const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  if (!file) return;

  const formData = new FormData();
  formData.append('video', file);

  try {
    const response = await fetch('http://localhost:5000/api/detect-hardhat', {
      method: 'POST',
      body: formData,
    });
    const results = await response.json();
    setDetectionResults(results);
  } catch (error) {
    console.error('Detection error:', error);
  }
};
```

---

### Method 2: TensorFlow.js (Browser-based)

If you want to run models directly in the browser:

1. **Convert your model to TensorFlow.js format**
2. **Load and use in React:**

```typescript
import * as tf from '@tensorflow/tfjs';

const [model, setModel] = useState<tf.LayersModel | null>(null);

// Load model on component mount
useEffect(() => {
  const loadModel = async () => {
    const loadedModel = await tf.loadLayersModel('/models/hardhat-model.json');
    setModel(loadedModel);
  };
  loadModel();
}, []);

// Use model for detection
const handleStartDetection = async () => {
  if (!model) return;
  
  // Get video frame
  const videoElement = videoRef.current;
  const tensor = tf.browser.fromPixels(videoElement);
  
  // Run inference
  const predictions = await model.predict(tensor);
  
  // Process predictions and update UI
  // ...
};
```

---

### Method 3: WebRTC for Live Camera

For real-time camera feeds:

```typescript
const [stream, setStream] = useState<MediaStream | null>(null);

const startCamera = async () => {
  try {
    const mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { width: 1280, height: 720 }
    });
    setStream(mediaStream);
    
    if (videoRef.current) {
      videoRef.current.srcObject = mediaStream;
    }
    
    // Start processing frames
    processVideoFrames();
  } catch (error) {
    console.error('Camera access error:', error);
  }
};

const processVideoFrames = () => {
  const processFrame = async () => {
    if (videoRef.current && isDetecting) {
      // Capture frame
      // Run detection
      // Update UI
      
      requestAnimationFrame(processFrame);
    }
  };
  requestAnimationFrame(processFrame);
};
```

---

## 📦 Required Packages

### For Backend Integration:
```bash
npm install axios
# or
bun add axios
```

### For TensorFlow.js:
```bash
npm install @tensorflow/tfjs @tensorflow/tfjs-node
# or
bun add @tensorflow/tfjs @tensorflow/tfjs-node
```

### For Video Processing:
```bash
npm install opencv.js
# or use opencv4nodejs for Node.js backend
```

---

## 🎥 Video Feed Integration

Update the video placeholder in each detection page:

```tsx
// Replace the placeholder div with actual video element
<video
  ref={videoRef}
  autoPlay
  playsInline
  className="w-full h-full object-cover rounded-lg"
/>
```

---

## 🔄 State Management

The pages already have state management set up. Just update the arrays:

```typescript
// Hard Hat Detection
setDetectionResults([...newResults]);

// Fall Detection
setFallIncidents([...newIncidents]);

// Fire Detection
setFireAlerts([...newAlerts]);
```

---

## ⚡ Performance Tips

1. **Debounce detections** - Don't run model on every frame
2. **Use web workers** - Keep UI responsive
3. **Optimize model size** - Use quantized models
4. **Cache results** - Don't reprocess same frames
5. **Use GPU acceleration** - Enable WebGL for TensorFlow.js

---

## 🧪 Testing

1. Start with static images/videos first
2. Test with sample data before live feed
3. Verify API endpoints work
4. Check console for errors
5. Test on different browsers

---

## 📞 Need Help?

If you need assistance integrating your specific models, feel free to ask! Just provide:
- What framework your models are built with (TensorFlow, PyTorch, YOLO, etc.)
- Input/output format of your models
- Whether they're running locally or in the cloud

Good luck with your integration! 🚀
