import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/types';
import { useUserStore } from '../store/userStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'AssessmentResult'>;
type RoutePropType = RouteProp<RootStackParamList, 'AssessmentResult'>;

interface WorldScore {
  worldId: string;
  worldName: string;
  score: number;
  correctCount: number;
  totalCount: number;
}

export default function AssessmentResultScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { markOnboardingComplete } = useUserStore();

  const { overallScore, worldScores, recommendedWorld, message } = route.params;

  const getMascotImage = () => {
    if (overallScore <= 30) {
      return require('../../photos/mascott poses/guide.png');
    } else if (overallScore <= 50) {
      return require('../../photos/mascott poses/cheerleader.png');
    } else if (overallScore <= 70) {
      return require('../../photos/mascott poses/Good_Job.png');
    } else if (overallScore <= 85) {
      return require('../../photos/mascott poses/Teaching.png');
    } else {
      return require('../../photos/mascott poses/zen master.png');
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#2E7D32';
    if (score >= 60) return '#558B2F';
    if (score >= 40) return '#F9A825';
    return '#E65100';
  };

  const getScoreEmoji = (score: number) => {
    if (score >= 80) return '🌟';
    if (score >= 60) return '✨';
    if (score >= 40) return '👍';
    return '🌱';
  };

  const handleStartLearning = async () => {
    // Mark onboarding as completed with assessment info
    await markOnboardingComplete(true, recommendedWorld?.id || null);
    
    // Reset navigation so user can't go back to onboarding
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Card */}
        <View style={styles.headerCard}>
          <Image
            source={getMascotImage()}
            style={styles.mascotImage}
            resizeMode="contain"
          />
          
          <Text style={styles.title}>Assessment Complete! 🎉</Text>
          
          {/* Overall Score Circle */}
          <View style={[styles.scoreCircle, { borderColor: getScoreColor(overallScore) }]}>
            <Text style={[styles.scoreNumber, { color: getScoreColor(overallScore) }]}>
              {Math.round(overallScore)}%
            </Text>
            <Text style={styles.scoreLabel}>Overall Score</Text>
          </View>

          <Text style={styles.message}>{message}</Text>
        </View>

        {/* Recommended World Card */}
        <View style={styles.recommendedCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🎯</Text>
            <Text style={styles.sectionTitle}>Your Starting Point</Text>
          </View>
          <View style={styles.worldCard}>
            <Text style={styles.worldName}>{recommendedWorld.displayName}</Text>
            <Text style={styles.worldDescription}>
              Based on your assessment, we recommend starting here. You can always explore other worlds too!
            </Text>
          </View>
        </View>

        {/* World Scores Breakdown */}
        {worldScores && worldScores.length > 0 && (
          <View style={styles.breakdownCard}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>📊</Text>
              <Text style={styles.sectionTitle}>Your Knowledge Map</Text>
            </View>
            {worldScores.map((ws: WorldScore, index: number) => (
              <View key={index} style={styles.worldScoreRow}>
                <View style={styles.worldScoreInfo}>
                  <Text style={styles.worldScoreName} numberOfLines={1}>
                    {getScoreEmoji(ws.score)} {ws.worldName}
                  </Text>
                  <Text style={styles.worldScoreDetail}>
                    {ws.correctCount}/{ws.totalCount} correct
                  </Text>
                </View>
                
                <View style={styles.worldScoreBarContainer}>
                  <View
                    style={[
                      styles.worldScoreBar,
                      {
                        width: `${Math.max(ws.score, 3)}%`,
                        backgroundColor: getScoreColor(ws.score),
                      },
                    ]}
                  />
                </View>
                
                <Text style={[styles.worldScorePercent, { color: getScoreColor(ws.score) }]}>
                  {Math.round(ws.score)}%
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Insights */}
        <View style={styles.insightsCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>💡</Text>
            <Text style={styles.sectionTitle}>What's Next</Text>
          </View>
          <View style={styles.insightRow}>
            <View style={[styles.insightDot, { backgroundColor: '#E8F5E9' }]}>
              <Text style={styles.insightIcon}>🌱</Text>
            </View>
            <Text style={styles.insightText}>
              Your path is personalized based on your knowledge level
            </Text>
          </View>
          <View style={styles.insightRow}>
            <View style={[styles.insightDot, { backgroundColor: '#E3F2FD' }]}>
              <Text style={styles.insightIcon}>🔓</Text>
            </View>
            <Text style={styles.insightText}>
              Unlock new worlds as you progress and earn XP
            </Text>
          </View>
          <View style={styles.insightRow}>
            <View style={[styles.insightDot, { backgroundColor: '#FFF3E0' }]}>
              <Text style={styles.insightIcon}>🎮</Text>
            </View>
            <Text style={styles.insightText}>
              Learn through interactive quizzes, games, and real tools
            </Text>
          </View>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStartLearning}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>Start Your Journey 🚀</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9FF',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 36,
  },

  // ──── Header Card ────
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  mascotImage: {
    width: 110,
    height: 110,
    marginBottom: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A202C',
    marginBottom: 18,
    textAlign: 'center',
  },
  scoreCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#F7FAFC',
    borderWidth: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  scoreNumber: {
    fontSize: 38,
    fontWeight: '800',
  },
  scoreLabel: {
    fontSize: 13,
    color: '#718096',
    marginTop: 2,
    fontWeight: '500',
  },
  message: {
    fontSize: 15,
    color: '#4A5568',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },

  // ──── Sections ────
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A202C',
  },

  // ──── Recommended ────
  recommendedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  worldCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
  },
  worldName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1565C0',
    marginBottom: 6,
  },
  worldDescription: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
  },

  // ──── Breakdown ────
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  worldScoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  worldScoreInfo: {
    flex: 1,
    marginRight: 10,
  },
  worldScoreName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A202C',
    marginBottom: 2,
  },
  worldScoreDetail: {
    fontSize: 12,
    color: '#A0AEC0',
  },
  worldScoreBarContainer: {
    flex: 1.5,
    height: 8,
    backgroundColor: '#EDF2F7',
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 10,
  },
  worldScoreBar: {
    height: '100%',
    borderRadius: 4,
  },
  worldScorePercent: {
    fontSize: 14,
    fontWeight: '700',
    width: 42,
    textAlign: 'right',
  },

  // ──── Insights ────
  insightsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  insightDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  insightIcon: {
    fontSize: 18,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
  },

  // ──── CTA ────
  startButton: {
    backgroundColor: '#2E7D32',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 8,
  },
  startButtonText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
