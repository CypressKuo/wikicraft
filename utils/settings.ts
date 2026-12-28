export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';
export type FontFamily = 'sans' | 'serif';
export type FontSize = 'sm' | 'md' | 'lg';
export type ContentWidth = 'standard' | 'wide';
export type PaperTone = 'default' | 'sepia';

export interface ReadingPreferences {
  fontFamily: FontFamily;
  fontSize: FontSize;
  contentWidth: ContentWidth;
  paperTone: PaperTone;
}

export interface WikiCraftSettings extends ReadingPreferences {
  enabled: boolean;
  themeMode: ThemeMode;
}

export const DEFAULT_READING_PREFS: ReadingPreferences = {
  fontFamily: 'sans',
  fontSize: 'md',
  contentWidth: 'standard',
  paperTone: 'default',
};

export const DEFAULT_SETTINGS: WikiCraftSettings = {
  enabled: true,
  themeMode: 'system',
  ...DEFAULT_READING_PREFS,
};

export const STORAGE_KEY = 'wikicraft_settings';
export const LOCAL_CACHE_KEY = 'wikicraft_local_cache_v1';

export function hasCustomReadingPrefs(settings: ReadingPreferences): boolean {
  return (
    settings.fontFamily !== DEFAULT_READING_PREFS.fontFamily ||
    settings.fontSize !== DEFAULT_READING_PREFS.fontSize ||
    settings.contentWidth !== DEFAULT_READING_PREFS.contentWidth ||
    settings.paperTone !== DEFAULT_READING_PREFS.paperTone
  );
}

function normalizeSettings(raw: Partial<WikiCraftSettings> | undefined): WikiCraftSettings {
  if (!raw) return DEFAULT_SETTINGS;
  return {
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : DEFAULT_SETTINGS.enabled,
    themeMode:
      raw.themeMode === 'light' || raw.themeMode === 'dark' || raw.themeMode === 'system'
        ? raw.themeMode
        : DEFAULT_SETTINGS.themeMode,
    fontFamily:
      raw.fontFamily === 'sans' || raw.fontFamily === 'serif'
        ? raw.fontFamily
        : DEFAULT_READING_PREFS.fontFamily,
    fontSize:
      raw.fontSize === 'sm' || raw.fontSize === 'md' || raw.fontSize === 'lg'
        ? raw.fontSize
        : DEFAULT_READING_PREFS.fontSize,
    contentWidth:
      raw.contentWidth === 'standard' || raw.contentWidth === 'wide'
        ? raw.contentWidth
        : DEFAULT_READING_PREFS.contentWidth,
    paperTone:
      raw.paperTone === 'default' || raw.paperTone === 'sepia'
        ? raw.paperTone
        : DEFAULT_READING_PREFS.paperTone,
  };
}

function getStorageAreas(): chrome.storage.StorageArea[] {
  const areas: chrome.storage.StorageArea[] = [];
  const browserStorage = (globalThis as { browser?: { storage?: typeof chrome.storage } }).browser?.storage;
  const storage = browserStorage ?? (typeof chrome !== 'undefined' ? chrome.storage : undefined);
  if (!storage) return areas;

  if (storage.local) areas.push(storage.local);
  if (storage.sync) areas.push(storage.sync);
  return areas;
}

/**
 * Resolve 'system' | 'light' | 'dark' into actual 'light' | 'dark'
 */
export function resolveThemeMode(mode: ThemeMode): ResolvedTheme {
  if (mode === 'light' || mode === 'dark') {
    return mode;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

/**
 * Synchronously read cached settings from localStorage (used at document_start to prevent FOUC)
 */
export function getSyncCachedSettings(): WikiCraftSettings {
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return normalizeSettings(JSON.parse(raw) as Partial<WikiCraftSettings>);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/**
 * Synchronously write cached settings to localStorage
 */
export function setSyncCachedSettings(settings: WikiCraftSettings): void {
  try {
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota / private mode restrictions
  }
}

/**
 * Load settings from extension storage (local first, then sync)
 */
export async function loadSettings(): Promise<WikiCraftSettings> {
  const areas = getStorageAreas();
  for (const area of areas) {
    try {
      const result = await area.get(STORAGE_KEY);
      if (result?.[STORAGE_KEY]) {
        return normalizeSettings(result[STORAGE_KEY] as Partial<WikiCraftSettings>);
      }
    } catch {
      // Try next storage area
    }
  }
  return DEFAULT_SETTINGS;
}

let writeQueue: Promise<WikiCraftSettings> = Promise.resolve(DEFAULT_SETTINGS);

/**
 * Save partial or full settings to extension storage (serialized to prevent rapid-click races)
 */
export async function saveSettings(partial: Partial<WikiCraftSettings>): Promise<WikiCraftSettings> {
  const run = async (): Promise<WikiCraftSettings> => {
    const current = await loadSettings();
    const next: WikiCraftSettings = {
      ...current,
      ...partial,
    };
    const areas = getStorageAreas();
    for (const area of areas) {
      try {
        await area.set({ [STORAGE_KEY]: next });
      } catch {
        // Ignore if a particular storage area (e.g. sync without iCloud) is unavailable
      }
    }
    return next;
  };
  writeQueue = writeQueue.then(run, run);
  return writeQueue;
}

/**
 * Cycle through Light -> Dark -> System
 */
export function getNextThemeMode(current: ThemeMode): ThemeMode {
  const order: ThemeMode[] = ['light', 'dark', 'system'];
  const idx = order.indexOf(current);
  return order[(idx + 1) % order.length];
}
