import { Capacitor, registerPlugin } from '@capacitor/core';

interface SystemThemePlugin {
  setBarColor(options: { color: string }): Promise<void>;
}

const SystemTheme = registerPlugin<SystemThemePlugin>('SystemTheme');

export function syncNativeSystemBarColor(color: string): void {
  if (!Capacitor.isNativePlatform()) return;
  try {
    void SystemTheme.setBarColor({ color }).catch(() => {
      // Ignore safely if plugin is unavailable
    });
  } catch {
    // Ignore safely
  }
}
