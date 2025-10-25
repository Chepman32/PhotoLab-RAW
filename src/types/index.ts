/**
 * PhotoLab RAW - Type Definitions
 * Core types for the offline RAW photo processor
 */

// ============================================================================
// Data Models
// ============================================================================

export interface Asset {
  id: string;
  filename: string;
  fileUri: string;
  thumbnailUri: string;
  width: number;
  height: number;
  fileSize: number;
  capturedAt: Date;
  importedAt: Date;
  cameraModel?: string;
  iso?: number;
  shutterSpeed?: string;
  aperture?: string;
  focalLength?: number;
  isFlagged: boolean;
  rating: number; // 0-5
  tags: string[];
}

export interface Edit {
  id: string;
  assetId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  // Basic adjustments
  exposure: number; // -5 to +5
  contrast: number; // -100 to +100
  highlights: number; // -100 to +100
  shadows: number; // -100 to +100
  whites: number; // -100 to +100
  blacks: number; // -100 to +100
  // Color adjustments
  temperature: number; // 2000 to 50000 Kelvin
  tint: number; // -150 to +150
  vibrance: number; // -100 to +100
  saturation: number; // -100 to +100
  // HSL (Pro feature)
  hue?: Record<string, number>; // hue shifts per color
  saturation_hsl?: Record<string, number>;
  luminance?: Record<string, number>;
  // Details
  sharpness: number; // 0 to 150
  clarity: number; // -100 to +100
  noise_reduction: number; // 0 to 100
  // Optics (Pro feature)
  lens_correction?: boolean;
  chromatic_aberration?: number; // 0 to 100
  vignette?: number; // -100 to +100
  // Geometry
  crop?: CropData;
  rotation: number; // degrees
  perspective?: PerspectiveData;
}

export interface CropData {
  x: number;
  y: number;
  width: number;
  height: number;
  aspectRatio?: number;
}

export interface PerspectiveData {
  horizontal: number; // -100 to +100
  vertical: number; // -100 to +100
  rotation: number; // -45 to +45
}

export interface Preset {
  id: string;
  name: string;
  createdAt: Date;
  isBuiltIn: boolean;
  thumbnailUri?: string;
  // All edit parameters (same as Edit, minus assetId and timestamps)
  adjustments: Omit<Edit, 'id' | 'assetId' | 'name' | 'createdAt' | 'updatedAt'>;
}

export interface ExportJob {
  id: string;
  assetIds: string[];
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number; // 0-100
  format: 'jpeg' | 'png' | 'tiff';
  quality: number; // 1-100
  width?: number;
  height?: number;
  outputDir: string;
  errorMessage?: string;
}

// ============================================================================
// UI Component Props
// ============================================================================

export type GestureType =
  | 'tap'
  | 'doubleTap'
  | 'longPress'
  | 'pressAndHold'
  | 'pan'
  | 'pinch'
  | 'drag'
  | 'scroll'
  | 'fling'
  | 'edgeSwipe'
  | 'hover';

export type PropType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'color'
  | 'imageUri'
  | 'icon'
  | 'angle'
  | 'opacity'
  | 'length'
  | 'enum';

export interface ComponentProp {
  name: string;
  type: PropType;
  value?: any;
}

export interface ComponentSpec {
  id: string;
  purpose: string;
  props: ComponentProp[];
  gestures: GestureType[];
  animationHooks: string[];
  skiaUsage: string[];
  accessibility: AccessibilitySpec;
}

export interface AccessibilitySpec {
  label: string;
  hint?: string;
  role?: string;
  traits?: string[];
  supportsDynamicType: boolean;
}

// ============================================================================
// Animation
// ============================================================================

export interface SpringConfig {
  stiffness: number; // 180-320
  damping: number; // 14-22
  mass?: number;
  velocity?: number;
}

export interface TimingConfig {
  duration: number; // 220-360ms
  easing: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'cubic';
}

export type AnimationTrigger = 'mount' | 'unmount' | 'user gesture' | 'state change' | 'scroll';

export interface MotionSpec {
  id: string;
  trigger: AnimationTrigger;
  spring?: SpringConfig;
  timing?: TimingConfig;
  transforms: AnimationTransform[];
}

export interface AnimationTransform {
  property: 'scale' | 'translateX' | 'translateY' | 'rotate' | 'opacity';
  from: number;
  to: number;
}

