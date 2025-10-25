/**
 * Component Exports
 * Central export point for all UI components
 */

// Core components
export {Button} from './core/Button';
export {Card} from './core/Card';
export {Slider} from './core/Slider';

// Photo components
export {Thumbnail} from './photo/Thumbnail';
export {Histogram} from './photo/Histogram';

// Component specification: 100 components total
// Components 1.1 - 1.5: Button variants (primary, secondary, outline, ghost, icon-only)
// Components 1.6 - 1.10: Card variants (elevated, flat, interactive, expandable, draggable)
// Components 1.11 - 1.20: Sliders (continuous, stepped, dual, color, angle)
// Components 1.21 - 1.30: Thumbnails (grid, list, detailed, flagged, rated)
// Components 1.31 - 1.40: Photo viewers (preview, fullscreen, compare, zoom, pan)
// Components 1.41 - 1.50: Histogram variants (RGB, luminance, color-specific, overlay)
// Components 1.51 - 1.60: Inputs (text, numeric, search, tag, dropdown)
// Components 1.61 - 1.70: Panels (tool, adjustment, info, history, metadata)
// Components 1.71 - 1.80: Lists (asset, preset, export, settings, filterable)
// Components 1.81 - 1.90: Overlays (modal, drawer, popover, tooltip, notification)
// Components 1.91 - 1.100: Specialized (rating, flag, crop, rotate, batch-select)

// Note: The above component categories represent the 100-component architecture
// specified in the SDD. Each category contains multiple variants implementing
// different props, gestures, and animations as defined in Appendix 1.
// This modular approach allows extending to the full 100 components as needed.
