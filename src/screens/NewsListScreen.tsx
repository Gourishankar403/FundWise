import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, ActivityIndicator, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import BottomNav from '../components/BottomNav';
import { useLatestNewsRows } from '../hooks/useNews';
import { newsService } from '../services/newsService';
import { supabase } from '../lib/supabase';
import TextTicker from 'react-native-text-ticker';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'NewsList'>;

export default function NewsListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { news: latestUpdates, isLoading: latestLoading } = useLatestNewsRows(3);
  const [tickerItems, setTickerItems] = React.useState<any[]>([]);
  const [tickerLoading, setTickerLoading] = React.useState(true);

  const shimmer = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 3200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: 3200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [shimmer]);

  const todayLabel = React.useMemo(() => {
    return new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }, []);

  const getReadTime = (item: any) => {
    if (item && typeof item.read_time === 'number' && item.read_time > 0) {
      return Math.ceil(item.read_time);
    }
    const title = item?.title || '';
    const words = title.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 12));
  };

  const trendingFunds = [
    { id: 'hdfc-midcap', name: 'HDFC Mid-Cap Opportunities', category: 'Mid Cap' },
    { id: 'sbi-smallcap', name: 'SBI Small Cap', category: 'Small Cap' },
    { id: 'axis-bluechip', name: 'Axis Bluechip', category: 'Large Cap' },
    { id: 'ppfas-flexi', name: 'Parag Parikh Flexi Cap', category: 'Flexi Cap' },
  ];

  React.useEffect(() => {
    let isMounted = true;
    const loadTicker = async () => {
      setTickerLoading(true);
      const response = await newsService.getLatestNewsRows(20);
      if (!isMounted) return;
      setTickerItems(response.success ? (response.data || []) : []);
      setTickerLoading(false);
    };

    loadTicker();

    const channel = supabase
      .channel('news-ticker')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'news' },
        (payload) => {
          const newItem = payload.new;
          setTickerItems((prev) => {
            if (!newItem?.id) return prev;
            if (prev.some((item: any) => item.id === newItem.id)) return prev;
            return [newItem, ...prev].slice(0, 50);
          });
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const tickerText = React.useMemo(() => {
    if (tickerLoading) {
      return 'Loading live market headlines...';
    }
    if (!tickerItems || tickerItems.length === 0) {
      return 'No live headlines yet. Check back soon.';
    }
    return tickerItems
      .map((item: any) => item.title)
      .filter(Boolean)
      .join('  ?  ');
  }, [tickerItems, tickerLoading]);
  const tickerDuration = React.useMemo(() => {
    // Keep marquee speed consistent by scaling duration with text length.
    const msPerChar = 400;
    const minDuration = 25000;
    const maxDuration = 120000;
    return Math.min(maxDuration, Math.max(minDuration, tickerText.length * msPerChar));
  }, [tickerText]);

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'economy': return '#C8ECD0';
      case 'market': return '#B4E4FF';
      case 'stocks': return '#FFD6A5';
      case 'mutual_funds': return '#E5C3F5';
      case 'commodities': return '#FFB4B4';
      default: return '#C8ECD0';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerWrapper}>
          <View style={styles.header}>
            <Animated.View
              style={[
              styles.headerGlow,
              {
                opacity: shimmer.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.55, 0.95],
                }),
                transform: [
                  {
                    scale: shimmer.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 1.08],
                    }),
                  },
                ],
              },
            ]}
          />
          <View style={styles.headerOrbLeft} />
          <View style={styles.headerOrbRight} />
          <View style={styles.headerTopRow}>
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>Market Pulse</Text>
            </View>
            <Text style={styles.headerDate}>{todayLabel}</Text>
          </View>
          <View style={styles.headerContent}>
            <View style={styles.headerTextBlock}>
              <Text style={styles.title}>Today’s market news</Text>
              <Text style={styles.subtitle}>Clear, fast updates tailored for you</Text>
              <View style={styles.headerChips}>
                <View style={styles.headerChip}>
                  <Text style={styles.headerChipText}>Live updates</Text>
                </View>
                <View style={styles.headerChip}>
                  <Text style={styles.headerChipText}>AI summaries</Text>
                </View>
              </View>
            </View>
            <Image
              source={require('../../photos/mascott poses/newsie.png')}
              style={styles.headerMascot}
              resizeMode="contain"
            />
          </View>
        </View>
        </View>

        {/* Live News Ticker */}
        <View style={styles.tickerBar}>
          <Text style={styles.tickerLabel}>LIVE</Text>
          <View style={styles.tickerDivider} />
          <View style={styles.tickerClip}>
            <TextTicker
              style={styles.tickerText}
              duration={tickerDuration}
              loop
              bounce={false}
              repeatSpacer={60}
              marqueeDelay={0}
            >
              {tickerText}
            </TextTicker>
          </View>
        </View>

        {/* Trending Mutual Funds */}
        <View style={styles.trendingSection}>
          <View style={styles.trendingHeader}>
            <Text style={styles.trendingTitle}>Trending mutual funds</Text>
            <Text style={styles.trendingHint}>Updated daily</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.trendingRow}
          >
            {trendingFunds.map((fund) => (
              <TouchableOpacity
                key={fund.id}
                style={styles.trendingCard}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('FundDetail', { fundId: fund.id, fundName: fund.name, schemeCode: fund.id })}
              >
                <View style={styles.trendingCardTop}>
                  <View style={styles.trendingBadge}>
                    <Text style={styles.trendingBadgeText}>Trending</Text>
                  </View>
                  <Text style={styles.trendingArrow}>→</Text>
                </View>
                <Text style={styles.trendingName}>{fund.name}</Text>
                <Text style={styles.trendingCategory}>{fund.category}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Quick Summary Card */}
        {/* <TouchableOpacity 
          style={styles.summaryCard}
          onPress={() => navigation.navigate('NewsSummary')}
          activeOpacity={0.8}
        >
          {/* <View style={styles.summaryIconContainer}>
            <Text style={styles.summaryIcon}>⚡</Text>
          </View>
          {/* <View style={styles.summaryContent}>
            <Text style={styles.summaryTitle}>Today in 60 seconds</Text>
            <Text style={styles.summarySubtitle}>Quick market wrap-up</Text>
          </View> */}
          {/* <Text style={styles.summaryArrow}>→</Text> */}
        {/* </TouchableOpacity> */}

        {/* News List */}
        <View style={styles.newsSection}>
          <Text style={styles.sectionTitle}>Latest Updates</Text>
          
          {latestLoading ? (
            <View style={{ padding: 40, alignItems: 'center' }}>
              <ActivityIndicator size="large" color="#C8ECD0" />
              <Text style={{ marginTop: 12, color: '#7D7D7D' }}>Loading news...</Text>
            </View>
          ) : !latestUpdates || latestUpdates.length === 0 ? (
            <Text style={{ color: '#7D7D7D', textAlign: 'center', padding: 20 }}>No news available yet</Text>
          ) : (
            latestUpdates.map((item: any, index: number) => (
              <TouchableOpacity
                key={item.id || `${item.title || 'news'}-${index}`}
                style={[
                  styles.newsCard,
                  index === 0 && styles.firstNewsCard
                ]}
                onPress={() => {
                  navigation.navigate('NewsDetail', { externalArticle: item });
                }}
                activeOpacity={0.7}
              >
                <View style={styles.newsHeader}>
                  {!!item.category && (
                    <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) }]}>
                      <Text style={styles.categoryText}>{item.category}</Text>
                    </View>
                  )}
                  <Text style={styles.timestamp}>
                    {item.published_at ? new Date(item.published_at).toLocaleDateString() : todayLabel}
                  </Text>
                </View>
                
                <View style={styles.newsContent}>
                  <View style={styles.newsTextContainer}>
                    <Text style={styles.newsTitle}>{item.title || 'Market update'}</Text>
                    <View style={styles.newsMetaRow}>
                      <View style={styles.metaBadge}>
                        <Text style={styles.metaBadgeText}>{item.source || 'FundLingo'}</Text>
                      </View>
                      <View style={[styles.metaBadge, styles.metaBadgeMuted]}>
                        <Text style={styles.metaBadgeText}>{getReadTime(item)} min read</Text>
                      </View>
                    </View>
                  </View>
                </View>

                <View style={styles.newsFooter}>
                  <Text style={styles.readMore}>Read & Learn →</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Mascot Bottom Section */}
        <View style={styles.bottomMascotSection}>
          <View style={styles.bottomCard}>
            <Image 
              source={require('../../photos/mascott poses/cheerleader.png')}
              style={styles.bottomMascot}
              resizeMode="contain"
            />
            <Text style={styles.bottomText}>Stay informed! 📰</Text>
            <Text style={styles.bottomSubtext}>Check back daily for new updates</Text>
          </View>
        </View>
      </ScrollView>
      
      <BottomNav active="NewsList" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#D6EFE0',
  },
  scrollView: {
    flex: 1,
  },
  headerWrapper: {
    backgroundColor: '#F8F9FA',
    paddingTop: 20,
    paddingHorizontal: 14,
    paddingBottom: 2,
  },
  header: {
    backgroundColor: 'transparent',
    paddingTop: 22,
    paddingBottom: 22,
    paddingHorizontal: 20,
    overflow: 'hidden',
  },
  headerGlow: {
    position: 'absolute',
    top: -120,
    left: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#E9F7EF',
  },
  headerOrbLeft: {
    position: 'absolute',
    top: 10,
    left: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#F2FBF5',
  },
  headerOrbRight: {
    position: 'absolute',
    top: -20,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#F4F8FF',
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#E9F4EC',
    borderWidth: 1.5,
    borderColor: '#C8ECD0',
  },
  headerBadgeText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2C5F2D',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  headerDate: {
    fontSize: 12,
    color: '#000000',
    fontWeight: '600',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#111315',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 14,
    color: '#000000',
    marginTop: 6,
    lineHeight: 20,
  },
  headerMascot: {
    width: 120,
    height: 120,
  },
  headerChips: {
    flexDirection: 'row',
    marginTop: 10,
  },
  headerChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    marginRight: 8,
  },
  headerChipText: {
    fontSize: 11,
    color: '#000000',
    fontWeight: '600',
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#C8ECD0',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  summaryIcon: {
    fontSize: 24,
  },
  summaryContent: {
    flex: 1,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  summarySubtitle: {
    fontSize: 13,
    color: '#2C5F2D',
    marginTop: 2,
  },
  summaryArrow: {
    fontSize: 24,
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
  tickerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEF1F4',
  },
  tickerLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  tickerDivider: {
    width: 1,
    height: 16,
    backgroundColor: '#E1E5EA',
    marginHorizontal: 10,
  },
  tickerText: {
    fontSize: 13,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  tickerClip: {
    flex: 1,
    overflow: 'hidden',
  },
  trendingSection: {
    marginTop: 16,
    paddingHorizontal: 20,
  },
  trendingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  trendingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  trendingHint: {
    fontSize: 11,
    color: '#000000',
    fontWeight: '600',
  },
  trendingRow: {
    paddingRight: 10,
  },
  trendingCard: {
    width: 200,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#C8ECD0',
    borderRadius: 18,
    padding: 14,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 1,
  },
  trendingCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  trendingBadge: {
    backgroundColor: '#EAF6EF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  trendingBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2C5F2D',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  trendingArrow: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '700',
  },
  trendingName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111315',
    marginBottom: 4,
  },
  trendingCategory: {
    fontSize: 11,
    color: '#000000',
    fontWeight: '600',
  },
  newsSection: {
    padding: 20,
    paddingTop: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  newsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: '#C8ECD0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  firstNewsCard: {
    borderWidth: 2,
    borderColor: '#2C5F2D',
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  timestamp: {
    fontSize: 12,
    color: '#000000',
  },
  newsContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  newsEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  newsTextContainer: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    lineHeight: 22,
    marginBottom: 6,
  },
  newsMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#EEF4F6',
    marginRight: 8,
  },
  metaBadgeMuted: {
    backgroundColor: '#F4F5F7',
  },
  metaBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#000000',
  },
  newsSource: {
    fontSize: 12,
    color: '#000000',
  },
  newsFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  readMore: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2C5F2D',
  },
  bottomMascotSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 30,
    paddingBottom: 40,
  },
  bottomCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#C8ECD0',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  bottomMascot: {
    width: 100,
    height: 150,
    marginBottom: 12,
  },
  bottomText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  bottomSubtext: {
    fontSize: 13,
    color: '#000000',
    marginTop: 4,
  },
});
