import type { CapacitorConfig } from '@capacitor/cli';
import { KeyboardResize } from '@capacitor/keyboard';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'Schmedien',
  webDir: 'www',
  plugins: {
    Keyboard: {
      resize: KeyboardResize.Body, // Adjusts the body to resize when the keyboard is shown
    },
  },
};

export default config;
