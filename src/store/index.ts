/**
 * PhotoLab RAW - State Management
 * Zustand stores for library, develop, presets, exports, and IAP
 */

import {create} from 'zustand';
import {
  Asset,
  Edit,
  Preset,
  ExportJob,
  LibraryState,
  DevelopState,
  PresetsState,
  ExportsState,
  IAPState,
  ExportSettings,
} from '@types';
import {mockDB} from '@database';

// ============================================================================
// Library Store
// ============================================================================

interface LibraryStore extends LibraryState {
  // Actions
  setAssets: (assets: Asset[]) => void;
  toggleSelection: (assetId: string) => void;
  clearSelection: () => void;
  selectAll: () => void;
  toggleFlag: (assetId: string) => void;
  setRating: (assetId: string, rating: number) => void;
  addTag: (assetId: string, tag: string) => void;
  setFilterTags: (tags: string[]) => void;
  setSortBy: (sortBy: LibraryState['sortBy']) => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  setFlaggedOnly: (flaggedOnly: boolean) => void;
  setMinRating: (rating: number) => void;
  getFilteredAssets: () => Asset[];
}

export const useLibraryStore = create<LibraryStore>((set, get) => ({
  // Initial state
  assets: [],
  selectedAssetIds: [],
  filterTags: [],
  sortBy: 'capturedAt',
  sortOrder: 'desc',
  flaggedOnly: false,
  minRating: 0,

  // Actions
  setAssets: assets => set({assets}),

  toggleSelection: assetId =>
    set(state => ({
      selectedAssetIds: state.selectedAssetIds.includes(assetId)
        ? state.selectedAssetIds.filter(id => id !== assetId)
        : [...state.selectedAssetIds, assetId],
    })),

  clearSelection: () => set({selectedAssetIds: []}),

  selectAll: () => set(state => ({selectedAssetIds: state.assets.map(a => a.id)})),

  toggleFlag: assetId => {
    const asset = mockDB.assets.getById(assetId);
    if (asset) {
      mockDB.assets.update(assetId, {isFlagged: !asset.isFlagged});
      set(state => ({
        assets: state.assets.map(a => (a.id === assetId ? {...a, isFlagged: !a.isFlagged} : a)),
      }));
    }
  },

  setRating: (assetId, rating) => {
    mockDB.assets.update(assetId, {rating});
    set(state => ({
      assets: state.assets.map(a => (a.id === assetId ? {...a, rating} : a)),
    }));
  },

  addTag: (assetId, tag) => {
    const asset = mockDB.assets.getById(assetId);
    if (asset && !asset.tags.includes(tag)) {
      const newTags = [...asset.tags, tag];
      mockDB.assets.update(assetId, {tags: newTags});
      set(state => ({
        assets: state.assets.map(a => (a.id === assetId ? {...a, tags: newTags} : a)),
      }));
    }
  },

  setFilterTags: filterTags => set({filterTags}),
  setSortBy: sortBy => set({sortBy}),
  setSortOrder: sortOrder => set({sortOrder}),
  setFlaggedOnly: flaggedOnly => set({flaggedOnly}),
  setMinRating: minRating => set({minRating}),

  getFilteredAssets: () => {
    const state = get();
    let filtered = [...state.assets];

    // Apply filters
    if (state.flaggedOnly) {
      filtered = filtered.filter(a => a.isFlagged);
    }
    if (state.minRating > 0) {
      filtered = filtered.filter(a => a.rating >= state.minRating);
    }
    if (state.filterTags.length > 0) {
      filtered = filtered.filter(a => state.filterTags.every(tag => a.tags.includes(tag)));
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aVal = a[state.sortBy];
      const bVal = b[state.sortBy];
      const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return state.sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  },
}));

// ============================================================================
// Develop Store
// ============================================================================

interface DevelopStore extends DevelopState {
  // Actions
  loadAsset: (assetId: string) => void;
  updateEdit: (updates: Partial<Edit>) => void;
  resetEdit: () => void;
  undo: () => void;
  redo: () => void;
  saveEdit: (name: string) => void;
  toggleCompareMode: () => void;
  setPreviewQuality: (quality: DevelopState['previewQuality']) => void;
  applyPreset: (presetId: string) => void;
}

export const useDevelopStore = create<DevelopStore>((set, get) => ({
  // Initial state
  currentAssetId: null,
  currentEdit: null,
  historyStack: [],
  historyIndex: -1,
  compareMode: false,
  previewQuality: 'medium',

  // Actions
  loadAsset: assetId => {
    const edits = mockDB.edits.getByAssetId(assetId);
    const currentEdit = edits[0] || null;
    set({
      currentAssetId: assetId,
      currentEdit,
      historyStack: currentEdit ? [currentEdit] : [],
      historyIndex: 0,
    });
  },

  updateEdit: updates => {
    const state = get();
    if (!state.currentEdit) return;

    const newEdit = {...state.currentEdit, ...updates, updatedAt: new Date()};
    const newStack = [...state.historyStack.slice(0, state.historyIndex + 1), newEdit];

    set({
      currentEdit: newEdit,
      historyStack: newStack,
      historyIndex: newStack.length - 1,
    });
  },

  resetEdit: () => {
    const state = get();
    if (!state.currentAssetId) return;
    get().loadAsset(state.currentAssetId);
  },

  undo: () => {
    const state = get();
    if (state.historyIndex > 0) {
      const newIndex = state.historyIndex - 1;
      set({
        currentEdit: state.historyStack[newIndex],
        historyIndex: newIndex,
      });
    }
  },

  redo: () => {
    const state = get();
    if (state.historyIndex < state.historyStack.length - 1) {
      const newIndex = state.historyIndex + 1;
      set({
        currentEdit: state.historyStack[newIndex],
        historyIndex: newIndex,
      });
    }
  },

  saveEdit: name => {
    const state = get();
    if (!state.currentEdit) return;

    const savedEdit = {...state.currentEdit, name};
    mockDB.edits.update(state.currentEdit.id, savedEdit);
  },

  toggleCompareMode: () => set(state => ({compareMode: !state.compareMode})),
  setPreviewQuality: quality => set({previewQuality: quality}),

  applyPreset: presetId => {
    const preset = mockDB.presets.getById(presetId);
    if (preset) {
      get().updateEdit(preset.adjustments);
    }
  },
}));

// ============================================================================
// Presets Store
// ============================================================================

interface PresetsStore extends PresetsState {
  // Actions
  loadPresets: () => void;
  createPreset: (name: string, adjustments: Edit) => void;
  deletePreset: (presetId: string) => void;
  selectPreset: (presetId: string | null) => void;
}

export const usePresetsStore = create<PresetsStore>((set, get) => ({
  // Initial state
  presets: [],
  selectedPresetId: null,
  builtInPresets: [],

  // Actions
  loadPresets: () => {
    const allPresets = mockDB.presets.getAll();
    set({
      presets: allPresets,
      builtInPresets: allPresets.filter(p => p.isBuiltIn),
    });
  },

  createPreset: (name, adjustments) => {
    const newPreset: Preset = {
      id: `preset-${Date.now()}`,
      name,
      createdAt: new Date(),
      isBuiltIn: false,
      adjustments,
    };
    mockDB.presets.create(newPreset);
    set(state => ({presets: [...state.presets, newPreset]}));
  },

  deletePreset: presetId => {
    mockDB.presets.delete(presetId);
    set(state => ({
      presets: state.presets.filter(p => p.id !== presetId),
      selectedPresetId: state.selectedPresetId === presetId ? null : state.selectedPresetId,
    }));
  },

  selectPreset: presetId => set({selectedPresetId: presetId}),
}));

// ============================================================================
// Exports Store
// ============================================================================

interface ExportsStore extends ExportsState {
  // Actions
  createExportJob: (assetIds: string[], settings?: Partial<ExportSettings>) => void;
  updateJobProgress: (jobId: string, progress: number) => void;
  completeJob: (jobId: string, success: boolean, errorMessage?: string) => void;
  setExportSettings: (settings: Partial<ExportSettings>) => void;
}

export const useExportsStore = create<ExportsStore>((set, get) => ({
  // Initial state
  jobs: [],
  activeJobId: null,
  exportSettings: {
    format: 'jpeg',
    quality: 90,
    resizeMode: 'none',
    embedMetadata: true,
  },

  // Actions
  createExportJob: (assetIds, settingsOverride = {}) => {
    const state = get();
    const settings = {...state.exportSettings, ...settingsOverride};
    const newJob: ExportJob = {
      id: `job-${Date.now()}`,
      assetIds,
      createdAt: new Date(),
      status: 'pending',
      progress: 0,
      format: settings.format,
      quality: settings.quality,
      width: settings.maxWidth,
      height: settings.maxHeight,
      outputDir: '/exports',
    };
    mockDB.exportJobs.create(newJob);
    set(state => ({
      jobs: [...state.jobs, newJob],
      activeJobId: newJob.id,
    }));
  },

  updateJobProgress: (jobId, progress) => {
    mockDB.exportJobs.update(jobId, {progress, status: 'processing'});
    set(state => ({
      jobs: state.jobs.map(j => (j.id === jobId ? {...j, progress, status: 'processing' as const} : j)),
    }));
  },

  completeJob: (jobId, success, errorMessage) => {
    const updates: Partial<ExportJob> = {
      completedAt: new Date(),
      status: success ? 'completed' : 'failed',
      progress: success ? 100 : mockDB.exportJobs.getAll().find(j => j.id === jobId)?.progress || 0,
      errorMessage,
    };
    mockDB.exportJobs.update(jobId, updates);
    set(state => ({
      jobs: state.jobs.map(j => (j.id === jobId ? {...j, ...updates} : j)),
      activeJobId: state.activeJobId === jobId ? null : state.activeJobId,
    }));
  },

  setExportSettings: settings =>
    set(state => ({
      exportSettings: {...state.exportSettings, ...settings},
    })),
}));

// ============================================================================
// IAP Store
// ============================================================================

interface IAPStore extends IAPState {
  // Actions
  setIsPro: (isPro: boolean) => void;
  addPurchase: (productId: string, transactionId: string) => void;
  setProducts: (products: IAPState['products']) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useIAPStore = create<IAPStore>(set => ({
  // Initial state
  isPro: false,
  purchases: [],
  products: [],
  isLoading: false,
  error: null,

  // Actions
  setIsPro: isPro => set({isPro}),

  addPurchase: (productId, transactionId) =>
    set(state => ({
      purchases: [...state.purchases, {productId, transactionId, purchaseDate: new Date()}],
      isPro: productId === 'pro' ? true : state.isPro,
    })),

  setProducts: products => set({products}),
  setLoading: isLoading => set({isLoading}),
  setError: error => set({error}),
}));

// ============================================================================
// Export all stores
// ============================================================================

export {useLibraryStore, useDevelopStore, usePresetsStore, useExportsStore, useIAPStore};
