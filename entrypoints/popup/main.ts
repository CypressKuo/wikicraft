import {
  loadSettings,
  resolveThemeMode,
  saveSettings,
  STORAGE_KEY,
  type ThemeMode,
  type WikiCraftSettings,
} from '../../utils/settings';

function t(key: string, fallback: string): string {
  try {
    if (typeof chrome !== 'undefined' && chrome.i18n?.getMessage) {
      const msg = chrome.i18n.getMessage(key);
      if (msg) return msg;
    }
  } catch {
    // Fallback below
  }
  return fallback;
}

function resolveRootLang(): string {
  try {
    const uiLang =
      (typeof chrome !== 'undefined' && chrome.i18n?.getUILanguage?.()) ||
      navigator.language ||
      'en';
    const lower = uiLang.toLowerCase();
    if (lower.startsWith('zh')) {
      return lower.includes('cn') || lower.includes('hans') ? 'zh-Hans' : 'zh-Hant';
    }
    return uiLang;
  } catch {
    return 'en';
  }
}

function applyLocalization(): void {
  const rootLang = resolveRootLang();
  document.documentElement.lang = rootLang;

  const map: Array<[string, string, string]> = [
    ['i18n-subtitle', 'popupSubtitle', 'Card-styled layout and dark mode for Wikipedia'],
    ['i18n-enable-label', 'enableTheme', 'Enable Theme'],
    ['i18n-enable-hint', 'enableThemeHint', 'Apply WikiCraft styling on Wikipedia'],
    ['i18n-appearance-label', 'appearanceLabel', 'Appearance'],
    ['i18n-mode-light', 'modeLight', 'Light'],
    ['i18n-mode-dark', 'modeDark', 'Dark'],
    ['i18n-mode-system', 'modeSystem', 'System'],
    ['i18n-open-wiki', 'openWikipedia', 'Open Wikipedia ↗'],
    ['i18n-report-issue', 'reportIssue', 'Report issue'],
  ];

  for (const [id, key, fallback] of map) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = t(key, fallback);
    }
  }

  const enableToggle = document.getElementById('enable-toggle');
  const ariaLabel = t('enableThemeAria', 'Enable WikiCraft theme');
  enableToggle?.setAttribute('aria-label', ariaLabel);

  const openWikiLink = document.getElementById('i18n-open-wiki') as HTMLAnchorElement | null;
  if (openWikiLink) {
    openWikiLink.href = rootLang.startsWith('zh')
      ? 'https://zh.wikipedia.org'
      : 'https://en.wikipedia.org';
  }
}

async function isActiveTabWikipedia(): Promise<boolean | null> {
  try {
    const browserTabs = (globalThis as { browser?: { tabs?: typeof chrome.tabs } }).browser?.tabs;
    let url: string | undefined;
    if (browserTabs?.query) {
      const tabs = await browserTabs.query({ active: true, currentWindow: true });
      url = tabs?.[0]?.url;
    } else if (typeof chrome !== 'undefined' && chrome.tabs?.query) {
      url = await new Promise<string | undefined>((resolve) => {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          void chrome?.runtime?.lastError;
          resolve(tabs?.[0]?.url);
        });
      });
    } else {
      return null;
    }
    if (!url) return null;
    const hostname = new URL(url).hostname;
    return hostname === 'wikipedia.org' || hostname.endsWith('.wikipedia.org');
  } catch {
    return null;
  }
}

