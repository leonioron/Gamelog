import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gamelog.app',
  appName: 'Gamelog',
  webDir: 'dist',
  backgroundColor: '#EFE7A3',
  server: {
    androidScheme: 'https',
  },
};

export default config;
