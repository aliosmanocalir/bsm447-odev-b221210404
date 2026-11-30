import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSaved } from '../context/SavedContext';
import { formatTimeAgo } from '../utils/timeAgo';
import { theme } from '../theme';

const API_URL =
  'https://api.spaceflightnewsapi.net/v4/articles/?limit=30&search=mars';

export default function NewsListScreen({ navigation }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSite, setSelectedSite] = useState('Tümü');
  const { isSaved } = useSaved();

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Veri alınamadı');
      }
      const data = await response.json();
      setArticles(data.results || []);
    } catch (err) {
      setError('Haberler yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const newsSites = [
    'Tümü',
    ...new Set(articles.map((item) => item.news_site).filter(Boolean)),
  ];

  const filteredArticles = articles.filter((item) => {
    const matchesSite =
      selectedSite === 'Tümü' || item.news_site === selectedSite;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.news_site.toLowerCase().includes(query);

    return matchesSite && matchesSearch;
  });

  const renderItem = ({ item }) => {
    const saved = isSaved(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Detay', { article: item })}
      >
        <View style={styles.imageWrapper}>
          <Image source={{ uri: item.image_url }} style={styles.image} />

          {/* Sol Üst: Haber Kaynağı Rozeti */}
          <View style={styles.siteBadge}>
            <Text style={styles.siteBadgeText}>{item.news_site}</Text>
          </View>

          {/* Sağ Üst: Kaydedildiyse Yer İmi Simgesi */}
          {saved ? (
            <View style={styles.savedBadge}>
              <Ionicons name="bookmark" size={14} color="#fff" />
            </View>
          ) : null}
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <View style={styles.footerRow}>
            <Ionicons
              name="time-outline"
              size={14}
              color={theme.colors.textMuted}
            />
            <Text style={styles.timeText}>
              {formatTimeAgo(item.published_at)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.infoText}>Mars haberleri yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="cloud-offline-outline"
          size={48}
          color={theme.colors.danger}
        />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchNews}>
          <Text style={styles.retryText}>Tekrar Dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Arama Kutusu */}
      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={theme.colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Mars haberlerinde ara..."
            placeholderTextColor={theme.colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons
                name="close-circle"
                size={18}
                color={theme.colors.textMuted}
              />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Haber Sitesi Filtre Çipleri */}
      <View style={styles.chipsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
        >
          {newsSites.map((site) => {
            const isActive = selectedSite === site;
            return (
              <TouchableOpacity
                key={site}
                style={[styles.chip, isActive && styles.chipActive]}
                onPress={() => setSelectedSite(site)}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {site}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Haber Listesi */}
      <FlatList
        data={filteredArticles}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons
              name="telescope-outline"
              size={44}
              color={theme.colors.textMuted}
            />
            <Text style={styles.emptyText}>Eşleşen Mars haberi bulunamadı</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  searchSection: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: theme.colors.surface,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceLight,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: theme.colors.text,
  },
  chipsWrapper: {
    backgroundColor: theme.colors.surface,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  chipsContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: theme.colors.surfaceLight,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  chipTextActive: {
    color: '#fff',
  },
  listContent: {
    padding: 12,
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: theme.colors.bg,
  },
  infoText: {
    marginTop: 12,
    color: theme.colors.textMuted,
    fontSize: 15,
  },
  errorText: {
    color: theme.colors.danger,
    fontSize: 15,
    marginVertical: 12,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  imageWrapper: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 185,
    backgroundColor: theme.colors.surfaceLight,
  },
  siteBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: theme.colors.overlay,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  siteBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  savedBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: theme.colors.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    padding: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    lineHeight: 22,
    marginBottom: 10,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  timeText: {
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 10,
  },
  emptyText: {
    color: theme.colors.textMuted,
    fontSize: 15,
  },
});