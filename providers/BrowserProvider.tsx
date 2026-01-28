import { useState, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { BrowserSettings, DEFAULT_SETTINGS, Bookmark, HistoryItem } from '@/types/browser';

const SETTINGS_KEY = '@browser_settings';
const BOOKMARKS_KEY = '@browser_bookmarks';
const HISTORY_KEY = '@browser_history';

export const [BrowserProvider, useBrowser] = createContextHook(() => {
  const [settings, setSettings] = useState<BrowserSettings>(DEFAULT_SETTINGS);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [settingsData, bookmarksData, historyData] = await Promise.all([
        AsyncStorage.getItem(SETTINGS_KEY),
        AsyncStorage.getItem(BOOKMARKS_KEY),
        AsyncStorage.getItem(HISTORY_KEY),
      ]);

      if (settingsData) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(settingsData) });
      }
      if (bookmarksData) {
        setBookmarks(JSON.parse(bookmarksData));
      }
      if (historyData) {
        setHistory(JSON.parse(historyData));
      }
    } catch (error) {
      console.log('Error loading browser data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSettings = async (newSettings: Partial<BrowserSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
  };

  const addBookmark = async (url: string, title: string, folder?: string) => {
    const bookmark: Bookmark = {
      id: Date.now().toString(),
      url,
      title,
      createdAt: Date.now(),
      folder,
    };
    const updated = [bookmark, ...bookmarks];
    setBookmarks(updated);
    await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  };

  const removeBookmark = async (id: string) => {
    const updated = bookmarks.filter(b => b.id !== id);
    setBookmarks(updated);
    await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  };

  const isBookmarked = (url: string) => {
    return bookmarks.some(b => b.url === url);
  };

  const addToHistory = async (url: string, title: string) => {
    if (!settings.saveHistory) return;

    const item: HistoryItem = {
      id: Date.now().toString(),
      url,
      title,
      visitedAt: Date.now(),
    };
    const updated = [item, ...history.slice(0, 999)];
    setHistory(updated);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  };

  const clearHistory = async () => {
    setHistory([]);
    await AsyncStorage.removeItem(HISTORY_KEY);
  };

  const clearBookmarks = async () => {
    setBookmarks([]);
    await AsyncStorage.removeItem(BOOKMARKS_KEY);
  };

  const clearAllData = async () => {
    await Promise.all([
      clearHistory(),
      clearBookmarks(),
      AsyncStorage.removeItem(SETTINGS_KEY),
    ]);
    setSettings(DEFAULT_SETTINGS);
  };

  const searchHistory = (query: string) => {
    return history.filter(
      item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.url.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    settings,
    updateSettings,
    bookmarks,
    addBookmark,
    removeBookmark,
    isBookmarked,
    history,
    addToHistory,
    clearHistory,
    clearBookmarks,
    clearAllData,
    searchHistory,
    isLoading,
  };
});
