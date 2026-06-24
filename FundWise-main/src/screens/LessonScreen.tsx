import React, { useRef, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, Animated, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LessonReadAloud from '../components/LessonReadAloud';

type RootStackParamList = {
  QuizLesson: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const LESSON_SECTIONS = [
  { type: 'text', content: 'Equity represents ownership. When you buy equity in a company, you become a shareholder — owning a small piece of that business.' },
  { type: 'text', content: 'Shareholders can benefit from company profits through dividends and stock price increases.' },
];

export default function LessonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [readAloudVisible, setReadAloudVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 10, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 10, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>What is Equity?</Text>
          <Text style={styles.headerSubtitle}>Lesson 1 • Basics</Text>
        </View>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>📘</Text>
        </View>
      </View>

      {/* ── Streak Bar ── */}
      <View style={styles.streakBar}>
        <View style={styles.streakContent}>
          <Text style={styles.streakEmoji}>🔥</Text>
          <Text style={styles.streakText}>Daily Streak: 5 Days</Text>
        </View>
        <View style={styles.streakDots}>
          {[1, 2, 3, 4, 5].map(d => (
            <View key={d} style={[styles.streakDot, { backgroundColor: d <= 5 ? '#F59E0B' : '#E2E8F0' }]} />
          ))}
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* ── Lesson Card ── */}
        <Animated.View style={[
          styles.lessonCard,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }, { scale: scaleAnim }] },
        ]}>
          <View style={styles.cardTopAccent} />

          {/* Icon Area */}
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Text style={styles.iconText}>📊</Text>
            </View>
            <View style={[styles.iconCircle, styles.iconCircleSecondary]}>
              <Text style={styles.iconText}>🏢</Text>
            </View>
          </View>

          {/* Content */}
          <View style={styles.contentSection}>
            <View style={styles.questionBadge}>
              <Text style={styles.questionBadgeText}>Quick Check</Text>
            </View>

            <Text style={styles.questionTitle}>True or False?</Text>
            <Text style={styles.questionText}>
              Equity represents ownership. When you buy equity in a company, you become a shareholder — owning a small piece of that business.
            </Text>

            {/* Key Insight */}
            <View style={styles.insightCard}>
              <Text style={styles.insightEmoji}>💡</Text>
              <Text style={styles.insightText}>
                Shareholders can benefit from company profits through dividends and stock price increases.
              </Text>
            </View>

            {/* Answer Buttons */}
            <View style={styles.buttonRow}>
              <TouchableOpacity style={[styles.answerButton, styles.trueButton]} activeOpacity={0.8}>
                <Text style={styles.answerIcon}>✓</Text>
                <Text style={styles.answerButtonText}>True</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.answerButton, styles.falseButton]} activeOpacity={0.8}>
                <Text style={styles.answerIcon}>✗</Text>
                <Text style={styles.answerButtonText}>False</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>

        {/* ── Read aloud ── */}
        <TouchableOpacity
          style={styles.readAloudCard}
          onPress={() => setReadAloudVisible(true)}
          activeOpacity={0.85}
        >
          <View style={styles.readAloudCardIcon}>
            <Text style={styles.readAloudCardIconText}>🔊</Text>
          </View>
          <View style={styles.readAloudCardText}>
            <Text style={styles.readAloudCardTitle}>Read aloud</Text>
            <Text style={styles.readAloudCardSubtitle}>Listen to this lesson with word highlight</Text>
          </View>
          <Text style={styles.readAloudCardArrow}>›</Text>
        </TouchableOpacity>

        {/* ── Start Lesson CTA ── */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => navigation.navigate('QuizLesson')}
            activeOpacity={0.8}
          >
            <View style={styles.startButtonInner}>
              <Text style={styles.startButtonText}>Start Full Lesson</Text>
              <Text style={styles.startButtonArrow}>→</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>

      <LessonReadAloud
        visible={readAloudVisible}
        onClose={() => setReadAloudVisible(false)}
        sections={LESSON_SECTIONS}
        accentColor="#5B9BD5"
        lessonTitle="What is Equity?"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? 50 : 12,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 20,
    color: '#64748B',
    fontWeight: '600',
  },
  headerCenter: {
    flex: 1,
    marginHorizontal: 14,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
    marginTop: 2,
  },
  headerBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerBadgeText: {
    fontSize: 20,
  },
  // ── Streak Bar ──
  streakBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFBEB',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#FDE68A',
  },
  streakContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakEmoji: {
    fontSize: 18,
    marginRight: 8,
  },
  streakText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#92400E',
  },
  streakDots: {
    flexDirection: 'row',
    gap: 4,
  },
  streakDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  // ── Scroll ──
  scrollView: {
    flex: 1,
    padding: 20,
  },
  // ── Lesson Card ──
  lessonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 5,
    marginBottom: 24,
  },
  cardTopAccent: {
    height: 5,
    backgroundColor: '#5B9BD5',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 28,
    paddingBottom: 8,
    gap: 16,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5B9BD5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  iconCircleSecondary: {
    backgroundColor: '#F0FDF4',
  },
  iconText: {
    fontSize: 36,
  },
  // ── Content Section ──
  contentSection: {
    padding: 24,
    gap: 14,
  },
  questionBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  questionBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3B82F6',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E293B',
  },
  questionText: {
    fontSize: 16,
    color: '#64748B',
    lineHeight: 25,
    fontWeight: '500',
  },
  insightCard: {
    flexDirection: 'row',
    backgroundColor: '#FEF3C7',
    borderRadius: 14,
    padding: 14,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  insightEmoji: {
    fontSize: 18,
    marginRight: 10,
    marginTop: 1,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: '#92400E',
    lineHeight: 21,
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 8,
  },
  answerButton: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  trueButton: {
    backgroundColor: '#10B981',
  },
  falseButton: {
    backgroundColor: '#EF4444',
  },
  answerIcon: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  answerButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  readAloudCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
    marginBottom: 24,
    borderWidth: 1.5,
    borderColor: '#5B9BD555',
  },
  readAloudCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#5B9BD522',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  readAloudCardIconText: {
    fontSize: 24,
  },
  readAloudCardText: {
    flex: 1,
  },
  readAloudCardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#5B9BD5',
    marginBottom: 2,
  },
  readAloudCardSubtitle: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  readAloudCardArrow: {
    fontSize: 28,
    fontWeight: '300',
    color: '#5B9BD5',
    marginLeft: 8,
  },
  // ── Start Button ──
  startButton: {
    backgroundColor: '#5B9BD5',
    paddingVertical: 18,
    borderRadius: 18,
    shadowColor: '#5B9BD5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  startButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButtonText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: '800',
    marginRight: 8,
    letterSpacing: 0.3,
  },
  startButtonArrow: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
