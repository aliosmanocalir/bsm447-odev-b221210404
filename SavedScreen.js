import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';
import { formatTimeAgo } from '../utils/timeAgo';
import { theme } from '../theme';

export default function SavedScreen({ navigation }) {
  const { savedArticles, toggleSave } = useSaved();

  if (savedArticles.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconCircle}>
          <Ionicons
            name="bookmark-outline"
            size={42}
            color={theme.colors.primary}
          />
        </View>
        <Text style={styles.emptyTitle}>Henüz kaydedilen haber yok</Text>
        <Text style={styles.emptySubtitle}>
          Beğendiğiniz Mars haberlerini detay ekranından kaydedip internetiniz
          olmasa bile burada görebilirsiniz.
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => navigation.navigate('Detay', { article: item })}
    >
      <Image source={{ uri: item.image_url }} style={styles.thumbnail} />
      <View style={styles.info}>
        <Text style={styles.newsSite}>{item.news_site}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.timeText}>{formatTimeAgo(item.published_at)}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => toggleSave(item)}
      >
        <Ionicons name="trash-outline" size={18} color={theme.colors.danger} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={savedArticles}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  listContent: {
    padding: 12,
    paddingBottom: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    backgroundColor: theme.colors.bg,
  },
  emptyIconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: theme.colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  thumbnail: {
    width: 78,
    height: 78,
    borderRadius: 10,
    backgroundColor: theme.colors.surfaceLight,
  },
  info: {
    flex: 1,
    marginHorizontal: 12,
  },
  newsSite: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.primary,
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
    lineHeight: 19,
    marginBottom: 5,
  },
  timeText: {
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  deleteBtn: {
    backgroundColor: theme.colors.dangerSoft,
    padding: 9,
    borderRadius: 10,
  },
});