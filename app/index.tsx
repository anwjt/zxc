import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  Share,
  Modal,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Monitor,
  X,
  Plus,
  Menu,
  Bookmark,
  BookmarkCheck,
  Star,
  Clock,
  Settings,
  Share2,
  Search,
  Lock,
  Home,
} from 'lucide-react-native';
import { DEVICE_PROFILES } from '@/constants/device-profiles';
import { useBrowser } from '@/providers/BrowserProvider';
import { Tab } from '@/types/browser';
import { AD_BLOCK_CSS, AD_BLOCK_PATTERNS, TRACKER_PATTERNS } from '@/constants/ad-filters';

const DEVICE_SPOOF_SCRIPT = (profile: typeof DEVICE_PROFILES[0], settings: any) => `
(function() {
  const profile = ${JSON.stringify(profile)};
  const settings = ${JSON.stringify(settings)};
  
  Object.defineProperty(navigator, 'userAgent', {
    get: () => profile.userAgent,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'platform', {
    get: () => profile.platform,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'vendor', {
    get: () => profile.vendor,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'maxTouchPoints', {
    get: () => 0,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'hardwareConcurrency', {
    get: () => 8,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'deviceMemory', {
    get: () => 8,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'doNotTrack', {
    get: () => settings.doNotTrack ? '1' : null,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'appVersion', {
    get: () => profile.userAgent.split('Mozilla/')[1],
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'webdriver', {
    get: () => undefined,
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'languages', {
    get: () => ['en-US', 'en'],
    configurable: false,
    enumerable: true
  });
  
  Object.defineProperty(navigator, 'language', {
    get: () => 'en-US',
    configurable: false,
    enumerable: true
  });
  
  if (window.screen) {
    Object.defineProperty(screen, 'width', {
      get: () => profile.screenWidth,
      configurable: false
    });
    
    Object.defineProperty(screen, 'height', {
      get: () => profile.screenHeight,
      configurable: false
    });
    
    Object.defineProperty(screen, 'availWidth', {
      get: () => profile.screenWidth,
      configurable: false
    });
    
    Object.defineProperty(screen, 'availHeight', {
      get: () => profile.screenHeight - 100,
      configurable: false
    });
    
    Object.defineProperty(screen, 'colorDepth', {
      get: () => 24,
      configurable: false
    });
    
    Object.defineProperty(screen, 'pixelDepth', {
      get: () => 24,
      configurable: false
    });
    
    if (screen.orientation) {
      Object.defineProperty(screen.orientation, 'type', {
        get: () => 'landscape-primary',
        configurable: false
      });
      Object.defineProperty(screen.orientation, 'angle', {
        get: () => 0,
        configurable: false
      });
    }
  }
  
  Object.defineProperty(window, 'innerWidth', {
    get: () => profile.screenWidth,
    configurable: false
  });
  
  Object.defineProperty(window, 'innerHeight', {
    get: () => profile.screenHeight,
    configurable: false
  });
  
  Object.defineProperty(window, 'outerWidth', {
    get: () => profile.screenWidth,
    configurable: false
  });
  
  Object.defineProperty(window, 'outerHeight', {
    get: () => profile.screenHeight,
    configurable: false
  });
  
  delete window.ontouchstart;
  delete document.ontouchstart;
  
  const touchEvents = ['touchstart', 'touchend', 'touchmove', 'touchcancel'];
  const originalAddEventListener = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function(type, listener, options) {
    if (touchEvents.includes(type)) {
      return;
    }
    return originalAddEventListener.call(this, type, listener, options);
  };
  
  if (window.matchMedia) {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = function(query) {
      if (query.includes('hover')) {
        return { matches: true, media: query, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {} };
      }
      if (query.includes('pointer') && query.includes('coarse')) {
        return { matches: false, media: query, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {} };
      }
      if (query.includes('pointer') && query.includes('fine')) {
        return { matches: true, media: query, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {} };
      }
      return originalMatchMedia.call(this, query);
    };
  }
  
  if (window.chrome === undefined && profile.vendor === 'Google Inc.') {
    window.chrome = {
      runtime: {},
      loadTimes: function() {},
      csi: function() {},
      app: {}
    };
  }
  
  const getParameter = WebGLRenderingContext.prototype.getParameter;
  WebGLRenderingContext.prototype.getParameter = function(parameter) {
    if (parameter === 37445) {
      return 'Intel Inc.';
    }
    if (parameter === 37446) {
      return 'Intel Iris OpenGL Engine';
    }
    return getParameter.call(this, parameter);
  };
  
  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
    get: function() {
      return this.clientHeight || 0;
    }
  });
  
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
    get: function() {
      return this.clientWidth || 0;
    }
  });
  
  const originalOpen = window.open;
  window.open = function(url, target, features) {
    if (!url) return null;
    if (settings.openLinksInNewTab) {
      window.ReactNativeWebView?.postMessage(JSON.stringify({ type: 'newTab', url: url }));
      return null;
    }
    window.location.href = url;
    return null;
  };
  
  if (settings.blockAds) {
    const style = document.createElement('style');
    style.textContent = \`${AD_BLOCK_CSS}\`;
    document.head.appendChild(style);
    
    const adPatterns = ${JSON.stringify(AD_BLOCK_PATTERNS)};
    const originalFetch = window.fetch;
    window.fetch = function(...args) {
      const url = args[0];
      if (typeof url === 'string' && adPatterns.some(pattern => url.includes(pattern))) {
        return Promise.reject(new Error('Blocked by ad filter'));
      }
      return originalFetch.apply(this, args);
    };
  }
  
  if (settings.blockTrackers) {
    const trackerPatterns = ${JSON.stringify(TRACKER_PATTERNS)};
    const originalXHR = window.XMLHttpRequest.prototype.open;
    window.XMLHttpRequest.prototype.open = function(method, url) {
      if (typeof url === 'string' && trackerPatterns.some(pattern => url.toLowerCase().includes(pattern))) {
        return;
      }
      return originalXHR.apply(this, arguments);
    };
  }
  
  if (settings.fontSize !== 16) {
    document.documentElement.style.fontSize = settings.fontSize + 'px';
  }
  
  console.log('🚀 Desktop Mode:', profile.name);
  console.log('🛡️ Protections:', {
    adBlock: settings.blockAds,
    trackerBlock: settings.blockTrackers,
    doNotTrack: settings.doNotTrack
  });
})();
`;

