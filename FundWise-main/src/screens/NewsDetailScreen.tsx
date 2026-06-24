import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, ActivityIndicator, Linking } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/types';
import { useNewsArticle } from '../hooks/useNews';
import { summarizeWithFinny } from '../services/finnyService';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'NewsDetail'>;
type NewsDetailRouteProp = RouteProp<RootStackParamList, 'NewsDetail'>;

export default function NewsDetailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<NewsDetailRouteProp>();
  const externalArticle = route.params?.externalArticle;
  const { article: fetchedArticle, isLoading } = useNewsArticle(route.params?.newsId || '');
  const [isSummarizing, setIsSummarizing] = React.useState(false);
  const [finnySummary, setFinnySummary] = React.useState<string | null>(null);
  const [finnyError, setFinnyError] = React.useState<string | null>(null);
  const newsData = externalArticle
    ? {
        title: externalArticle.title || 'Market update',
        summary: externalArticle.description || externalArticle.snippet || '',
        content: externalArticle.description || externalArticle.snippet || '',
        published_at: externalArticle.published_at || new Date().toISOString(),
        source: externalArticle.source || 'FundLingo',
        external_url: externalArticle.url,
        image_url: externalArticle.image_url,
      }
    : fetchedArticle;

  // Parse content into sections for display
  const whatHappened = newsData?.summary ? [newsData.summary] : [];
  const whyImportant = newsData?.content?.split('\n\n')[0] || newsData?.summary || '';
  const overviewText = externalArticle
    ? [externalArticle.description, externalArticle.snippet]
        .filter((text): text is string => Boolean(text && text.trim()))
        .join('\n\n') || newsData?.content || newsData?.summary || 'No overview available.'
    : newsData?.summary || newsData?.content || 'No overview available.';
  const marketImpact = {
    equity: { title: 'Equity (Stocks)', content: 'Market movements depend on various factors. Stay diversified.' },
    debt: { title: 'Debt (Bonds)', content: 'Fixed income assets may see impact based on interest rate expectations.' },
    sentiment: { title: 'Overall Sentiment', content: 'Stay informed and make decisions based on your financial goals.' },
  };
  const handleAskFinny = async () => {
    if (isSummarizing) return;

    const articleText = (newsData?.content || newsData?.summary || '').trim();
    if (!articleText) {
      setFinnyError('No article text available to summarize.');
      setFinnySummary(null);
      return;
    }

    try {
      setIsSummarizing(true);
      setFinnyError(null);
      setFinnySummary(null);
      const response = await summarizeWithFinny(articleText);
      setFinnySummary(response.answer || 'No summary returned.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to summarize this article.';
      setFinnyError(message);
    } finally {
      setIsSummarizing(false);
    }
  };

  if (!externalArticle && isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#C8ECD0" />
        </View>
      </SafeAreaView>
    );
  }

  if (!newsData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ fontSize: 16, color: '#7D7D7D', textAlign: 'center' }}>Article not found</Text>
          <TouchableOpacity style={{ marginTop: 20, padding: 12, backgroundColor: '#C8ECD0', borderRadius: 12 }} onPress={() => navigation.goBack()}>
            <Text style={{ fontWeight: '600' }}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>News Detail</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Title Card */}
        <View style={styles.titleCard}>
          <Text style={styles.title}>{newsData.title}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaDateText}>
              {new Date(newsData.published_at).toLocaleDateString()}
            </Text>
            {newsData.external_url ? (
              <TouchableOpacity onPress={() => Linking.openURL(newsData.external_url)}>
                <Text style={styles.metaSourceLink}>Source: {newsData.source || 'FundLingo'} ↗</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.metaText}>Source: {newsData.source || 'FundLingo'}</Text>
            )}
          </View>
        </View>

        {externalArticle?.image_url ? (
          <View style={styles.imageCard}>
            <Image
              source={{ uri: externalArticle.image_url }}
              style={styles.articleImage}
              resizeMode="cover"
            />
          </View>
        ) : null}

        {externalArticle ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>📝</Text>
              <Text style={styles.sectionTitle}>Overview</Text>
            </View>
            <View style={styles.sectionContent}>
              <Text style={styles.overviewText}>{overviewText}</Text>
            </View>
          </View>
        ) : null}

        {/* AI Guide Intro */}
        {!externalArticle && (
          <View style={styles.aiIntroCard}>
            <Image 
              source={require('../../photos/mascott poses/finny image.png')}
              style={styles.aiMascot}
              resizeMode="contain"
            />
            <View style={styles.aiSpeechBubble}>
              <Text style={styles.aiSpeechText}>
                Hi! I'm Finny 🎉 Let me explain what this news actually means.
              </Text>
            </View>
          </View>
        )}

        {!externalArticle && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>📰</Text>
              <Text style={styles.sectionTitle}>What Happened?</Text>
            </View>
            <View style={styles.sectionContent}>
              {whatHappened.length > 0 ? whatHappened.map((point: string, index: number) => (
                <View key={index} style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>{point}</Text>
                </View>
              )) : (
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>{newsData.summary || newsData.content}</Text>
                </View>
              )}
            </View>
          </View>
        )}

        {!externalArticle && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>💡</Text>
              <Text style={styles.sectionTitle}>Why Is This Important?</Text>
            </View>
            <View style={styles.importantCard}>
              <Text style={styles.importantText}>{whyImportant}</Text>
            </View>
          </View>
        )}

        {!externalArticle && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>📊</Text>
              <Text style={styles.sectionTitle}>Possible Market Impact</Text>
            </View>
            
            <View style={styles.impactGrid}>
              <View style={[styles.impactCard, styles.impactCardEquity]}>
                <Text style={styles.impactTitle}>{marketImpact.equity.title}</Text>
                <Text style={styles.impactText}>{marketImpact.equity.content}</Text>
              </View>

              <View style={[styles.impactCard, styles.impactCardDebt]}>
                <Text style={styles.impactTitle}>{marketImpact.debt.title}</Text>
                <Text style={styles.impactText}>{marketImpact.debt.content}</Text>
              </View>

              <View style={[styles.impactCard, styles.impactCardSentiment]}>
                <Text style={styles.impactTitle}>{marketImpact.sentiment.title}</Text>
                <Text style={styles.impactText}>{marketImpact.sentiment.content}</Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.finnySummaryCard}>
          <Text style={styles.finnySummaryTitle}>Summarize with Finny</Text>
          <Text style={styles.finnySummaryDescription}>
            Get a quick, easy-to-understand version of this article.
          </Text>
          <TouchableOpacity
            style={[styles.finnySummaryButton, isSummarizing && styles.finnySummaryButtonDisabled]}
            onPress={handleAskFinny}
            disabled={isSummarizing}
          >
            {isSummarizing ? (
              <View style={styles.finnySummaryButtonLoading}>
                <ActivityIndicator size="small" color="#0F2F1B" />
                <Text style={styles.finnySummaryButtonText}>Summarizing...</Text>
              </View>
            ) : (
              <Text style={styles.finnySummaryButtonText}>Ask Finny</Text>
            )}
          </TouchableOpacity>
          {finnyError ? <Text style={styles.finnySummaryError}>{finnyError}</Text> : null}
          {finnySummary ? <Text style={styles.finnySummaryResult}>{finnySummary}</Text> : null}
        </View>

        {/* Bottom Mascot */}
        <View style={styles.bottomSection}>
          <Image 
            source={require('../../photos/mascott poses/zen master.png')}
            style={styles.bottomMascot}
            resizeMode="contain"
          />
          <View style={styles.tipBubble}>
            <Text style={styles.tipText}>
              Great! You're staying informed. Keep learning! 🚀
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('NewsList')}
          >
            <Text style={styles.secondaryButtonText}>← Back to News</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.primaryButtonText}>Continue Learning</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#1A1A1A',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  titleCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 16,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  imageCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  articleImage: {
    width: '100%',
    height: 190,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    lineHeight: 30,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  metaDateText: {
    fontSize: 13,
    color: '#7D7D7D',
  },
  metaText: {
    fontSize: 13,
    color: '#7D7D7D',
  },
  metaSourceLink: {
    fontSize: 13,
    color: '#1A1A1A',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  aiIntroCard: {
    flexDirection: 'row',
    backgroundColor: '#E9F9EE',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C8ECD0',
  },
  aiMascot: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  aiSpeechBubble: {
    flex: 1,
  },
  aiSpeechText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
    lineHeight: 20,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  sectionContent: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  bullet: {
    fontSize: 16,
    color: '#C8ECD0',
    marginRight: 8,
    fontWeight: 'bold',
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    lineHeight: 20,
  },
  overviewText: {
    fontSize: 14,
    color: '#1A1A1A',
    lineHeight: 22,
  },
  importantCard: {
    backgroundColor: '#FFF9E6',
    padding: 16,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
  },
  importantText: {
    fontSize: 14,
    color: '#1A1A1A',
    lineHeight: 20,
  },
  impactGrid: {
    gap: 12,
  },
  impactCard: {
    padding: 16,
    borderRadius: 16,
    borderLeftWidth: 4,
  },
  impactCardEquity: {
    backgroundColor: '#E8F5E9',
    borderLeftColor: '#4CAF50',
  },
  impactCardDebt: {
    backgroundColor: '#E3F2FD',
    borderLeftColor: '#2196F3',
  },
  impactCardSentiment: {
    backgroundColor: '#F3E5F5',
    borderLeftColor: '#9C27B0',
  },
  impactTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  impactText: {
    fontSize: 13,
    color: '#1A1A1A',
    lineHeight: 18,
  },
  finnySummaryCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#E9F9EE',
    borderWidth: 1,
    borderColor: '#C8ECD0',
  },
  finnySummaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#103B20',
    marginBottom: 6,
  },
  finnySummaryDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: '#2D5B3D',
    marginBottom: 14,
  },
  finnySummaryButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#C8ECD0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#9CD5AB',
  },
  finnySummaryButtonDisabled: {
    opacity: 0.7,
  },
  finnySummaryButtonLoading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  finnySummaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F2F1B',
  },
  finnySummaryError: {
    marginTop: 12,
    fontSize: 13,
    lineHeight: 18,
    color: '#A11D2F',
  },
  finnySummaryResult: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 22,
    color: '#1A1A1A',
  },
  bottomSection: {
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  bottomMascot: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },
  tipBubble: {
    backgroundColor: '#C8ECD0',
    padding: 16,
    borderRadius: 16,
    width: '100%',
  },
  tipText: {
    fontSize: 14,
    color: '#1A1A1A',
    textAlign: 'center',
    fontWeight: '500',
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
