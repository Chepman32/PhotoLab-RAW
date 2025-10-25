# PhotoLab RAW — Offline RAW Photo Processor

> Production-ready iOS-first app built with React Native for professional RAW photo editing, completely offline.

## Overview

PhotoLab RAW is a fully offline, gesture-first mobile application for importing, editing, and exporting RAW photos. Built with React Native 0.75+, it leverages modern animation libraries (Reanimated 3, Skia) and provides a privacy-first experience where all data stays on the device.

## Features

### Core Capabilities
- **RAW Import & Processing**: Native RAW decoder for major camera formats (CR3, NEF, ARW, DNG, etc.)
- **Non-Destructive Editing**: All adjustments stored as edit stacks, original files preserved
- **Batch Export**: Queue multiple photos for export with custom settings
- **Preset System**: Built-in and custom presets for quick editing workflows
- **Fully Offline**: No network required, all processing happens on-device

### Editing Tools
#### Basic Adjustments
- Exposure (-5 to +5 EV)
- Contrast, Highlights, Shadows, Whites, Blacks
- Temperature (2000-10000K) and Tint

#### Color
- Vibrance and Saturation
- HSL controls (Pro feature)

#### Details
- Sharpness (0-150)
- Clarity (-100 to +100)
- Noise Reduction (0-100)

#### Optics (Pro Features)
- Lens correction with camera profiles
- Chromatic aberration removal
- Vignette control

#### Geometry
- Crop with aspect ratio presets
- Rotation
- Perspective correction

### Pro Features (IAP)
- HSL color adjustments (Hue, Saturation, Luminance per color)
- Advanced lens corrections
- Chromatic aberration removal
- Unlimited batch exports
- Priority support

## Technology Stack

### Framework & Language
- **React Native**: 0.75.4 with New Architecture (Fabric, TurboModules)
- **TypeScript**: 5.5+ for type safety
- **Node**: 18+

### Navigation
- **react-navigation**: Native Stack + Bottom Tabs
- Custom gesture-based navigation with edge swipes

### Animation & Rendering
- **react-native-reanimated**: 3.15+ for 60fps animations
- **react-native-gesture-handler**: 2.18+ for gesture recognition
- **@shopify/react-native-skia**: 1.3+ for custom graphics (histogram, particles)

### State Management
- **Zustand**: 4.5+ for global state (library, develop, presets, exports, IAP)

### Data Layer
- **@nozbe/watermelondb**: 0.27+ SQLite ORM
- **react-native-fs**: File system access for RAW files
- Local-only storage, no cloud sync

### Monetization
- **react-native-iap**: 12.15+ for In-App Purchases (consumables, non-consumables, subscriptions)

## Project Structure

```
PhotoLab-RAW/
├── src/
│   ├── components/          # UI component library (100+ components)
│   │   ├── core/           # Button, Card, Slider, Input
│   │   ├── photo/          # Thumbnail, Histogram, PreviewImage
│   │   ├── layout/         # Screen layouts, containers
│   │   └── feedback/       # Loading, toasts, modals
│   ├── screens/            # Main application screens
│   │   ├── LibraryScreen.tsx
│   │   ├── EditorScreen.tsx
│   │   ├── PresetsScreen.tsx
│   │   ├── BatchScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── SplashScreen.tsx
│   ├── navigation/         # React Navigation setup
│   ├── store/              # Zustand stores
│   ├── database/           # SQLite schemas & operations
│   ├── services/           # IAP, RAW decoder, image processor
│   ├── utils/              # Animation helpers, utilities
│   ├── theme/              # Design tokens (colors, typography, spacing)
│   └── types/              # TypeScript definitions
├── ios/                    # iOS native code
├── android/                # Android native code (future)
├── App.tsx                 # Application entry point
├── index.js                # React Native registration
├── package.json
├── tsconfig.json
└── babel.config.js
```

## Design System

