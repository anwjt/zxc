import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import {
  ChevronLeft,
  Shield,
  Globe,
  Zap,
  Eye,
  Type,
  Home,
  Trash2,
  Info,
} from 'lucide-react-native';
import { useBrowser } from '@/providers/BrowserProvider';
import { DEVICE_PROFILES } from '@/constants/device-profiles';

export default function SettingsScreen() {
  const {
    settings,
    updateSettings,
    clearHistory,
    clearBookmarks,
    clearAllData,
    history,
    bookmarks,
  } = useBrowser();

  const [customHomepage, setCustomHomepage] = useState(settings.homepage);

  const searchEngines = [
    { id: 'google', name: 'Google', url: 'https://www.google.com/search?q=' },
    { id: 'bing', name: 'Bing', url: 'https://www.bing.com/search?q=' },
    { id: 'duckduckgo', name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
    { id: 'brave', name: 'Brave Search', url: 'https://search.brave.com/search?q=' },
  ];

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      `Delete ${history.length} items from history?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearHistory();
            Alert.alert('Done', 'History cleared');
          },
        },
      ]
    );
  };

  const handleClearBookmarks = () => {
    Alert.alert(
      'Clear Bookmarks',
      `Delete ${bookmarks.length} bookmarks?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearBookmarks();
            Alert.alert('Done', 'Bookmarks cleared');
          },
        },
      ]
    );
  };

  const handleClearAllData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all history, bookmarks, and reset settings. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => {
            clearAllData();
            Alert.alert('Done', 'All data cleared');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Globe size={20} color="#007AFF" />
            <Text style={styles.sectionTitle}>General</Text>
          </View>

          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Search Engine</Text>
            <View style={styles.searchEngineButtons}>
              {searchEngines.map((engine) => (
                <TouchableOpacity
                  key={engine.id}
                  style={[
                    styles.searchEngineButton,
                    settings.searchEngine === engine.id && styles.searchEngineButtonActive,
                  ]}
                  onPress={() => updateSettings({ searchEngine: engine.id as any })}
                >
                  <Text
                    style={[
                      styles.searchEngineButtonText,
                      settings.searchEngine === engine.id && styles.searchEngineButtonTextActive,
                    ]}
                  >
                    {engine.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Home size={18} color="#666" />
              <Text style={styles.settingLabel}>Homepage</Text>
            </View>
            <TextInput
              style={styles.input}
              value={customHomepage}
              onChangeText={setCustomHomepage}
              onBlur={() => updateSettings({ homepage: customHomepage })}
              placeholder="https://www.example.com"
              placeholderTextColor="#999"
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
            />
          </View>

          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Default Device Profile</Text>
            <View style={styles.profileButtons}>
              {DEVICE_PROFILES.map((profile, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.profileButton,
                    settings.defaultDeviceProfile === index && styles.profileButtonActive,
                  ]}
                  onPress={() => updateSettings({ defaultDeviceProfile: index })}
                >
                  <Text
                    style={[
                      styles.profileButtonText,
                      settings.defaultDeviceProfile === index && styles.profileButtonTextActive,
                    ]}
                    numberOfLines={1}
                  >
                    {profile.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Shield size={20} color="#FF3B30" />
            <Text style={styles.sectionTitle}>Privacy & Security</Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Block Ads</Text>
              <Switch
                value={settings.blockAds}
                onValueChange={(value) => updateSettings({ blockAds: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
            <Text style={styles.settingDescription}>
              Block advertisements and pop-ups
            </Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Block Trackers</Text>
              <Switch
                value={settings.blockTrackers}
                onValueChange={(value) => updateSettings({ blockTrackers: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
            <Text style={styles.settingDescription}>
              Prevent websites from tracking your activity
            </Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Do Not Track</Text>
              <Switch
                value={settings.doNotTrack}
                onValueChange={(value) => updateSettings({ doNotTrack: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
            <Text style={styles.settingDescription}>
              Send Do Not Track header with requests
            </Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Save History</Text>
              <Switch
                value={settings.saveHistory}
                onValueChange={(value) => updateSettings({ saveHistory: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Clear on Exit</Text>
              <Switch
                value={settings.clearOnExit}
                onValueChange={(value) => updateSettings({ clearOnExit: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
            <Text style={styles.settingDescription}>
              Clear history and cookies when closing app
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Zap size={20} color="#FF9500" />
            <Text style={styles.sectionTitle}>Content</Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>JavaScript</Text>
              <Switch
                value={settings.javascript}
                onValueChange={(value) => updateSettings({ javascript: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Cookies</Text>
              <Switch
                value={settings.cookies}
                onValueChange={(value) => updateSettings({ cookies: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Autoplay Videos</Text>
              <Switch
                value={settings.autoplayVideos}
                onValueChange={(value) => updateSettings({ autoplayVideos: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Reading Mode</Text>
              <Switch
                value={settings.enableReadingMode}
                onValueChange={(value) => updateSettings({ enableReadingMode: value })}
                trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                thumbColor="#fff"
              />
            </View>
            <Text style={styles.settingDescription}>
              Simplified view for reading articles
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Eye size={20} color="#5856D6" />
            <Text style={styles.sectionTitle}>Appearance</Text>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Font Size: {settings.fontSize}px</Text>
            </View>
            <View style={styles.sliderRow}>
              <TouchableOpacity
                style={styles.sliderButton}
                onPress={() => updateSettings({ fontSize: Math.max(12, settings.fontSize - 2) })}
              >
                <Type size={16} color="#007AFF" />
              </TouchableOpacity>
              <View style={styles.sliderBar}>
                <View style={[styles.sliderFill, { width: `${((settings.fontSize - 12) / (24 - 12)) * 100}%` }]} />
              </View>
              <TouchableOpacity
                style={styles.sliderButton}
                onPress={() => updateSettings({ fontSize: Math.min(24, settings.fontSize + 2) })}
              >
                <Type size={24} color="#007AFF" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Page Zoom: {settings.defaultZoom}%</Text>
            </View>
            <View style={styles.sliderRow}>
              <TouchableOpacity
                style={styles.sliderButton}
                onPress={() => updateSettings({ defaultZoom: Math.max(50, settings.defaultZoom - 10) })}
              >
                <Text style={styles.sliderButtonText}>-</Text>
              </TouchableOpacity>
              <View style={styles.sliderBar}>
                <View style={[styles.sliderFill, { width: `${((settings.defaultZoom - 50) / (200 - 50)) * 100}%` }]} />
              </View>
              <TouchableOpacity
                style={styles.sliderButton}
                onPress={() => updateSettings({ defaultZoom: Math.min(200, settings.defaultZoom + 10) })}
              >
                <Text style={styles.sliderButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Trash2 size={20} color="#FF3B30" />
            <Text style={styles.sectionTitle}>Data Management</Text>
          </View>

          <TouchableOpacity style={styles.dangerButton} onPress={handleClearHistory}>
            <Text style={styles.dangerButtonText}>Clear History ({history.length})</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dangerButton} onPress={handleClearBookmarks}>
            <Text style={styles.dangerButtonText}>Clear Bookmarks ({bookmarks.length})</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dangerButton} onPress={handleClearAllData}>
            <Text style={styles.dangerButtonText}>Clear All Data</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Info size={16} color="#999" />
          <Text style={styles.footerText}>Desktop Browser Simulator v1.0</Text>
          <Text style={styles.footerSubtext}>
            Advanced device spoofing with anti-detection
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 0.5,
    borderBottomColor: '#C6C6C8',
  },
  backButton: {
    padding: 4,
    width: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#000',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 16,
    backgroundColor: '#F9F9F9',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#000',
  },
  settingItem: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  settingLabel: {
    fontSize: 15,
    color: '#000',
    flex: 1,
  },
  settingDescription: {
    fontSize: 13,
    color: '#666',
    marginTop: 6,
  },
  input: {
    marginTop: 10,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#000',
  },
  searchEngineButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  searchEngineButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchEngineButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  searchEngineButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500' as const,
  },
  searchEngineButtonTextActive: {
    color: '#fff',
  },
  profileButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  profileButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexBasis: '48%',
  },
  profileButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  profileButtonText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500' as const,
    textAlign: 'center',
  },
  profileButtonTextActive: {
    color: '#fff',
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 10,
  },
  sliderButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderButtonText: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#007AFF',
  },
  sliderBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
  dangerButton: {
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  dangerButtonText: {
    fontSize: 15,
    color: '#FF3B30',
    textAlign: 'center',
    fontWeight: '500' as const,
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    gap: 6,
  },
  footerText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500' as const,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#BBB',
  },
});
