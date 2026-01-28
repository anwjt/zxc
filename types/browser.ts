export interface Tab {
    id: string;
    url: string;
    title: string;
    isPrivate?: boolean;
    favicon?: string;
  }
  
  export interface Bookmark {
    id: string;
    url: string;
    title: string;
    createdAt: number;
    folder?: string;
  }
  
  export interface HistoryItem {
    id: string;
    url: string;
    title: string;
    visitedAt: number;
  }
  
  export interface BrowserSettings {
    searchEngine: 'google' | 'bing' | 'duckduckgo' | 'brave';
    defaultDeviceProfile: number;
    blockAds: boolean;
    blockTrackers: boolean;
    doNotTrack: boolean;
    javascript: boolean;
    cookies: boolean;
    autoplayVideos: boolean;
    saveHistory: boolean;
    savePasswords: boolean;
    autofill: boolean;
    darkMode: boolean;
    fontSize: number;
    defaultZoom: number;
    homepage: string;
    openLinksInNewTab: boolean;
    showFavicons: boolean;
    enableReadingMode: boolean;
    clearOnExit: boolean;
  }
  
  export const DEFAULT_SETTINGS: BrowserSettings = {
    searchEngine: 'google',
    defaultDeviceProfile: 0,
    blockAds: false,
    blockTrackers: true,
    doNotTrack: true,
    javascript: true,
    cookies: true,
    autoplayVideos: false,
    saveHistory: true,
    savePasswords: false,
    autofill: false,
    darkMode: false,
    fontSize: 16,
    defaultZoom: 100,
    homepage: 'https://www.google.com',
    openLinksInNewTab: true,
    showFavicons: true,
    enableReadingMode: true,
    clearOnExit: false,
  };
  