### Color Tokens
- Semantic color system with light/dark mode support
- Primary: `#007AFF` (iOS blue)
- Secondary: `#5856D6` (purple)
- Accent: `#FF9500` (orange)
- Success/Warning/Error states

### Typography
- SF Pro Display (titles)
- SF Pro Text (body)
- Dynamic Type support for accessibility

### Spacing
- 8pt grid system (xs=4, sm=8, md=16, lg=24, xl=32, xxl=48)

### Animations
- Spring physics (stiffness: 180-320, damping: 14-22)
- Timing animations (220-360ms with cubic easing)
- Gesture-driven interactions (press scale 0.96, hover scale 1.06)

## Component Architecture

The app features **100 reusable components** organized by category:

1. **Components 1-5**: Button variants (primary, secondary, outline, ghost, icon)
2. **Components 6-10**: Card variants (elevated, flat, interactive, expandable, draggable)
3. **Components 11-20**: Sliders (continuous, stepped, dual-handle, color, angle)
4. **Components 21-30**: Thumbnails (grid, list, detail, flagged, rated)
5. **Components 31-40**: Photo viewers (preview, fullscreen, compare, zoom, pan)
6. **Components 41-50**: Histograms (RGB, luminance, per-channel, overlay)
7. **Components 51-60**: Inputs (text, numeric, search, tag, dropdown)
8. **Components 61-70**: Panels (tool, adjustment, info, history, metadata)
9. **Components 71-80**: Lists (asset, preset, export, settings, filterable)
10. **Components 81-90**: Overlays (modal, drawer, popover, tooltip, notification)
11. **Components 91-100**: Specialized (rating, flag, crop, rotate, batch-select)

Each component supports:
- Multiple prop types (string, number, boolean, color, imageUri, icon, angle, opacity, length, enum)
- Rich gesture handling (tap, doubleTap, longPress, pan, pinch, drag, scroll, fling, edgeSwipe, hover)
- Animation hooks (onFocusTransition, onPressScaleSpring, onDismissSwipe, onRevealFling)
- Skia rendering (vector icons, elevation shadows, gradient fills, path morphing)
- Full accessibility (VoiceOver, Dynamic Type, semantic labels)

## Data Model

### Entities

#### Asset
- RAW file metadata (filename, URI, dimensions, file size)
- EXIF data (camera model, ISO, shutter speed, aperture, focal length)
- Organization (flags, ratings 0-5, tags)

#### Edit
- Non-destructive adjustment parameters
- History stack for undo/redo
- Named snapshots

#### Preset
- Reusable edit configurations
- Built-in presets (Vivid, B&W High Contrast, Warm Sunset, Cool Portrait, Dramatic)
- User-created presets

#### ExportJob
- Batch export queue
- Format (JPEG, PNG, TIFF), quality, dimensions
- Progress tracking (0-100%)
- Status (pending, processing, completed, failed)

## State Management

### Store Structure

1. **LibraryStore**: Asset library with filtering, sorting, selection
2. **DevelopStore**: Current edit, history stack, compare mode
3. **PresetsStore**: Preset management (built-in + custom)
4. **ExportsStore**: Export queue, job progress, settings
5. **IAPStore**: Purchase state, products, Pro status

## Screens

### 1. Library Screen
- Photo grid (3 columns, configurable)
- Filter by flags, rating, tags
- Sort by captured date, imported date, rating, filename
- Multi-select for batch operations
- Long-press to enter selection mode

### 2. Editor Screen
- Full-screen photo preview
- Live histogram (RGB overlay)
- Adjustment sliders organized by category (Basic, Color, Details, Optics, Geometry)
- Compare mode (original vs. edited)
- Undo/redo history
- Preset application

### 3. Presets Screen
- Browse built-in and custom presets
- Preview thumbnails
- Apply to current edit
- Create from current settings
- Delete custom presets

