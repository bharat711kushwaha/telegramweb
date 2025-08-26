// Telegram Web App Types
interface TelegramWebApp {
  ready(): void;
  expand(): void;
  close(): void;
  sendData(data: string): void;
  initDataUnsafe?: {
    user?: TelegramUser;
    [key: string]: any;
  };
  MainButton: {
    setText(text: string): void;
    onClick(callback: () => void): void;
    show(): void;
    hide(): void;
  };
  BackButton: {
    show(): void;
    hide(): void;
    onClick(callback: () => void): void;
  };
  HapticFeedback: {
    impactOccurred(style: 'light' | 'medium' | 'heavy'): void;
    selectionChanged(): void;
    notificationOccurred(type: 'error' | 'success' | 'warning'): void;
  };
  themeParams: {
    bg_color?: string;
    text_color?: string;
    hint_color?: string;
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
    secondary_bg_color?: string;
    [key: string]: string | undefined;
  };
  backgroundColor: string;
  textColor: string;
  colorScheme: 'light' | 'dark';
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
}

interface TelegramUser {
  id: number;
  is_bot?: boolean;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  photo_url?: string;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

// Initialize Telegram Web App
const init = (): TelegramWebApp | null => {
  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.ready();
    window.Telegram.WebApp.expand();
    return window.Telegram.WebApp;
  }
  return null;
};

// Get current user info
const getUser = (): TelegramUser | null => {
  if (window.Telegram && window.Telegram.WebApp) {
    return window.Telegram.WebApp.initDataUnsafe?.user || null;
  }
  return null;
};

// Set main button
const setMainButton = (text: string, callback: () => void): void => {
  if (window.Telegram && window.Telegram.WebApp) {
    const mainButton = window.Telegram.WebApp.MainButton;
    mainButton.setText(text);
    mainButton.onClick(callback);
    mainButton.show();
  }
};

// Hide main button
const hideMainButton = (): void => {
  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.MainButton.hide();
  }
};

// Haptic feedback
const hapticFeedback = (style: 'light' | 'medium' | 'heavy' = 'medium'): void => {
  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.HapticFeedback.impactOccurred(style);
  }
};

// Get theme params
const getThemeParams = () => {
  if (window.Telegram && window.Telegram.WebApp) {
    return window.Telegram.WebApp.themeParams;
  }
  return null;
};

// Close web app
const close = (): void => {
  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.close();
  }
};

// Send data back to bot
const sendData = (data: Record<string, any>): void => {
  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.sendData(JSON.stringify(data));
  }
};

// Check if running in Telegram
const isTelegramWebApp = (): boolean => {
  return !!(window.Telegram && window.Telegram.WebApp);
};

// Get viewport info
const getViewportInfo = () => {
  if (window.Telegram && window.Telegram.WebApp) {
    const webApp = window.Telegram.WebApp;
    return {
      height: webApp.viewportHeight,
      stableHeight: webApp.viewportStableHeight,
      isExpanded: webApp.isExpanded
    };
  }
  return null;
};

// Export all functions as default object
const telegramUtils = {
  init,
  getUser,
  setMainButton,
  hideMainButton,
  hapticFeedback,
  getThemeParams,
  close,
  sendData,
  isTelegramWebApp,
  getViewportInfo
};

export default telegramUtils;
export type { TelegramUser, TelegramWebApp };