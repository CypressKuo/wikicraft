import './style.css';
import {
  DEFAULT_SETTINGS,
  getNextThemeMode,
  getSyncCachedSettings,
  loadSettings,
  resolveThemeMode,
  saveSettings,
  setSyncCachedSettings,
  STORAGE_KEY,
  type ThemeMode,
  type WikiCraftSettings,
} from '../../utils/settings';

const ICONS: Record<ThemeMode, string> = {
  light: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`,
  dark: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a8.5 8.5 0 1 0 11.2 11.2Z"/></svg>`,
  system: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>`,
};

function getModeLabel(mode: ThemeMode): string {
  try {
    if (typeof chrome !== 'undefined' && chrome.i18n?.getMessage) {
      const key =
        mode === 'light' ? 'modeLight' : mode === 'dark' ? 'modeDark' : 'modeSystem';
      const msg = chrome.i18n.getMessage(key);
      if (msg) return msg;
    }
  } catch {
    // Fallback below
  }
  const isZh = document.documentElement.lang?.toLowerCase().startsWith('zh');
  if (isZh) {
    return mode === 'light' ? '淺色' : mode === 'dark' ? '深色' : '跟隨系統';
  }
  return mode === 'light' ? 'Light' : mode === 'dark' ? 'Dark' : 'System';
}

function getToggleAriaLabel(enabled: boolean, mode: ThemeMode): string {
  const currentLabel = getModeLabel(mode);
  const nextLabel = getModeLabel(getNextThemeMode(mode));
  try {
    if (typeof chrome !== 'undefined' && chrome.i18n?.getMessage) {
      if (!enabled) {
        const msg = chrome.i18n.getMessage('inPageTogglePaused', [currentLabel]);
        if (msg) return msg;
      } else {
        const msg = chrome.i18n.getMessage('inPageToggleNext', [currentLabel, nextLabel]);
        if (msg) return msg;
      }
    }
  } catch {
    // Fallback below
  }
  const isZh = document.documentElement.lang?.toLowerCase().startsWith('zh');
  if (isZh) {
    return enabled
      ? `目前：${currentLabel}，點擊切換為${nextLabel}`
      : `WikiCraft 已暫停，點擊重新啟用（${currentLabel}）`;
  }
  return enabled
    ? `Current: ${currentLabel}, click to switch to ${nextLabel}`
    : `WikiCraft paused, click to re-enable (${currentLabel})`;
}

/**
 * Determine if an element is an intentional color swatch or chart bar (e.g., climate chart bar,
 * sports kit box, metro line color badge, or marked with .notheme) that should keep its inline color.
 */
function shouldPreserveInlineColor(el: HTMLElement): boolean {
  if (el.classList.contains('notheme') || el.closest('.notheme')) {
    return true;
  }
  const text = (el.textContent || '').replace(/\u00a0/g, '').trim();
  if (text.length === 0 && el.children.length === 0) {
    return true;
  }
  const widthAttr = el.getAttribute('width') || el.style.width;
  if (widthAttr && /^(1?\d|20)(px)?$/.test(widthAttr.trim()) && text.length <= 2) {
    return true;
  }
  // Preserve absolute-positioned chart bars (e.g. Wikipedia climate chart columns)
  if (el.style.position === 'absolute' && text.length <= 3) {
    return true;
  }
  return false;
}

/**
 * Normalize hardcoded inline background and text colors inside Wikipedia infoboxes, tables, and navboxes
 * so they blend harmoniously into the Notion/Craft card aesthetic in both Light and Dark modes.
 */
function sanitizeInlineStyles(root: ParentNode = document): void {
  const containerSelector =
    '.infobox, .infobox_v2, .infobox_v3, .infobox-subbox, table.wikitable, .navbox, table.sidebar, .vertical-navbox, .ambox, .tmbox, .ombox, .cmbox, .fmbox, .hatnote';
  const styleSelector =
    '.infobox [style], .infobox_v2 [style], .infobox_v3 [style], .infobox-subbox [style], table.wikitable [style], .navbox [style], table.sidebar [style], .vertical-navbox [style], .ambox [style], .hatnote [style]';
  const candidates: HTMLElement[] = [];
  if (root instanceof HTMLElement) {
    if (root.matches(`${containerSelector}, ${styleSelector}`)) {
      candidates.push(root);
    }
  }
  root.querySelectorAll<HTMLElement>(`${containerSelector}, ${styleSelector}`).forEach((el) => {
    candidates.push(el);
  });

  candidates.forEach((el) => {
    if (el.dataset.wcChecked === 'true') return;
    el.dataset.wcChecked = 'true';

    const styleAttr = el.getAttribute('style');
    if (!styleAttr) return;

    if (shouldPreserveInlineColor(el)) return;

    const hasBg = /background(-color)?\s*:/i.test(styleAttr);
    const hasColor = /(^|;)\s*color\s*:/i.test(styleAttr);

    if (hasBg) {
      const tag = el.tagName.toLowerCase();
      const isHeader =
        tag === 'th' ||
        el.classList.contains('infobox-header') ||
        el.classList.contains('infobox-above') ||
        el.classList.contains('infobox-subheader') ||
        el.classList.contains('navbox-title') ||
        el.classList.contains('navbox-abovebelow') ||
        el.classList.contains('sidebar-heading') ||
        el.classList.contains('sidebar-title');

      el.dataset.wcBgSanitized = isHeader ? 'elevated' : 'surface';
    }

    if (hasColor) {
      el.dataset.wcTextSanitized = 'true';
    }
  });
}

/**
 * Wrap top-level .wikitable elements in a horizontal scroll container so wide tables
 * never clip columns or overflow mobile viewports while preserving native table layout.
 */
function wrapWideTables(root: ParentNode = document): void {
  const tables: HTMLTableElement[] = [];
  if (root instanceof HTMLTableElement && root.matches('table.wikitable')) {
    tables.push(root);
  }
  root.querySelectorAll<HTMLTableElement>('table.wikitable').forEach((table) => {
    tables.push(table);
  });

  tables.forEach((table) => {
    if (
      table.closest('.wc-table-scroll') ||
      table.closest('.infobox, .infobox_v2, .infobox_v3, .navbox, table.sidebar, .vertical-navbox') ||
      table.parentElement?.closest('table.wikitable')
    ) {
      return;
    }
    const wrapper = document.createElement('div');
    wrapper.className = 'wc-table-scroll';
    table.parentNode?.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });
}

export default defineContentScript({
  matches: ['*://*.wikipedia.org/*'],
  runAt: 'document_start',

  main() {
    let currentSettings: WikiCraftSettings = getSyncCachedSettings();
    let toggleBtn: HTMLButtonElement | null = null;

    function rememberOriginalWikiTheme(root: HTMLElement): void {
      if (root.dataset.wcOrigWikiTheme) return;
      if (root.classList.contains('skin-theme-clientpref-night')) {
        root.dataset.wcOrigWikiTheme = 'night';
      } else if (root.classList.contains('skin-theme-clientpref-os')) {
        root.dataset.wcOrigWikiTheme = 'os';
      } else {
        root.dataset.wcOrigWikiTheme = 'day';
      }
    }

    function syncWikiNativeThemeClasses(root: HTMLElement, resolved: 'light' | 'dark'): void {
      rememberOriginalWikiTheme(root);
      root.classList.remove(
        'skin-theme-clientpref-day',
        'skin-theme-clientpref-night',
        'skin-theme-clientpref-os'
      );
      root.classList.add(
        resolved === 'dark' ? 'skin-theme-clientpref-night' : 'skin-theme-clientpref-day'
      );
    }

    function restoreWikiNativeThemeClasses(root: HTMLElement): void {
      const orig = root.dataset.wcOrigWikiTheme;
      if (!orig) return;
      root.classList.remove(
        'skin-theme-clientpref-day',
        'skin-theme-clientpref-night',
        'skin-theme-clientpref-os'
      );
      root.classList.add(`skin-theme-clientpref-${orig}`);
    }

    function applyToDOM(settings: WikiCraftSettings): void {
      currentSettings = settings;
      setSyncCachedSettings(settings);

      const root = document.documentElement;
      if (settings.enabled) {
        const resolved = resolveThemeMode(settings.themeMode);
        root.setAttribute('data-wikicraft-enabled', 'true');
        root.setAttribute('data-wikicraft-theme', resolved);
        root.setAttribute('data-wikicraft-font', settings.fontFamily);
        root.setAttribute('data-wikicraft-size', settings.fontSize);
        root.setAttribute('data-wikicraft-width', settings.contentWidth);
        root.setAttribute('data-wikicraft-paper', settings.paperTone);
        syncWikiNativeThemeClasses(root, resolved);
      } else {
        root.removeAttribute('data-wikicraft-enabled');
        root.removeAttribute('data-wikicraft-theme');
        root.removeAttribute('data-wikicraft-font');
        root.removeAttribute('data-wikicraft-size');
        root.removeAttribute('data-wikicraft-width');
        root.removeAttribute('data-wikicraft-paper');
        restoreWikiNativeThemeClasses(root);
      }

      updateHeaderToggleUI();
    }

    function updateHeaderToggleUI(): void {
      if (!toggleBtn) return;
      const mode = currentSettings.themeMode;
      const label = getModeLabel(mode);
      const actionLabel = `${getToggleAriaLabel(currentSettings.enabled, mode)} (Alt+Shift+T)`;
      toggleBtn.innerHTML = `${ICONS[mode]}<span>${label}</span>`;
      toggleBtn.title = actionLabel;
      toggleBtn.setAttribute('aria-label', actionLabel);
      toggleBtn.setAttribute('aria-keyshortcuts', 'Alt+Shift+T');
    }

    let toastTimer: number | undefined;
    function showModeToast(mode: ThemeMode): void {
      let toast = document.getElementById('wikicraft-mode-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'wikicraft-mode-toast';
        toast.className = 'wc-mode-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body?.appendChild(toast);
      }
      toast.innerHTML = `${ICONS[mode]}<span>${getModeLabel(mode)}</span>`;
      toast.classList.add('is-visible');
      if (toastTimer) {
        window.clearTimeout(toastTimer);
      }
      toastTimer = window.setTimeout(() => {
        toast?.classList.remove('is-visible');
      }, 1200);
    }

    async function cycleThemeMode(withToast = false): Promise<void> {
      const nextMode = currentSettings.enabled
        ? getNextThemeMode(currentSettings.themeMode)
        : currentSettings.themeMode;
      const nextSettings: WikiCraftSettings = {
        ...currentSettings,
        enabled: true,
        themeMode: nextMode,
      };
      applyToDOM(nextSettings);
      if (withToast) {
        showModeToast(nextMode);
      }
      await saveSettings({ enabled: true, themeMode: nextMode });
    }

    function injectHeaderToggle(): void {
      if (document.getElementById('wikicraft-header-toggle')) return;

      const minervaNav = document.querySelector('.minerva-header .minerva-user-navigation');
      const headerEnd =
        document.querySelector('.vector-header-end .vector-user-links') ||
        document.querySelector('.vector-header-end') ||
        document.querySelector('#p-personal ul') ||
        document.querySelector('#p-personal');

      if (!headerEnd && !minervaNav) return;

      const wrapper = document.createElement('div');
      wrapper.id = 'wikicraft-header-toggle';
      wrapper.className = 'wc-header-toggle-wrapper';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wc-header-toggle-btn';
      btn.addEventListener('click', () => {
        void cycleThemeMode(false);
      });

      wrapper.appendChild(btn);
      if (minervaNav && minervaNav.parentElement) {
        wrapper.classList.add('wc-header-toggle-mobile');
        minervaNav.parentElement.insertBefore(wrapper, minervaNav);
      } else if (headerEnd) {
        headerEnd.prepend(wrapper);
      }
      toggleBtn = btn;
      updateHeaderToggleUI();
    }

    // 1. Apply synchronously at document_start to guarantee zero FOUC
    applyToDOM(currentSettings);

    // 2. Reconcile with chrome.storage.sync asynchronously
    loadSettings()
      .then((saved) => {
        applyToDOM(saved);
      })
      .catch(() => {
        applyToDOM(DEFAULT_SETTINGS);
      });

    // 3. Listen to OS dark mode changes when in 'system' mode
    if (typeof window.matchMedia === 'function') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', () => {
        if (currentSettings.enabled && currentSettings.themeMode === 'system') {
          applyToDOM(currentSettings);
        }
      });
    }

    // 4. Listen to changes triggered from the extension Popup or other Wikipedia tabs
    const storageApi =
      (globalThis as { browser?: { storage?: typeof chrome.storage } }).browser?.storage ??
      (typeof chrome !== 'undefined' ? chrome.storage : undefined);
    if (storageApi?.onChanged) {
      storageApi.onChanged.addListener((changes) => {
        if (changes[STORAGE_KEY]?.newValue) {
          const next = changes[STORAGE_KEY].newValue as WikiCraftSettings;
          applyToDOM(next);
        }
      });
    }

    if (typeof chrome !== 'undefined' && chrome.runtime?.onMessage) {
      chrome.runtime.onMessage.addListener((message: unknown) => {
        const payload = message as { type?: string; settings?: WikiCraftSettings } | null;
        if (payload?.type === 'WIKICRAFT_SETTINGS_UPDATED' && payload.settings) {
          applyToDOM(payload.settings);
        }
      });
    }

    // 4.5. Keyboard shortcut: Alt+Shift+T (Option+Shift+T on macOS) to cycle theme mode
    // Skip when typing inside form controls or VisualEditor contenteditable regions.
    document.addEventListener('keydown', (event: KeyboardEvent) => {
      if (!event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey || event.repeat) {
        return;
      }
      if (event.code !== 'KeyT') return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      void cycleThemeMode(true);
    });

    // 5. Run DOM enhancements when DOM is ready
    const onDomReady = () => {
      if (currentSettings.enabled) {
        syncWikiNativeThemeClasses(
          document.documentElement,
          resolveThemeMode(currentSettings.themeMode)
        );
      }
      injectHeaderToggle();
      sanitizeInlineStyles(document);
      wrapWideTables(document);

      const contentEl = document.getElementById('mw-content-text');
      if (contentEl) {
        const observer = new MutationObserver((mutations) => {
          for (const m of mutations) {
            m.addedNodes.forEach((node) => {
              if (node instanceof HTMLElement) {
                sanitizeInlineStyles(node);
                wrapWideTables(node);
              }
            });
          }
        });
        observer.observe(contentEl, { childList: true, subtree: true });
      }
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', onDomReady, { once: true });
    } else {
      onDomReady();
    }
  },
});
