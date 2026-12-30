import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gamelog.app',
  appName: 'Gamelog',
  webDir: 'dist',
  backgroundColor: '#0B0F0D',
  server: {
    androidScheme: 'https',
  },
};

export default config;