export default function BrowserScreen() {
  const { settings, bookmarks, addBookmark, removeBookmark, isBookmarked, addToHistory } = useBrowser();
  const webViewRefs = useRef<{ [key: string]: WebView | null }>({});
  const [tabs, setTabs] = useState<Tab[]>([
    { id: '1', url: settings.homepage, title: 'Home', isPrivate: false }
  ]);
  const [activeTabId, setActiveTabId] = useState('1');
  const [url, setUrl] = useState(settings.homepage);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [profileIndex, setProfileIndex] = useState(settings.defaultDeviceProfile);

  const currentProfile = DEVICE_PROFILES[profileIndex];
  const activeTab = tabs.find(tab => tab.id === activeTabId);
  const currentWebViewRef = webViewRefs.current[activeTabId];
  const bookmarked = isBookmarked(url);

  useEffect(() => {
    setProfileIndex(settings.defaultDeviceProfile);
  }, [settings.defaultDeviceProfile]);

  const getSearchUrl = (query: string) => {
    const engines = {
      google: 'https://www.google.com/search?q=',
      bing: 'https://www.bing.com/search?q=',
      duckduckgo: 'https://duckduckgo.com/?q=',
      brave: 'https://search.brave.com/search?q=',
    };
    return engines[settings.searchEngine] + encodeURIComponent(query);
  };

  const handleNavigate = () => {
    let finalUrl = url.trim();
    
    if (!finalUrl) {
      return;
    }
    
    if (!finalUrl.match(/^https?:\/\//i)) {
      if (finalUrl.includes('.') && !finalUrl.includes(' ')) {
        finalUrl = 'https://' + finalUrl;
      } else {
        finalUrl = getSearchUrl(finalUrl);
      }
    }
    
    setTabs(prevTabs => 
      prevTabs.map(tab => 
        tab.id === activeTabId ? { ...tab, url: finalUrl } : tab
      )
    );
  };

  const handleNewTab = (initialUrl?: string, isPrivate?: boolean) => {
    const newTabId = Date.now().toString();
    const newTab: Tab = {
      id: newTabId,
      url: initialUrl || settings.homepage,
      title: 'New Tab',
      isPrivate: isPrivate || false,
    };
    setTabs(prevTabs => [...prevTabs, newTab]);
    setActiveTabId(newTabId);
    setUrl(newTab.url);
    setShowMenu(false);
  };

  const handleCloseTab = (tabId: string) => {
    if (tabs.length === 1) {
      return;
    }
    
    const tabIndex = tabs.findIndex(tab => tab.id === tabId);
    const newTabs = tabs.filter(tab => tab.id !== tabId);
    setTabs(newTabs);
    
    delete webViewRefs.current[tabId];
    
    if (activeTabId === tabId) {
      const newActiveTab = newTabs[Math.max(0, tabIndex - 1)];
      setActiveTabId(newActiveTab.id);
      setUrl(newActiveTab.url);
    }
  };

  const handleSwitchTab = (tabId: string) => {
    setActiveTabId(tabId);
    const tab = tabs.find(t => t.id === tabId);
    if (tab) {
      setUrl(tab.url);
    }
  };

  const handleGoBack = () => {
    currentWebViewRef?.goBack();
  };

  const handleGoForward = () => {
    currentWebViewRef?.goForward();
  };

  const handleRefresh = () => {
    currentWebViewRef?.reload();
  };

  const handleGoHome = () => {
    setUrl(settings.homepage);
    setTabs(prevTabs => 
      prevTabs.map(tab => 
        tab.id === activeTabId ? { ...tab, url: settings.homepage } : tab
      )
    );
  };

  const handleClearUrl = () => {
    setUrl('');
  };

  const cycleProfile = () => {
    const nextIndex = (profileIndex + 1) % DEVICE_PROFILES.length;
    setProfileIndex(nextIndex);
    Alert.alert(
      'Device Profile Changed',
      `Now using: ${DEVICE_PROFILES[nextIndex].name}\n\nRefresh the page to apply changes.`,
      [
        { text: 'OK' },
        { text: 'Refresh Now', onPress: () => currentWebViewRef?.reload() },
      ]
    );
  };

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(bookmarks.find(b => b.url === url)?.id || '');
      Alert.alert('Removed', 'Bookmark removed');
    } else {
      addBookmark(url, activeTab?.title || 'Untitled');
      Alert.alert('Saved', 'Bookmark added');
    }
    setShowMenu(false);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${activeTab?.title || 'Check this out'}\n${url}`,
        url: url,
      });
    } catch (error) {
      console.log('Share error:', error);
    }
    setShowMenu(false);
  };

  const handleFindInPage = () => {
    Alert.prompt(
      'Find in Page',
      'Enter search term',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Search',
          onPress: (text?: string) => {
            if (text) {
              currentWebViewRef?.injectJavaScript(`
                window.find('${text}');
              `);
            }
          },
        },
      ],
      'plain-text'
    );
    setShowMenu(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.topBar}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.tabBar}
          contentContainerStyle={styles.tabBarContent}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                tab.id === activeTabId && styles.activeTab,
                tab.isPrivate && styles.privateTab,
              ]}
              onPress={() => handleSwitchTab(tab.id)}
            >
              <Text 
                style={[
                  styles.tabText,
                  tab.id === activeTabId && styles.activeTabText,
                  tab.isPrivate && styles.privateTabText,
                ]}
                numberOfLines={1}
              >
                {tab.isPrivate ? '🔒 ' : ''}{tab.title}
              </Text>
              {tabs.length > 1 && (
                <TouchableOpacity
                  onPress={() => handleCloseTab(tab.id)}
                  style={styles.closeTabButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <X size={14} color={tab.id === activeTabId ? '#007AFF' : '#8E8E93'} />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={styles.newTabButton}
            onPress={() => handleNewTab()}
          >
            <Plus size={20} color="#007AFF" />
          </TouchableOpacity>
        </ScrollView>
        
        <View style={styles.controlsRow}>
          <View style={styles.navControls}>
            <TouchableOpacity
              style={[styles.navButton, !canGoBack && styles.navButtonDisabled]}
              onPress={handleGoBack}
              disabled={!canGoBack}
            >
              <ArrowLeft size={20} color={canGoBack ? '#007AFF' : '#C7C7CC'} />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.navButton, !canGoForward && styles.navButtonDisabled]}
              onPress={handleGoForward}
              disabled={!canGoForward}
            >
              <ArrowRight size={20} color={canGoForward ? '#007AFF' : '#C7C7CC'} />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.navButton} onPress={handleRefresh}>
              <RefreshCw size={20} color="#007AFF" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.navButton} onPress={handleGoHome}>
              <Home size={20} color="#007AFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.rightControls}>
            <TouchableOpacity 
              style={[styles.profileButton, { opacity: profileIndex !== settings.defaultDeviceProfile ? 0.6 : 1 }]} 
              onPress={cycleProfile}
            >
              <Monitor size={18} color="#007AFF" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuButton} 
              onPress={() => setShowMenu(true)}
            >
              <Menu size={20} color="#007AFF" />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            value={url}
            onChangeText={setUrl}
            onSubmitEditing={handleNavigate}
            placeholder="Search or enter website"
            placeholderTextColor="#8E8E93"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="go"
            keyboardType="url"
          />
          {url.length > 0 && (
            <TouchableOpacity onPress={handleClearUrl} style={styles.clearButton}>
              <X size={16} color="#8E8E93" />
            </TouchableOpacity>
          )}
          {loading && (
            <ActivityIndicator size="small" color="#007AFF" style={styles.loader} />
          )}
        </View>

        {(settings.blockAds || settings.blockTrackers || settings.doNotTrack) && (
          <View style={styles.protectionBar}>
            {settings.blockAds && (
              <View style={styles.protectionBadge}>
                <Text style={styles.protectionText}>🛡️ Ads Blocked</Text>
              </View>
            )}
            {settings.blockTrackers && (
              <View style={styles.protectionBadge}>
                <Text style={styles.protectionText}>👁️ Trackers Blocked</Text>
              </View>
            )}
            {settings.doNotTrack && (
              <View style={styles.protectionBadge}>
                <Text style={styles.protectionText}>🔒 DNT Enabled</Text>
              </View>
            )}
            <View style={styles.protectionBadge}>
              <Text style={styles.protectionText}>💻 {currentProfile.name}</Text>
            </View>
          </View>
        )}
      </View>

      {tabs.map((tab) => (
        <WebView
          key={tab.id}
          ref={(ref) => {
            if (ref) {
              webViewRefs.current[tab.id] = ref;
            }
          }}
          source={{ uri: tab.url }}
          style={[styles.webview, tab.id !== activeTabId && styles.hiddenWebview]}
          userAgent={currentProfile.userAgent}
          injectedJavaScriptBeforeContentLoaded={DEVICE_SPOOF_SCRIPT(currentProfile, settings)}
          onNavigationStateChange={(navState) => {
            if (tab.id === activeTabId) {
              setCanGoBack(navState.canGoBack);
              setCanGoForward(navState.canGoForward);
              setUrl(navState.url);
              
              setTabs(prevTabs => 
                prevTabs.map(t => 
                  t.id === tab.id 
                    ? { ...t, url: navState.url, title: navState.title || 'Loading...' } 
                    : t
                )
              );

              if (!tab.isPrivate && navState.title) {
                addToHistory(navState.url, navState.title);
              }
            }
          }}
          onLoadStart={() => {
            if (tab.id === activeTabId) {
              setLoading(true);
            }
          }}
          onLoadEnd={() => {
            if (tab.id === activeTabId) {
              setLoading(false);
            }
          }}
          onMessage={(event) => {
            try {
              const data = JSON.parse(event.nativeEvent.data);
              if (data.type === 'newTab' && data.url) {
                handleNewTab(data.url);
              }
            } catch (e) {
              console.log('WebView message error:', e);
            }
          }}
          allowsBackForwardNavigationGestures
          javaScriptEnabled={settings.javascript}
          domStorageEnabled
          startInLoadingState
          scalesPageToFit
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={!settings.autoplayVideos}
          sharedCookiesEnabled={settings.cookies}
          thirdPartyCookiesEnabled={settings.cookies}
          cacheEnabled={!tab.isPrivate}
          incognito={tab.isPrivate}
        />
      ))}

      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1}
          onPress={() => setShowMenu(false)}
        >
          <View style={styles.menuModal}>
            <TouchableOpacity style={styles.menuItem} onPress={handleBookmark}>
              {bookmarked ? <BookmarkCheck size={22} color="#FF9500" /> : <Bookmark size={22} color="#007AFF" />}
              <Text style={styles.menuItemText}>
                {bookmarked ? 'Remove Bookmark' : 'Add Bookmark'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => {
                setShowMenu(false);
                router.push('/bookmarks');
              }}
            >
              <Star size={22} color="#007AFF" />
              <Text style={styles.menuItemText}>Bookmarks</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => {
                setShowMenu(false);
                router.push('/history');
              }}
            >
              <Clock size={22} color="#007AFF" />
              <Text style={styles.menuItemText}>History</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity style={styles.menuItem} onPress={handleShare}>
              <Share2 size={22} color="#007AFF" />
              <Text style={styles.menuItemText}>Share Page</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => {
                setShowMenu(false);
                handleNewTab(undefined, true);
              }}
            >
              <Lock size={22} color="#5856D6" />
              <Text style={styles.menuItemText}>New Private Tab</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handleFindInPage}>
              <Search size={22} color="#007AFF" />
              <Text style={styles.menuItemText}>Find in Page</Text>
            </TouchableOpacity>

            <View style={styles.menuDivider} />

            <TouchableOpacity 
              style={styles.menuItem} 
              onPress={() => {
                setShowMenu(false);
                router.push('/settings');
              }}
            >
              <Settings size={22} color="#8E8E93" />
              <Text style={styles.menuItemText}>Settings</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  topBar: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#C6C6C8',
  },
  tabBar: {
    maxHeight: 36,
    marginBottom: 8,
  },
  tabBarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    maxWidth: 150,
    gap: 6,
  },
  activeTab: {
    backgroundColor: '#E8F4FF',
  },
  privateTab: {
    backgroundColor: '#F0EEFF',
  },
  tabText: {
    fontSize: 13,
    color: '#8E8E93',
    flex: 1,
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600' as const,
  },
  privateTabText: {
    color: '#5856D6',
  },
  closeTabButton: {
    padding: 2,
  },
  newTabButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  navControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rightControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  profileButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8F4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 36,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#000000',
    paddingVertical: 8,
  },
  clearButton: {
    padding: 4,
    marginLeft: 4,
  },
  loader: {
    marginLeft: 8,
  },
  protectionBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingBottom: 4,
  },
  protectionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: '#E8F4FF',
  },
  protectionText: {
    fontSize: 11,
    color: '#007AFF',
    fontWeight: '600' as const,
  },
  webview: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  hiddenWebview: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    opacity: 0,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  menuModal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingBottom: 34,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 16,
  },
  menuItemText: {
    fontSize: 17,
    color: '#000',
  },
  menuDivider: {
    height: 0.5,
    backgroundColor: '#C6C6C8',
    marginVertical: 8,
  },
});