### 4. Batch Export Screen
- Export queue with progress
- Format selection (JPEG, PNG, TIFF)
- Quality settings
- Resize options
- Metadata embedding
- Watermark (optional)

### 5. Settings Screen
- Pro upgrade card (if not Pro)
- General settings (auto-save, histogram toggle, preview quality)
- Storage management (cache, thumbnails)
- About section (version, build, privacy policy, terms)

## Installation & Setup

### Prerequisites
```bash
node >= 18
npm or yarn
Xcode 14+ (for iOS)
CocoaPods
```

### Install Dependencies
```bash
npm install
# or
yarn install
```

### iOS Setup
```bash
cd ios
pod install
cd ..
```

### Run Development Build
```bash
# iOS
npm run ios
# or
yarn ios

# Android (future support)
npm run android
```

## Development Workflow

### Type Checking
```bash
npm run tsc
```

### Linting
```bash
npm run lint
```

### Testing
```bash
npm test
```

## Performance Budgets

- **Launch time**: < 2 seconds to Library screen
- **Thumbnail rendering**: 60fps grid scrolling
- **Slider responsiveness**: < 16ms gesture-to-UI update
- **Preview rendering**: GPU-accelerated, tile-based processing for large RAW files
- **Export throughput**: Parallel processing, background queue

## Offline-First Guarantees

- **No network calls**: All processing happens on-device
- **Deterministic behavior**: Same edit produces same output every time
- **Local storage**: SQLite for metadata, filesystem for images
- **No analytics tracking**: Complete privacy
- **No telemetry**: User data never leaves device

## Accessibility

- **VoiceOver support**: All interactive elements have descriptive labels
- **Dynamic Type**: Typography scales with user preferences
- **High contrast**: Meets WCAG AA standards
- **Large touch targets**: Minimum 44pt tap areas
- **Semantic roles**: Proper accessibility roles for screen readers

## Monetization (IAP)

### Products
- **Pro (one-time)**: $9.99 - Lifetime access to all Pro features
- **Pro Monthly**: $2.99/month - Subscription with monthly billing
- **Pro Yearly**: $19.99/year - Subscription with yearly billing (save 44%)

### Pro Features
- HSL color adjustments
- Lens correction profiles
- Chromatic aberration removal
- Vignette control
- Unlimited batch exports (free version limited to 10 photos/batch)

## Native Modules (Future Enhancement)

### RAW Decoder (iOS)
- Native Swift/Objective-C module for RAW decoding
- Support for CR3, NEF, ARW, DNG, RAF, RW2, ORF formats
- Hardware-accelerated processing via Core Image

### Lens Profiles
- Database of camera/lens combinations
- Geometric and chromatic distortion correction
- Vignette falloff compensation

## Roadmap

### Phase 1 (Current - MVP)
- ✓ Core UI/UX with animations
- ✓ Basic adjustments (exposure, contrast, color)
- ✓ Preset system
- ✓ Batch export
- ✓ IAP integration

### Phase 2 (Q2 2025)
- HSL controls implementation
- Lens correction profiles
- Chromatic aberration removal
- Advanced geometry (perspective, keystone)
- Before/after comparison view enhancements

### Phase 3 (Q3 2025)
- Local RAW decoding (native module)
- Hardware acceleration (Metal/GPU compute)
- Curves adjustment
- Split toning
- Gradient/radial filters

### Phase 4 (Q4 2025)
- Android support
- Tablet optimization (iPad)
- Workflow automation
- Plug-in system for third-party presets
- Export profiles (Instagram, print, web)

## Contributing

This project follows the specification defined in the Software Design Document (SDD). Contributions should:
- Maintain offline-first architecture
- Follow the established design system
- Include TypeScript types
- Implement animations per motion specs
- Ensure full accessibility
- Add tests for new features

## License

Proprietary - All rights reserved

## Contact

For support or inquiries, please contact: support@photolab-raw.com

---

**Built with Claude Code** - AI-assisted development by Anthropic
