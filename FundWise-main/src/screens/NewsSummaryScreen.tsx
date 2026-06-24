import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import BottomNav from '../components/BottomNav';
import { useLatestNews } from '../hooks/useNews';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'NewsSummary'>;

export default function NewsSummaryScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { news, isLoading } = useLatestNews(5);

  const summaryItems = (news || []).map((article: any) => ({
    id: article.id,
    title: article.title,
    description: article.summary,
    emoji: '📰',
    trend: 'neutral' as const,
  }));

  const getTrendIcon = (trend: string) => {
    switch(trend) {
      case 'up': return '📊';
      case 'down': return '📉';
      default: return '➡️';
    }
  };

  const getTrendColor = (trend: string) => {
    switch(trend) {
      case 'up': return '#4CAF50';
      case 'down': return '#FF6B6B';
      default: return '#7D7D7D';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          <View style={styles.heroContent}>
            <Image 
              source={require('../../photos/mascott poses/guide2.png')}
              style={styles.heroMascot}
              resizeMode="contain"
            />
            <View style={styles.heroTextContainer}>
              <Text style={styles.heroTitle}>Today in 60 seconds</Text>
              <Text style={styles.heroSubtitle}>Quick wrap-up of market news</Text>
            </View>
          </View>

          <View style={styles.dateCard}>
            <Text style={styles.dateIcon}>📅</Text>
            <Text style={styles.dateText}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long',
                month: 'long', 
                day: 'numeric',
                year: 'numeric' 
              })}
            </Text>
          </View>
        </View>

        {/* Summary Cards */}
        <View style={styles.summarySection}>
          {isLoading ? (
            <View style={{ padding: 40, alignItems: 'center' }}>
              <ActivityIndicator size="large" color="#C8ECD0" />
              <Text style={{ marginTop: 12, color: '#fff' }}>Loading today's summary...</Text>
            </View>
          ) : summaryItems.length === 0 ? (
            <Text style={{ color: '#fff', textAlign: 'center', padding: 20 }}>No news to summarize yet</Text>
          ) : (
            summaryItems.map((item: any, index: number) => (
              <TouchableOpacity key={item.id} onPress={() => navigation.navigate('NewsDetail', { newsId: item.id })}>
                <View style={styles.summaryCard}>
                  <View style={styles.cardHeader}>
                    <View style={styles.cardNumber}>
                      <Text style={styles.cardNumberText}>{index + 1}</Text>
                    </View>
                    <View style={styles.cardIconContainer}>
                      <Text style={styles.cardEmoji}>{item.emoji}</Text>
                      <Text style={styles.trendIcon}>{getTrendIcon(item.trend)}</Text>
                    </View>
                  </View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDescription}>{item.description}</Text>
                  <View style={styles.cardFooter}>
                    <View style={[styles.trendBadge, { backgroundColor: getTrendColor(item.trend) + '20' }]}>
                      <Text style={[styles.trendText, { color: getTrendColor(item.trend) }]}>
                        {item.trend === 'up' ? 'Positive' : item.trend === 'down' ? 'Negative' : 'Neutral'}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomCard}>
          <Image 
            source={require('../../photos/mascott poses/cheerleader.png')}
            style={styles.bottomMascot}
            resizeMode="contain"
          />
          <View style={styles.bottomContent}>
            <Text style={styles.bottomTitle}>That's a wrap! Keep learning with FundWise.</Text>
            <Text style={styles.bottomSubtitle}>
              Understanding daily news helps you make better investment decisions! 💡
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('NewsList')}
          >
            <Text style={styles.secondaryButtonText}>← All News</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.primaryButtonText}>Start Learning</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
      
      <BottomNav active="NewsList" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    backgroundColor: '#4A7C59',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  backIcon: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroMascot: {
    width: 80,
    height: 80,
    marginRight: 16,
  },
  heroTextContainer: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#E9F9EE',
  },
  dateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: 12,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  dateIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  dateText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  summarySection: {
    padding: 20,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#C8ECD0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  cardIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardEmoji: {
    fontSize: 28,
  },
  trendIcon: {
    fontSize: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
    lineHeight: 22,
  },
  cardDescription: {
    fontSize: 14,
    color: '#7D7D7D',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
  },
  bottomCard: {
    backgroundColor: '#E9F9EE',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C8ECD0',
  },
  bottomMascot: {
    width: 70,
    height: 70,
    marginRight: 16,
  },
  bottomContent: {
    flex: 1,
  },
  bottomTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 6,
    lineHeight: 20,
  },
  bottomSubtitle: {
    fontSize: 13,
    color: '#2C5F2D',
    lineHeight: 18,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 20,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  secondaryButtonText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#C8ECD0',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 40,
  },
});
