import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { ChevronLeft, Bookmark, Trash2, ExternalLink } from 'lucide-react-native';
import { useBrowser } from '@/providers/BrowserProvider';

export default function BookmarksScreen() {
  const { bookmarks, removeBookmark } = useBrowser();

  const handleDelete = (id: string, title: string) => {
    Alert.alert('Delete Bookmark', `Remove "${title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => removeBookmark(id),
      },
    ]);
  };

  const handleOpen = (url: string) => {
    router.back();
    router.setParams({ openUrl: url });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bookmarks</Text>
        <View style={styles.placeholder} />
      </View>

      {bookmarks.length === 0 ? (
        <View style={styles.emptyState}>
          <Bookmark size={64} color="#CCC" />
          <Text style={styles.emptyTitle}>No Bookmarks</Text>
          <Text style={styles.emptyText}>
            Bookmark pages to access them quickly later
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.bookmarkItem}>
              <TouchableOpacity
                style={styles.bookmarkContent}
                onPress={() => handleOpen(item.url)}
              >
                <View style={styles.iconContainer}>
                  <ExternalLink size={20} color="#007AFF" />
                </View>
                <View style={styles.bookmarkInfo}>
                  <Text style={styles.bookmarkTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.bookmarkUrl} numberOfLines={1}>
                    {item.url}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id, item.title)}
              >
                <Trash2 size={18} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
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
  list: {
    padding: 16,
  },
  bookmarkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  bookmarkContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkInfo: {
    flex: 1,
  },
  bookmarkTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#000',
    marginBottom: 4,
  },
  bookmarkUrl: {
    fontSize: 13,
    color: '#666',
  },
  deleteButton: {
    padding: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: '#000',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
  },
});
