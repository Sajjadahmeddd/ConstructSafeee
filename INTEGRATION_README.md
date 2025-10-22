# Construction Safety Monitoring System

## 🏗️ Overview
This is a comprehensive construction site safety monitoring system that integrates multiple AI-powered detection modules:

1. **Indoor Tracking System** (Main Page)
   - Real-time worker location tracking
   - 3D building visualization
   - Floor-by-floor monitoring
   - Active tags panel

2. **Hard Hat Detection**
   - PPE compliance monitoring
   - Real-time violation detection
   - Compliance rate tracking
   - Video/image upload support

3. **Fall Detection**
   - Real-time fall incident detection
   - Severity level classification
   - Emergency response tracking
   - Worker safety monitoring

4. **Fire Detection**
   - Fire and smoke detection
   - Temperature and smoke level monitoring
   - Multi-severity alert system
   - Emergency evacuation alerts

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or bun package manager

### Installation

1. Navigate to the project directory:
```bash
cd trackspace-mapper
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
# or
bun run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 📱 Navigation

The system features a unified navigation header with buttons to access each module:

- **Indoor Tracking** - Main dashboard (Home page)
- **Hard Hat Detection** - Click the "Hard Hat Detection" button
- **Fall Detection** - Click the "Fall Detection" button
- **Fire Detection** - Click the "Fire Detection" button

Each detection module operates independently on its own page.

## 🎯 Features

### Indoor Tracking (Main Page)
- Interactive 3D building visualization
- 2D floor plan view
- Real-time worker tracking with tags
- Floor selection
- Tag history and tracking
- Keyboard shortcuts for navigation

### Hard Hat Detection
- Video/image upload for analysis
- Real-time detection feed
- Compliance statistics
- Violation alerts
- Confidence scores
- Location tracking

### Fall Detection
- Continuous monitoring
- Incident severity classification (Low/Medium/High)
- Response time tracking
- Status updates (Pending/Responded/Resolved)
- Emergency alerts
- Worker identification

### Fire Detection
- Fire and smoke detection
- Temperature monitoring
- Smoke level percentage
- Multi-level alerts (Smoke/Small Fire/Large Fire)
- Critical emergency notifications
- Location-based alerts

## 🛠️ Technology Stack

- **React** - Frontend framework
- **TypeScript** - Type-safe development
- **Vite** - Build tool and dev server
- **React Router** - Navigation and routing
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **Zustand** - State management
- **Three.js** - 3D visualization (Indoor Tracking)
- **Lucide React** - Icons

## 📂 Project Structure

```
src/
├── components/
│   ├── Header.tsx                 # Main navigation header
│   ├── ActiveTagsPanel.tsx        # Indoor tracking tag panel
│   ├── FloorMap.tsx               # 2D floor visualization
│   ├── 3d/                        # 3D visualization components
│   └── ui/                        # Reusable UI components
├── pages/
│   ├── Index.tsx                  # Indoor Tracking (Main Page)
│   ├── HardHatDetection.tsx       # Hard Hat Detection module
│   ├── FallDetection.tsx          # Fall Detection module
│   ├── FireDetection.tsx          # Fire Detection module
│   └── NotFound.tsx               # 404 page
├── stores/
│   └── buildingStore.ts           # Global state management
├── types/
│   └── index.ts                   # TypeScript type definitions
└── App.tsx                        # Main app with routing
```

## 🔧 Customization

### Adding Your Own Detection Logic

Each detection module currently uses simulated data. To integrate your actual ML models:

1. **Hard Hat Detection** (`src/pages/HardHatDetection.tsx`)
   - Replace `handleStartDetection()` with your model inference code
   - Update `handleFileChange()` to process uploaded files with your model

2. **Fall Detection** (`src/pages/FallDetection.tsx`)
   - Replace `handleStartMonitoring()` with your fall detection model
   - Connect to your real-time video feed

3. **Fire Detection** (`src/pages/FireDetection.tsx`)
   - Replace `handleStartMonitoring()` with your fire detection model
   - Integrate temperature and smoke sensors

### Styling
- Modify `tailwind.config.ts` for custom colors and themes
- Update component styles in individual `.tsx` files
- Global styles in `src/index.css`

## 🎨 UI Components

All pages use shadcn/ui components for consistency:
- `Card` - Content containers
- `Button` - Interactive elements
- `Badge` - Status indicators
- `Alert` - Warning and information messages

## 📊 Data Flow

```
User Input → Page Component → State Management → UI Update
                    ↓
              [Your ML Model]
                    ↓
              Detection Results → Display
```

## 🔐 Security Considerations

When deploying to production:
- Add authentication and authorization
- Secure API endpoints
- Implement rate limiting
- Encrypt sensitive data
- Use HTTPS
- Add input validation
- Implement proper error handling

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
bun run build
```

This creates an optimized build in the `dist/` folder.

### Deploy

You can deploy to:
- Vercel
- Netlify
- AWS Amplify
- GitHub Pages
- Your own server

## 📝 Notes

- All detection systems currently use **simulated/mock data**
- Replace mock functions with your actual ML model integrations
- Each module operates independently
- The Indoor Tracking system is the main landing page
- Navigation is seamless between all modules

## 🤝 Contributing

To add more detection modules:

1. Create a new page component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Add a navigation button in `src/components/Header.tsx`
4. Follow the existing UI patterns for consistency

## 📄 License

[Add your license here]

## 👨‍💻 Developer

Built with ❤️ for construction site safety

---

**Need Help?** Check the inline code comments or reach out for support!
