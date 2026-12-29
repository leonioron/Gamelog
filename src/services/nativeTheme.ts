import { Capacitor, registerPlugin } from '@capacitor/core';

interface SystemThemePlugin {
  setBarColor(options: { color: string; isDark?: boolean }): Promise<void>;
}

const SystemTheme = registerPlugin<SystemThemePlugin>('SystemTheme');

export function syncNativeSystemBarColor(color: string, isDark: boolean = false): void {
  if (!Capacitor.isNativePlatform()) return;
  try {
    void SystemTheme.setBarColor({ color, isDark }).catch(() => {
      // Ignore safely if plugin is unavailable
    });
  } catch {
    // Ignore safely
  }
}
