import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useUserStore } from '../store/userStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'PreAssessment'>;

export default function PreAssessmentScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { markOnboardingComplete } = useUserStore();

  const handleBeginner = async () => {
    // Mark onboarding complete, skip assessment, go to Home (world 1)
    await markOnboardingComplete(false, null);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const handleTakeQuiz = () => {
    navigation.navigate('AssessmentQuiz');
  };

  const handleSkip = () => {
    Alert.alert(
      'Skip Assessment?',
      "You'll start from World 1. You can always retake the assessment later from settings.",
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Skip',
          onPress: async () => {
            await markOnboardingComplete(false, null);
            navigation.reset({
              index: 0,
              routes: [{ name: 'Home' }],
            });
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.headerSection}>
            <Image
              source={require('../../photos/mascott poses/guide2.png')}
              style={styles.mascotImage}
              resizeMode="contain"
            />
            <Text style={styles.title}>Let's Find Your{'\n'}Starting Point!</Text>
            <Text style={styles.subtitle}>
              Tell us about your knowledge level so we can personalize your journey
            </Text>
          </View>

          {/* Options */}
          <View style={styles.optionsContainer}>
            {/* Beginner */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={handleBeginner}
              activeOpacity={0.8}
            >
              <View style={[styles.optionIconBg, { backgroundColor: '#E8F5E9' }]}>
                <Text style={styles.optionEmoji}>🌱</Text>
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>Complete Beginner</Text>
                <Text style={styles.optionDescription}>
                  I'm new to investing and want to learn from scratch
                </Text>
              </View>
              <View style={[styles.badge, { backgroundColor: '#E8F5E9' }]}>
                <Text style={[styles.badgeText, { color: '#2E7D32' }]}>World 1</Text>
              </View>
            </TouchableOpacity>

            {/* Some Knowledge */}
            <TouchableOpacity
              style={[styles.optionCard, styles.optionCardHighlight]}
              onPress={handleTakeQuiz}
              activeOpacity={0.8}
            >
              <View style={[styles.optionIconBg, { backgroundColor: '#FFF3E0' }]}>
                <Text style={styles.optionEmoji}>🌿</Text>
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>Some Knowledge</Text>
                <Text style={styles.optionDescription}>
                  I know the basics but want to test and improve
                </Text>
              </View>
              <View style={[styles.badge, { backgroundColor: '#FFF3E0' }]}>
                <Text style={[styles.badgeText, { color: '#E65100' }]}>Take Quiz</Text>
              </View>
              <View style={styles.recommendedTag}>
                <Text style={styles.recommendedTagText}>⭐ Recommended</Text>
              </View>
            </TouchableOpacity>

            {/* Experienced */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={handleTakeQuiz}
              activeOpacity={0.8}
            >
              <View style={[styles.optionIconBg, { backgroundColor: '#E3F2FD' }]}>
                <Text style={styles.optionEmoji}>🚀</Text>
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>Experienced Investor</Text>
                <Text style={styles.optionDescription}>
                  I know investing well and want to skip ahead
                </Text>
              </View>
              <View style={[styles.badge, { backgroundColor: '#E3F2FD' }]}>
                <Text style={[styles.badgeText, { color: '#1565C0' }]}>Take Quiz</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Info Box */}
          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>
              The quiz helps us recommend a starting world. You can always explore any world at any time!
            </Text>
          </View>

          {/* Skip for now */}
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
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
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingBottom: 32,
    alignItems: 'center',
  },

  // ──── Header ────
  headerSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  mascotImage: {
    width: 120,
    height: 120,
    marginTop: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A202C',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 15,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
  },

  // ──── Options ────
  optionsContainer: {
    width: '100%',
    marginBottom: 20,
    gap: 14,
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1.5,
    borderColor: '#F0F0F0',
  },
  optionCardHighlight: {
    borderColor: '#FFB74D',
    borderWidth: 2,
  },
  optionIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  optionEmoji: {
    fontSize: 24,
  },
  optionText: {
    marginBottom: 12,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A202C',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
  },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  recommendedTag: {
    position: 'absolute',
    top: 12,
    right: 14,
    backgroundColor: '#FFF8E1',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  recommendedTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F57F17',
  },

  // ──── Info Box ────
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
    padding: 14,
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: 16,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 10,
    marginTop: 1,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#1565C0',
    lineHeight: 19,
  },

  // ──── Skip ────
  skipButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  skipText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
