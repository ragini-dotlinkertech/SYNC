import { create } from 'zustand';

export type AccentColor = 'teal' | 'emerald' | 'slate' | 'sky' | 'indigo';

const THEME_STORAGE_KEY = 'synk-lab-theme';

function getInitialDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

function applyDarkMode(darkMode: boolean) {
  document.documentElement.classList.toggle('dark', darkMode);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
  } catch {
    // localStorage unavailable (e.g. private browsing) — theme just won't persist.
  }
}

interface ThemeState {
  accentColor: AccentColor;
  darkMode: boolean;
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  autoSaveIntervalSeconds: number;
  soundAlertsEnabled: boolean;
  setAccentColor: (color: AccentColor) => void;
  toggleDarkMode: () => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileSidebarOpen: (open: boolean) => void;
  toggleMobileSidebar: () => void;
  setAutoSaveIntervalSeconds: (seconds: number) => void;
  toggleSoundAlerts: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  accentColor: 'teal',
  darkMode: getInitialDarkMode(),
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  autoSaveIntervalSeconds: 30,
  soundAlertsEnabled: true,

  setAccentColor: (color) => set({ accentColor: color }),
  toggleDarkMode: () =>
    set((state) => {
      const next = !state.darkMode;
      applyDarkMode(next);
      return { darkMode: next };
    }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
  toggleMobileSidebar: () => set((state) => ({ mobileSidebarOpen: !state.mobileSidebarOpen })),
  setAutoSaveIntervalSeconds: (seconds) => set({ autoSaveIntervalSeconds: seconds }),
  toggleSoundAlerts: () => set((state) => ({ soundAlertsEnabled: !state.soundAlertsEnabled })),
}));
