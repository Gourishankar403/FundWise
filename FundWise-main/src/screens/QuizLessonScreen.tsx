import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, StyleSheet, Animated, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function QuizLessonScreen() {
  const navigation = useNavigation();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(15)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 10, useNativeDriver: true }),
    ]).start();
  }, []);

  const lessons = [
    {
      title: 'What is Equity?',
      subtitle: 'Learn about ownership in companies and how stocks represent a share of a business.',
      icon: '📈',
      color: '#10B981',
      bgColor: '#ECFDF5',
      tag: 'Lesson 1',
      duration: '5 min',
    },
    {
      title: 'Understanding Bonds',
      subtitle: 'Discover how debt instruments work and why they are considered safer investments.',
      icon: '🏦',
      color: '#6366F1',
      bgColor: '#EEF2FF',
      tag: 'Lesson 2',
      duration: '7 min',
    },
  ];

  const quickActions = [
    { icon: '🎯', label: 'Daily Quiz', subtitle: 'Test your knowledge', color: '#F59E0B', bgColor: '#FFFBEB' },
    { icon: '📊', label: 'Market Pulse', subtitle: 'Real-time insights', color: '#3B82F6', bgColor: '#EFF6FF' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Learning Hub</Text>
          <Text style={styles.headerSubtitle}>Your daily lessons & quizzes</Text>
        </View>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* ── Disclaimer ── */}
      <View style={styles.disclaimer}>
        <View style={styles.disclaimerIcon}>
          <Text style={styles.disclaimerIconText}>ℹ️</Text>
        </View>
        <Text style={styles.disclaimerText}>For educational purposes only • Not financial advice</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* ── Lesson Cards ── */}
        <Text style={styles.sectionTitle}>Continue Learning</Text>

        {lessons.map((lesson, index) => (
          <Animated.View
            key={index}
            style={[
              styles.lessonCard,
              {
                opacity: fadeAnim,
                transform: [{ translateY: Animated.multiply(slideAnim, new Animated.Value(index + 1)) }],
              },
            ]}
          >
            <View style={[styles.lessonAccent, { backgroundColor: lesson.color }]} />
            <View style={styles.lessonContent}>
              <View style={styles.lessonTop}>
                <View style={[styles.lessonTagBadge, { backgroundColor: lesson.bgColor }]}>
                  <Text style={[styles.lessonTag, { color: lesson.color }]}>{lesson.tag}</Text>
                </View>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>⏱ {lesson.duration}</Text>
                </View>
              </View>

              <View style={styles.lessonBody}>
                <View style={[styles.lessonIconWrap, { backgroundColor: lesson.bgColor }]}>
                  <Text style={styles.lessonIcon}>{lesson.icon}</Text>
                </View>
                <View style={styles.lessonInfo}>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  <Text style={styles.lessonSubtitle} numberOfLines={2}>{lesson.subtitle}</Text>
                </View>
              </View>

              {/* Progress bar */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: index === 0 ? '65%' : '20%', backgroundColor: lesson.color }]} />
                </View>
                <Text style={[styles.progressText, { color: lesson.color }]}>{index === 0 ? '65%' : '20%'}</Text>
              </View>
            </View>
          </Animated.View>
        ))}

        {/* ── Quick Actions ── */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.actionRow}>
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.actionCard} activeOpacity={0.8}>
              <View style={[styles.actionIconWrap, { backgroundColor: action.bgColor }]}>
                <Text style={styles.actionIcon}>{action.icon}</Text>
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
              <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
              <View style={[styles.actionCta, { backgroundColor: action.color }]}>
                <Text style={styles.actionCtaText}>Start →</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Pagination Dots ── */}
        <View style={styles.pagination}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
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
    paddingTop: Platform.OS === 'android' ? 50 : 12,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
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
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
    marginTop: 2,
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 22,
    color: '#64748B',
    fontWeight: '600',
  },
  // ── Disclaimer ──
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#FDE68A',
  },
  disclaimerIcon: {
    marginRight: 8,
  },
  disclaimerIconText: {
    fontSize: 14,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#92400E',
    fontWeight: '500',
  },
  // ── Scroll ──
  scrollView: {
    flex: 1,
    padding: 20,
  },
  // ── Section Title ──
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 16,
    marginTop: 8,
  },
  // ── Lesson Card ──
  lessonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  lessonAccent: {
    width: 5,
  },
  lessonContent: {
    flex: 1,
    padding: 18,
  },
  lessonTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  lessonTagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  lessonTag: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  durationBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  durationText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  lessonBody: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  lessonIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  lessonIcon: {
    fontSize: 28,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  lessonSubtitle: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 19,
    fontWeight: '500',
  },
  // ── Progress ──
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '700',
  },
  // ── Quick Actions ──
  actionRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 32,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  actionIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionIcon: {
    fontSize: 26,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 12,
  },
  actionCta: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 10,
  },
  actionCtaText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  // ── Pagination ──
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#5B9BD5',
  },
});
