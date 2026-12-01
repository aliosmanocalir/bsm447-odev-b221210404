import React from 'react';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';
import { formatTimeAgo } from '../utils/timeAgo';
import { theme } from '../theme';

export default function NewsDetailScreen({ route }) {
  const { article } = route.params;
  const { isSaved, toggleSave } = useSaved();

  const saved = isSaved(article.id);

  const handleOpenUrl = async () => {
    if (!article.url) {
      Alert.alert('Hata', 'Bu haber için bağlantı bulunamadı.');
      return;
    }
    try {
      await Linking.openURL(article.url);
    } catch (err) {
      Alert.alert('Hata', 'Haber bağlantısı açılamadı.');
    }
  };

  const formattedDate = article.published_at
    ? new Date(article.published_at).toLocaleString('tr-TR')
    : '';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: article.image_url }} style={styles.image} />

      <View style={styles.body}>
        <View style={styles.metaRow}>
          <View style={styles.sitePill}>
            <Text style={styles.newsSite}>{article.news_site}</Text>
          </View>
          <View style={styles.timeRow}>
            <Ionicons
              name="time-outline"
              size={14}
              color={theme.colors.textMuted}
            />
            <Text style={styles.timeText}>
              {formatTimeAgo(article.published_at)}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>{article.title}</Text>

        {formattedDate ? (
          <Text style={styles.exactDate}>Yayın tarihi: {formattedDate}</Text>
        ) : null}

        <View style={styles.divider} />

        <Text style={styles.summary}>
          {article.summary || 'Bu haber için özet bilgisi bulunmuyor.'}
        </Text>

        {/* Kaydet / Kaydedilenlerden Çıkar Butonu */}
        <TouchableOpacity
          style={[styles.button, saved ? styles.removeButton : styles.saveButton]}
          onPress={() => toggleSave(article)}
        >
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color="#fff"
          />
          <Text style={styles.buttonText}>
            {saved ? 'Kaydedilenlerden Çıkar' : 'Kaydet'}
          </Text>
        </TouchableOpacity>

        {/* Haberi Tarayıcıda Aç Butonu */}
        <TouchableOpacity
          style={[styles.button, styles.openButton]}
          onPress={handleOpenUrl}
        >
          <Ionicons
            name="open-outline"
            size={20}
            color={theme.colors.primary}
          />
          <Text style={styles.openButtonText}>Haberi Aç</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  content: {
    paddingBottom: 36,
  },
  image: {
    width: '100%',
    height: 240,
    backgroundColor: theme.colors.surfaceLight,
  },
  body: {
    padding: 18,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sitePill: {
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  newsSite: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
    textTransform: 'uppercase',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 13,
    color: theme.colors.textMuted,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    lineHeight: 29,
    marginBottom: 8,
  },
  exactDate: {
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 16,
  },
  summary: {
    fontSize: 15,
    lineHeight: 24,
    color: theme.colors.textSecondary,
    marginBottom: 28,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
  },
  removeButton: {
    backgroundColor: theme.colors.danger,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  openButton: {
    backgroundColor: theme.colors.primarySoft,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  openButtonText: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: '700',
  },
});