async function initPopup(): Promise<void> {
  applyLocalization();

  const versionEl = document.getElementById('version-tag');
  if (versionEl) {
    try {
      const version = chrome?.runtime?.getManifest?.().version;
      if (version) {
        versionEl.textContent = `v${version}`;
      }
    } catch {
      // Keep HTML fallback
    }
  }

  const enableToggle = document.getElementById('enable-toggle') as HTMLInputElement;
  const statusBadge = document.getElementById('status-badge') as HTMLElement;
  const themeSection = document.getElementById('theme-section') as HTMLElement;
  const segmentButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('.segment-btn')
  );

  let currentSettings: WikiCraftSettings = {
    enabled: true,
    themeMode: 'system',
  };
  let onWikipediaTab: boolean | null = null;

  function render(settings: WikiCraftSettings): void {
    currentSettings = settings;

    const resolvedTheme = resolveThemeMode(settings.themeMode);
    document.documentElement.setAttribute('data-popup-theme', resolvedTheme);

    enableToggle.checked = settings.enabled;
    if (!settings.enabled) {
      statusBadge.textContent = t('statusPaused', 'Paused');
      statusBadge.classList.add('is-paused');
      statusBadge.classList.remove('is-ready');
    } else if (onWikipediaTab === true) {
      statusBadge.textContent = t('statusActive', 'Active');
      statusBadge.classList.remove('is-paused', 'is-ready');
    } else if (onWikipediaTab === false) {
      statusBadge.textContent = t('statusReady', 'Ready');
      statusBadge.classList.remove('is-paused');
      statusBadge.classList.add('is-ready');
    } else {
      statusBadge.textContent = t('statusEnabled', 'Enabled');
      statusBadge.classList.remove('is-paused');
      statusBadge.classList.add('is-ready');
    }

    themeSection.classList.toggle('is-disabled', !settings.enabled);

    segmentButtons.forEach((btn) => {
      const isSelected = btn.dataset.mode === settings.themeMode;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));
      btn.disabled = !settings.enabled;
      btn.tabIndex = settings.enabled && isSelected ? 0 : -1;
    });
  }

  render(currentSettings);
  isActiveTabWikipedia().then((isWiki) => {
    onWikipediaTab = isWiki;
    render(currentSettings);
  });

  async function notifyActiveTab(settings: WikiCraftSettings): Promise<void> {
    try {
      const browserTabs = (globalThis as { browser?: { tabs?: typeof chrome.tabs } }).browser?.tabs;
      if (browserTabs?.query && browserTabs?.sendMessage) {
        const tabs = await browserTabs.query({ active: true, currentWindow: true });
        const tabId = tabs?.[0]?.id;
        if (typeof tabId === 'number') {
          await browserTabs.sendMessage(tabId, { type: 'WIKICRAFT_SETTINGS_UPDATED', settings });
        }
        return;
      }
      if (typeof chrome !== 'undefined' && chrome.tabs?.query && chrome.tabs?.sendMessage) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          const tabId = tabs?.[0]?.id;
          if (typeof tabId === 'number') {
            chrome.tabs.sendMessage(
              tabId,
              { type: 'WIKICRAFT_SETTINGS_UPDATED', settings },
              () => {
                void chrome?.runtime?.lastError;
              }
            );
          }
        });
      }
    } catch {
      // Ignore if tabs API unavailable
    }
  }

  async function selectMode(mode: ThemeMode, focusBtn?: HTMLButtonElement): Promise<void> {
    const optimistic: WikiCraftSettings = {
      enabled: true,
      themeMode: mode,
    };
    render(optimistic);
    focusBtn?.focus();
    notifyActiveTab(optimistic);
    const updated = await saveSettings({ enabled: true, themeMode: mode });
    render(updated);
  }

  enableToggle.addEventListener('change', async () => {
    const optimistic: WikiCraftSettings = {
      ...currentSettings,
      enabled: enableToggle.checked,
    };
    render(optimistic);
    notifyActiveTab(optimistic);
    const updated = await saveSettings({ enabled: optimistic.enabled });
    render(updated);
  });

  segmentButtons.forEach((btn, idx) => {
    btn.addEventListener('click', async () => {
      const mode = btn.dataset.mode as ThemeMode | undefined;
      if (!mode) return;
      await selectMode(mode);
    });

    btn.addEventListener('keydown', async (event) => {
      let nextIdx = -1;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIdx = (idx + 1) % segmentButtons.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIdx = (idx - 1 + segmentButtons.length) % segmentButtons.length;
      } else if (event.key === 'Home') {
        nextIdx = 0;
      } else if (event.key === 'End') {
        nextIdx = segmentButtons.length - 1;
      }
      if (nextIdx === -1) return;
      event.preventDefault();
      const targetBtn = segmentButtons[nextIdx];
      const nextMode = targetBtn?.dataset.mode as ThemeMode | undefined;
      if (nextMode) {
        await selectMode(nextMode, targetBtn);
      }
    });
  });

  // Load saved settings after attaching event listeners so buttons always stay responsive
  loadSettings().then((saved) => {
    render(saved);
  });

  if (typeof window.matchMedia === 'function') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (currentSettings.themeMode === 'system') {
        render(currentSettings);
      }
    });
  }

  const storageApi =
    (globalThis as { browser?: { storage?: typeof chrome.storage } }).browser?.storage ??
    (typeof chrome !== 'undefined' ? chrome.storage : undefined);
  if (storageApi?.onChanged) {
    storageApi.onChanged.addListener((changes) => {
      if (changes[STORAGE_KEY]?.newValue) {
        render(changes[STORAGE_KEY].newValue as WikiCraftSettings);
      }
    });
  }
}

initPopup();
