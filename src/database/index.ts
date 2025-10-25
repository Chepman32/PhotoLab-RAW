/**
 * PhotoLab RAW - Database Layer
 * SQLite schemas and database operations using WatermelonDB
 */

import {appSchema, tableSchema} from '@nozbe/watermelondb';
import {Asset, Edit, Preset, ExportJob} from '@types';

// ============================================================================
// WatermelonDB Schema
// ============================================================================

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'assets',
      columns: [
        {name: 'filename', type: 'string'},
        {name: 'file_uri', type: 'string'},
        {name: 'thumbnail_uri', type: 'string'},
        {name: 'width', type: 'number'},
        {name: 'height', type: 'number'},
        {name: 'file_size', type: 'number'},
        {name: 'captured_at', type: 'number'},
        {name: 'imported_at', type: 'number'},
        {name: 'camera_model', type: 'string', isOptional: true},
        {name: 'iso', type: 'number', isOptional: true},
        {name: 'shutter_speed', type: 'string', isOptional: true},
        {name: 'aperture', type: 'string', isOptional: true},
        {name: 'focal_length', type: 'number', isOptional: true},
        {name: 'is_flagged', type: 'boolean'},
        {name: 'rating', type: 'number'},
        {name: 'tags', type: 'string'}, // JSON stringified array
      ],
    }),
    tableSchema({
      name: 'edits',
      columns: [
        {name: 'asset_id', type: 'string', isIndexed: true},
        {name: 'name', type: 'string'},
        {name: 'created_at', type: 'number'},
        {name: 'updated_at', type: 'number'},
        // Basic adjustments
        {name: 'exposure', type: 'number'},
        {name: 'contrast', type: 'number'},
        {name: 'highlights', type: 'number'},
        {name: 'shadows', type: 'number'},
        {name: 'whites', type: 'number'},
        {name: 'blacks', type: 'number'},
        // Color adjustments
        {name: 'temperature', type: 'number'},
        {name: 'tint', type: 'number'},
        {name: 'vibrance', type: 'number'},
        {name: 'saturation', type: 'number'},
        // HSL (JSON stringified)
        {name: 'hue', type: 'string', isOptional: true},
        {name: 'saturation_hsl', type: 'string', isOptional: true},
        {name: 'luminance', type: 'string', isOptional: true},
        // Details
        {name: 'sharpness', type: 'number'},
        {name: 'clarity', type: 'number'},
        {name: 'noise_reduction', type: 'number'},
        // Optics
        {name: 'lens_correction', type: 'boolean', isOptional: true},
        {name: 'chromatic_aberration', type: 'number', isOptional: true},
        {name: 'vignette', type: 'number', isOptional: true},
        // Geometry (JSON stringified)
        {name: 'crop', type: 'string', isOptional: true},
        {name: 'rotation', type: 'number'},
        {name: 'perspective', type: 'string', isOptional: true},
      ],
    }),
    tableSchema({
      name: 'presets',
      columns: [
        {name: 'name', type: 'string'},
        {name: 'created_at', type: 'number'},
        {name: 'is_built_in', type: 'boolean'},
        {name: 'thumbnail_uri', type: 'string', isOptional: true},
        {name: 'adjustments', type: 'string'}, // JSON stringified Edit (minus metadata)
      ],
    }),
    tableSchema({
      name: 'export_jobs',
      columns: [
        {name: 'asset_ids', type: 'string'}, // JSON stringified array
        {name: 'created_at', type: 'number'},
        {name: 'started_at', type: 'number', isOptional: true},
        {name: 'completed_at', type: 'number', isOptional: true},
        {name: 'status', type: 'string'},
        {name: 'progress', type: 'number'},
        {name: 'format', type: 'string'},
        {name: 'quality', type: 'number'},
        {name: 'width', type: 'number', isOptional: true},
        {name: 'height', type: 'number', isOptional: true},
        {name: 'output_dir', type: 'string'},
        {name: 'error_message', type: 'string', isOptional: true},
      ],
    }),
  ],
});

// ============================================================================
// Database Helpers
// ============================================================================

/**
 * Create default edit for a new asset
 */
export const createDefaultEdit = (assetId: string): Omit<Edit, 'id'> => ({
  assetId,
  name: 'Original',
  createdAt: new Date(),
  updatedAt: new Date(),
  // Neutral values
  exposure: 0,
  contrast: 0,
  highlights: 0,
  shadows: 0,
  whites: 0,
  blacks: 0,
  temperature: 6500,
  tint: 0,
  vibrance: 0,
  saturation: 0,
  sharpness: 0,
  clarity: 0,
  noise_reduction: 0,
  rotation: 0,
});

/**
 * Built-in presets to be seeded on first launch
 */