// ============================================================================
// Store State
// ============================================================================

export interface LibraryState {
  assets: Asset[];
  selectedAssetIds: string[];
  filterTags: string[];
  sortBy: 'capturedAt' | 'importedAt' | 'rating' | 'filename';
  sortOrder: 'asc' | 'desc';
  flaggedOnly: boolean;
  minRating: number;
}

export interface DevelopState {
  currentAssetId: string | null;
  currentEdit: Edit | null;
  historyStack: Edit[];
  historyIndex: number;
  compareMode: boolean;
  previewQuality: 'low' | 'medium' | 'high';
}

export interface PresetsState {
  presets: Preset[];
  selectedPresetId: string | null;
  builtInPresets: Preset[];
}

export interface ExportsState {
  jobs: ExportJob[];
  activeJobId: string | null;
  exportSettings: ExportSettings;
}

export interface ExportSettings {
  format: 'jpeg' | 'png' | 'tiff';
  quality: number;
  resizeMode: 'none' | 'fit' | 'fill';
  maxWidth?: number;
  maxHeight?: number;
  embedMetadata: boolean;
  watermark?: WatermarkSettings;
}

export interface WatermarkSettings {
  enabled: boolean;
  text: string;
  position: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight' | 'center';
  opacity: number; // 0-100
  fontSize: number;
}

export interface IAPState {
  isPro: boolean;
  purchases: Purchase[];
  products: Product[];
  isLoading: boolean;
  error: string | null;
}

export interface Purchase {
  productId: string;
  transactionId: string;
  purchaseDate: Date;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  currency: string;
  type: 'inapp' | 'subs';
}

// ============================================================================
// Navigation
// ============================================================================

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
  Editor: {assetId: string};
  PresetDetail: {presetId: string};
  BatchExport: {assetIds: string[]};
  Settings: undefined;
};

export type MainTabParamList = {
  Library: undefined;
  Presets: undefined;
  Develop: undefined;
  Batch: undefined;
};

// ============================================================================
// Services
// ============================================================================

export interface RAWDecoderService {
  decode(fileUri: string): Promise<DecodedRAW>;
  generateThumbnail(fileUri: string, maxSize: number): Promise<string>;
}

export interface DecodedRAW {
  width: number;
  height: number;
  imageData: Uint8Array;
  metadata: RAWMetadata;
}

export interface RAWMetadata {
  make?: string;
  model?: string;
  iso?: number;
  shutterSpeed?: string;
  aperture?: string;
  focalLength?: number;
  capturedAt?: Date;
  lens?: string;
}

export interface ImageProcessorService {
  applyEdit(imageData: Uint8Array, edit: Edit): Promise<Uint8Array>;
  applyPreset(imageData: Uint8Array, preset: Preset): Promise<Uint8Array>;
  export(imageData: Uint8Array, settings: ExportSettings): Promise<string>;
}

// ============================================================================
// Theme
// ============================================================================

export interface Theme {
  colors: ColorTokens;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  shadows: ShadowTokens;
}

export interface ColorTokens {
  // Semantic colors
  background: string;
  surface: string;
  surfaceVariant: string;
  primary: string;
  primaryVariant: string;
  secondary: string;
  accent: string;
  text: string;
  textSecondary: string;
  textDisabled: string;
  border: string;
  divider: string;
  error: string;
  warning: string;
  success: string;
  info: string;
  // Overlay
  overlay: string;
  scrim: string;
}

export interface TypographyTokens {
  largeTitle: TextStyle;
  title1: TextStyle;
  title2: TextStyle;
  title3: TextStyle;
  headline: TextStyle;
  body: TextStyle;
  callout: TextStyle;
  subheadline: TextStyle;
  footnote: TextStyle;
  caption1: TextStyle;
  caption2: TextStyle;
}

export interface TextStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  lineHeight: number;
  letterSpacing?: number;
}

export interface SpacingTokens {
  xs: number; // 4
  sm: number; // 8
  md: number; // 16
  lg: number; // 24
  xl: number; // 32
  xxl: number; // 48
}

export interface ShadowTokens {
  small: ShadowStyle;
  medium: ShadowStyle;
  large: ShadowStyle;
}

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: {width: number; height: number};
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number; // Android
}