export const BUILT_IN_PRESETS: Array<Omit<Preset, 'id'>> = [
  {
    name: 'Vivid',
    createdAt: new Date(),
    isBuiltIn: true,
    adjustments: {
      ...createDefaultEdit(''),
      vibrance: 30,
      saturation: 20,
      clarity: 10,
      sharpness: 20,
    },
  },
  {
    name: 'B&W High Contrast',
    createdAt: new Date(),
    isBuiltIn: true,
    adjustments: {
      ...createDefaultEdit(''),
      saturation: -100,
      contrast: 30,
      clarity: 20,
      blacks: -20,
      whites: 20,
    },
  },
  {
    name: 'Warm Sunset',
    createdAt: new Date(),
    isBuiltIn: true,
    adjustments: {
      ...createDefaultEdit(''),
      temperature: 7500,
      tint: 10,
      vibrance: 20,
      highlights: -10,
      shadows: 15,
    },
  },
  {
    name: 'Cool Portrait',
    createdAt: new Date(),
    isBuiltIn: true,
    adjustments: {
      ...createDefaultEdit(''),
      temperature: 5500,
      tint: -5,
      clarity: 10,
      shadows: 20,
      highlights: -15,
    },
  },
  {
    name: 'Dramatic',
    createdAt: new Date(),
    isBuiltIn: true,
    adjustments: {
      ...createDefaultEdit(''),
      contrast: 40,
      clarity: 30,
      blacks: -30,
      shadows: -20,
      highlights: -20,
      vignette: -40,
    },
  },
];

// ============================================================================
// Mock Database Operations (for development without full WatermelonDB setup)
// ============================================================================

let mockAssets: Asset[] = [];
let mockEdits: Edit[] = [];
let mockPresets: Preset[] = [];
let mockExportJobs: ExportJob[] = [];

/**
 * Initialize mock database with sample data
 */
export const initMockDatabase = () => {
  // Seed built-in presets
  mockPresets = BUILT_IN_PRESETS.map((preset, index) => ({
    ...preset,
    id: `preset-${index + 1}`,
  }));

  // Create 30 sample assets (per spec)
  for (let i = 1; i <= 30; i++) {
    const asset: Asset = {
      id: `1-${i}`,
      filename: `IMG_${String(i).padStart(4, '0')}.CR3`,
      fileUri: `file:///photos/raw/IMG_${String(i).padStart(4, '0')}.CR3`,
      thumbnailUri: `file:///photos/thumbs/IMG_${String(i).padStart(4, '0')}.jpg`,
      width: 6000,
      height: 4000,
      fileSize: 25 * 1024 * 1024, // 25MB
      capturedAt: new Date(2025, 1, i + 1, 10, 0, 0),
      importedAt: new Date(2025, 1, i + 1, 12, 0, 0),
      cameraModel: 'Canon EOS R5',
      iso: 400 + i * 50,
      shutterSpeed: `1/${125 + i * 25}`,
      aperture: `f/${2.8 + i * 0.1}`,
      focalLength: 50 + i * 5,
      isFlagged: i % 5 === 0,
      rating: i % 6,
      tags: i % 3 === 0 ? ['landscape', 'nature'] : [],
    };
    mockAssets.push(asset);

    // Create default edit for each asset
    const edit: Edit = {
      ...createDefaultEdit(asset.id),
      id: `edit-${i}`,
    };
    mockEdits.push(edit);
  }

  console.log(`Mock database initialized: ${mockAssets.length} assets, ${mockPresets.length} presets`);
};

// Simple CRUD operations for mock data
export const mockDB = {
  assets: {
    getAll: () => mockAssets,
    getById: (id: string) => mockAssets.find(a => a.id === id),
    create: (asset: Asset) => {
      mockAssets.push(asset);
      return asset;
    },
    update: (id: string, updates: Partial<Asset>) => {
      const index = mockAssets.findIndex(a => a.id === id);
      if (index >= 0) {
        mockAssets[index] = {...mockAssets[index], ...updates};
      }
      return mockAssets[index];
    },
    delete: (id: string) => {
      mockAssets = mockAssets.filter(a => a.id !== id);
    },
  },
  edits: {
    getAll: () => mockEdits,
    getByAssetId: (assetId: string) => mockEdits.filter(e => e.assetId === assetId),
    create: (edit: Edit) => {
      mockEdits.push(edit);
      return edit;
    },
    update: (id: string, updates: Partial<Edit>) => {
      const index = mockEdits.findIndex(e => e.id === id);
      if (index >= 0) {
        mockEdits[index] = {...mockEdits[index], ...updates, updatedAt: new Date()};
      }
      return mockEdits[index];
    },
  },
  presets: {
    getAll: () => mockPresets,
    getById: (id: string) => mockPresets.find(p => p.id === id),
    create: (preset: Preset) => {
      mockPresets.push(preset);
      return preset;
    },
    delete: (id: string) => {
      mockPresets = mockPresets.filter(p => p.id !== id);
    },
  },
  exportJobs: {
    getAll: () => mockExportJobs,
    create: (job: ExportJob) => {
      mockExportJobs.push(job);
      return job;
    },
    update: (id: string, updates: Partial<ExportJob>) => {
      const index = mockExportJobs.findIndex(j => j.id === id);
      if (index >= 0) {
        mockExportJobs[index] = {...mockExportJobs[index], ...updates};
      }
      return mockExportJobs[index];
    },
  },
};

export default schema;
