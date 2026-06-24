import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
  Image,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  Animated,
  Platform,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/types';
import BottomNav from '../components/BottomNav';
import FinnyTutor from '../components/FinnyTutor';
import { useLesson } from '../hooks/useLessons';
import { useCompleteLesson } from '../hooks/useLessons';
import { useUserStore } from '../store/userStore';
import { useLessonQuizzes } from '../hooks/useQuiz';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'EnhancedLesson'>;
type LessonRouteProp = RouteProp<RootStackParamList, 'EnhancedLesson'>;

const screenWidth = Dimensions.get('window').width;

// Category icon & color mapping
const CATEGORY_THEMES: Record<string, { emoji: string; gradient: [string, string]; accent: string }> = {
  basics: { emoji: '📘', gradient: ['#4F8EF7', '#2D6FE0'], accent: '#4F8EF7' },
  equity: { emoji: '📈', gradient: ['#10B981', '#059669'], accent: '#10B981' },
  debt: { emoji: '🏦', gradient: ['#6366F1', '#4F46E5'], accent: '#6366F1' },
  mutual_funds: { emoji: '💼', gradient: ['#F59E0B', '#D97706'], accent: '#F59E0B' },
  tax: { emoji: '🧾', gradient: ['#EF4444', '#DC2626'], accent: '#EF4444' },
  insurance: { emoji: '🛡️', gradient: ['#14B8A6', '#0D9488'], accent: '#14B8A6' },
  risk: { emoji: '⚖️', gradient: ['#8B5CF6', '#7C3AED'], accent: '#8B5CF6' },
  default: { emoji: '📚', gradient: ['#5B9BD5', '#3B82C4'], accent: '#5B9BD5' },
};

const getDifficultyConfig = (difficulty: string) => {
  switch (difficulty?.toLowerCase()) {
    case 'beginner': return { label: 'Beginner', color: '#10B981', bg: '#ECFDF5', emoji: '🌱' };
    case 'intermediate': return { label: 'Intermediate', color: '#F59E0B', bg: '#FFFBEB', emoji: '🌿' };
    case 'advanced': return { label: 'Advanced', color: '#EF4444', bg: '#FEF2F2', emoji: '🌳' };
    default: return { label: 'Beginner', color: '#10B981', bg: '#ECFDF5', emoji: '🌱' };
  }
};

export default function EnhancedLessonScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<LessonRouteProp>();
  const lessonId = route.params?.lessonId;
  const { lesson, isLoading } = useLesson(lessonId || '');
  const completeLesson = useCompleteLesson();
  const { user } = useUserStore();
  const { quizzes } = useLessonQuizzes(lessonId || '');

  const [readAloudVisible, setReadAloudVisible] = useState(false);

  // Animations
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isLoading && lesson) {
      Animated.stagger(150, [
        Animated.spring(headerAnim, { toValue: 1, tension: 50, friction: 10, useNativeDriver: true }),
        Animated.spring(contentAnim, { toValue: 1, tension: 50, friction: 10, useNativeDriver: true }),
        Animated.spring(buttonAnim, { toValue: 1, tension: 50, friction: 10, useNativeDriver: true }),
      ]).start();
    }
  }, [isLoading, lesson]);

  const handleComplete = async () => {
    if (!lessonId || !lesson) return;
    completeLesson.mutate(
      { lessonId, score: 100, xpReward: lesson.xp_reward },
      {
        onSuccess: () => {
          const hasQuiz = quizzes && quizzes.length > 0;
          if (hasQuiz) {
            navigation.navigate('QuizLesson', { quizId: quizzes[0].id });
          } else {
            navigation.goBack();
          }
        },
      }
    );
  };

  if (!lessonId) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorEmoji}>🔍</Text>
          <Text style={styles.errorTitle}>Lesson not found</Text>
          <Text style={styles.errorText}>This lesson might have been moved or deleted.</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.errorButton}>
            <Text style={styles.errorButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (isLoading || !lesson) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color="#5B9BD5" />
            <Text style={styles.loadingText}>Loading your lesson...</Text>
            <View style={styles.loadingDots}>
              <View style={[styles.loadingDot, { backgroundColor: '#5B9BD5' }]} />
              <View style={[styles.loadingDot, { backgroundColor: '#5B9BD5', opacity: 0.6 }]} />
              <View style={[styles.loadingDot, { backgroundColor: '#5B9BD5', opacity: 0.3 }]} />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const content = lesson.content?.sections || [];
  const categoryTheme = CATEGORY_THEMES[lesson.category] || CATEGORY_THEMES.default;
  const difficultyConfig = getDifficultyConfig(lesson.difficulty);
  const accent = categoryTheme.accent;

  // Render a content section based on its type
  const renderSection = (section: any, idx: number) => {
    if (section.type === 'text') {
      return (
        <View key={idx} style={styles.textSection}>
          {section.heading && (
            <View style={styles.sectionHeadingRow}>
              <View style={[styles.sectionHeadingDot, { backgroundColor: accent }]} />
              <Text style={styles.sectionHeading}>{section.heading}</Text>
            </View>
          )}
          <Text style={styles.sectionText}>{section.content}</Text>
        </View>
      );
    }

    if (section.type === 'bullet_points') {
      return (
        <View key={idx} style={styles.bulletsSection}>
          {section.heading && (
            <View style={styles.sectionHeadingRow}>
              <View style={[styles.sectionHeadingDot, { backgroundColor: accent }]} />
              <Text style={styles.sectionHeading}>{section.heading}</Text>
            </View>
          )}
          {section.items?.map((item: string, i: number) => (
            <View key={i} style={styles.bulletItem}>
              <View style={[styles.bulletDot, { backgroundColor: accent }]}>
                <Text style={styles.bulletDotText}>{i + 1}</Text>
              </View>
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>
      );
    }

    if (section.type === 'example') {
      return (
        <View key={idx} style={[styles.exampleCard, { borderLeftColor: accent }]}>
          <View style={styles.exampleHeader}>
            <View style={[styles.exampleBadge, { backgroundColor: accent + '18' }]}>
              <Text style={styles.exampleBadgeEmoji}>💡</Text>
              <Text style={[styles.exampleBadgeText, { color: accent }]}>Example</Text>
            </View>
          </View>
          <Text style={styles.exampleContent}>{section.content}</Text>
        </View>
      );
    }

    if (section.type === 'key_point' || section.type === 'highlight') {
      return (
        <View key={idx} style={[styles.keyPointCard, { backgroundColor: accent + '0D', borderColor: accent + '30' }]}>
          <Text style={styles.keyPointEmoji}>⭐</Text>
          <View style={styles.keyPointContent}>
            <Text style={[styles.keyPointTitle, { color: accent }]}>Key Point</Text>
            <Text style={styles.keyPointText}>{section.content}</Text>
          </View>
        </View>
      );
    }

    // Fallback: render as text
    if (section.content) {
      return (
        <View key={idx} style={styles.textSection}>
          <Text style={styles.sectionText}>{section.content}</Text>
        </View>
      );
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <Animated.View style={[
        styles.header,
        { backgroundColor: accent },
        {
          opacity: headerAnim,
          transform: [{ translateY: headerAnim.interpolate({ inputRange: [0, 1], outputRange: [-20, 0] }) }],
        },
      ]}>
        {/* Background decoration */}
        <View style={styles.headerBlob1} />
        <View style={styles.headerBlob2} />

        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerXpBadge}>
            <Text style={styles.headerXpIcon}>✨</Text>
            <Text style={styles.headerXpText}>+{lesson.xp_reward} XP</Text>
          </View>
        </View>

        <View style={styles.headerBody}>
          <Text style={styles.headerEmoji}>{categoryTheme.emoji}</Text>
          <Text style={styles.headerTitle} numberOfLines={2}>{lesson.title}</Text>
          <View style={styles.headerMeta}>
            <View style={[styles.difficultyBadge, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
              <Text style={styles.difficultyBadgeText}>{difficultyConfig.emoji} {difficultyConfig.label}</Text>
            </View>
            <View style={[styles.durationBadge, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
              <Text style={styles.durationBadgeText}>⏱ {lesson.duration_minutes || 10} min</Text>
            </View>
          </View>
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Description Card ── */}
        {lesson.description && (
          <Animated.View style={[
            styles.descriptionCard,
            {
              opacity: contentAnim,
              transform: [{ translateY: contentAnim.interpolate({ inputRange: [0, 1], outputRange: [15, 0] }) }],
            },
          ]}>
            <View style={[styles.descriptionAccent, { backgroundColor: accent }]} />
            <Text style={styles.descriptionText}>{lesson.description}</Text>
          </Animated.View>
        )}

        {/* ── Read aloud (accessibility) ── */}
        <TouchableOpacity
          style={[styles.readAloudCard, { backgroundColor: accent + '15', borderColor: accent + '35' }]}
          onPress={() => setReadAloudVisible(true)}
          activeOpacity={0.85}
        >
          <View style={[styles.readAloudCardIconWrap, { backgroundColor: accent + '25' }]}>
            <Text style={styles.readAloudCardIcon}>🔊</Text>
          </View>
          <View style={styles.readAloudCardTextWrap}>
            <Text style={[styles.readAloudCardTitle, { color: accent }]}>Read aloud</Text>
            <Text style={styles.readAloudCardSubtitle}>Listen to this lesson with word-by-word highlight</Text>
          </View>
          <Text style={[styles.readAloudCardArrow, { color: accent }]}>›</Text>
        </TouchableOpacity>

        {/* ── Main Content Sections ── */}
        <Animated.View style={[
          styles.contentContainer,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
          },
        ]}>
          <View style={styles.contentCard}>
            <View style={styles.contentCardHeader}>
              <View style={[styles.contentCardIcon, { backgroundColor: accent + '15' }]}>
                <Text style={styles.contentCardIconText}>📖</Text>
              </View>
              <View style={styles.contentCardHeaderText}>
                <Text style={styles.contentCardTitle}>Lesson Content</Text>
                <Text style={styles.contentCardSubtitle}>
                  {content.length} section{content.length !== 1 ? 's' : ''} to explore
                </Text>
              </View>
            </View>

            <View style={styles.contentDivider} />

            {content.length > 0 ? (
              content.map((section: any, idx: number) => renderSection(section, idx))
            ) : (
              <View style={styles.emptyContent}>
                <Text style={styles.emptyEmoji}>📝</Text>
                <Text style={styles.emptyText}>
                  Lesson content is being prepared. Check back soon!
                </Text>
              </View>
            )}
          </View>
        </Animated.View>

        {/* ── Key Takeaway Card ── */}
        <View style={styles.takeawayCard}>
          <View style={[styles.takeawayStripe, { backgroundColor: accent }]} />
          <View style={styles.takeawayContent}>
            <View style={styles.takeawayHeader}>
              <Text style={styles.takeawayEmoji}>🧠</Text>
              <Text style={[styles.takeawayTitle, { color: accent }]}>Remember This</Text>
            </View>
            <Text style={styles.takeawayText}>
              {lesson.description
                ? `Understanding "${lesson.title}" is a key step in your financial literacy journey. Keep practicing!`
                : 'Every lesson brings you closer to financial independence. Keep learning!'}
            </Text>
          </View>
        </View>

        {/* ── Practice Card with Mascot ── */}
        <View style={[styles.practiceCard, { backgroundColor: accent + '0A' }]}>
          <Image
            source={require('../../photos/mascott poses/professor1.png')}
            style={styles.practiceMascot}
            resizeMode="contain"
          />
          <View style={styles.practiceContent}>
            <Text style={styles.practiceTitle}>
              {quizzes && quizzes.length > 0 ? '🎯 Ready for the Quiz?' : '✅ Ready to Wrap Up?'}
            </Text>
            <Text style={styles.practiceText}>
              {quizzes && quizzes.length > 0
                ? 'Test what you just learned with an interactive quiz!'
                : 'Mark this lesson complete to earn your XP reward!'}
            </Text>
          </View>
        </View>

        {/* ── XP Reward Card ── */}
        <View style={styles.xpRewardCard}>
          <View style={styles.xpRewardLeft}>
            <View style={[styles.xpRewardCircle, { backgroundColor: accent + '18' }]}>
              <Text style={styles.xpRewardCircleText}>🏆</Text>
            </View>
            <View>
              <Text style={styles.xpRewardLabel}>Complete to earn</Text>
              <Text style={[styles.xpRewardValue, { color: accent }]}>+{lesson.xp_reward} XP</Text>
            </View>
          </View>
          <View style={[styles.xpRewardBadge, { backgroundColor: accent + '12' }]}>
            <Text style={[styles.xpRewardBadgeText, { color: accent }]}>Reward</Text>
          </View>
        </View>

        {/* ── Action Button ── */}
        <Animated.View style={[
          styles.actionButtonContainer,
          {
            opacity: buttonAnim,
            transform: [{ translateY: buttonAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
          },
        ]}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: accent }, completeLesson.isPending && { opacity: 0.6 }]}
            onPress={handleComplete}
            activeOpacity={0.8}
            disabled={completeLesson.isPending}
          >
            {completeLesson.isPending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <View style={styles.actionButtonInner}>
                <Text style={styles.actionButtonText}>
                  {quizzes && quizzes.length > 0 ? 'Take the Quiz' : 'Mark as Complete'}
                </Text>
                <Text style={styles.actionButtonArrow}>→</Text>
              </View>
            )}
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <FinnyTutor
        mode="lesson"
        accentColor={accent}
        lessonTitle={lesson.title}
        lessonDescription={lesson.description}
        sections={content}
      />

      <BottomNav active="LearningMap" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  // ── Loading & Error States ──
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    width: '100%',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748B',
    fontWeight: '600',
  },
  loadingDots: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 6,
  },
  loadingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  errorButton: {
    backgroundColor: '#5B9BD5',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 16,
  },
  errorButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  // ── Header ──
  header: {
    paddingTop: Platform.OS === 'android' ? 16 : 8,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
    position: 'relative',
  },
  headerBlob1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -80,
    right: -40,
  },
  headerBlob2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -40,
    left: -20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  headerXpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  headerXpIcon: {
    fontSize: 14,
    marginRight: 5,
  },
  headerXpText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  headerBody: {
    paddingTop: 4,
  },
  headerEmoji: {
    fontSize: 36,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 30,
    marginBottom: 12,
  },
  headerMeta: {
    flexDirection: 'row',
    gap: 10,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  difficultyBadgeText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  durationBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  durationBadgeText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  // ── Scroll ──
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  // ── Description Card ──
  descriptionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  descriptionAccent: {
    width: 4,
    borderRadius: 2,
    marginRight: 14,
  },
  descriptionText: {
    flex: 1,
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
    fontWeight: '500',
  },
  // ── Content Container ──
  contentContainer: {
    marginBottom: 20,
  },
  contentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  contentCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contentCardHeaderText: {
    flex: 1,
  },
  readAloudCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
    marginBottom: 20,
    borderWidth: 1.5,
  },
  readAloudCardIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  readAloudCardIcon: {
    fontSize: 24,
  },
  readAloudCardTextWrap: {
    flex: 1,
  },
  readAloudCardTitle: {
    fontSize: 17,
    fontWeight: '800',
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
    marginLeft: 8,
  },
  contentCardIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  contentCardIconText: {
    fontSize: 24,
  },
  contentCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  contentCardSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '500',
  },
  contentDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 18,
  },
  // ── Text Section ──
  textSection: {
    marginBottom: 18,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionHeadingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
  },
  sectionText: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 24,
    fontWeight: '400',
  },
  // ── Bullets Section ──
  bulletsSection: {
    marginBottom: 18,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bulletDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 1,
  },
  bulletDotText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '800',
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: '#334155',
    lineHeight: 23,
    fontWeight: '500',
  },
  // ── Example Card ──
  exampleCard: {
    backgroundColor: '#FEFCE8',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    borderLeftWidth: 4,
  },
  exampleHeader: {
    marginBottom: 10,
  },
  exampleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  exampleBadgeEmoji: {
    fontSize: 14,
    marginRight: 5,
  },
  exampleBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  exampleContent: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 22,
    fontWeight: '500',
  },
  // ── Key Point Card ──
  keyPointCard: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1.5,
    alignItems: 'flex-start',
  },
  keyPointEmoji: {
    fontSize: 22,
    marginRight: 12,
    marginTop: 2,
  },
  keyPointContent: {
    flex: 1,
  },
  keyPointTitle: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  keyPointText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 22,
    fontWeight: '500',
  },
  // ── Empty Content ──
  emptyContent: {
    alignItems: 'center',
    padding: 24,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22,
  },
  // ── Takeaway Card ──
  takeawayCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 20,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  takeawayStripe: {
    width: 5,
  },
  takeawayContent: {
    flex: 1,
    padding: 18,
  },
  takeawayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  takeawayEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  takeawayTitle: {
    fontSize: 15,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  takeawayText: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 22,
    fontWeight: '500',
  },
  // ── Practice Card ──
  practiceCard: {
    flexDirection: 'row',
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  practiceMascot: {
    width: 70,
    height: 70,
    marginRight: 16,
  },
  practiceContent: {
    flex: 1,
  },
  practiceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  practiceText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
    fontWeight: '500',
  },
  // ── XP Reward Card ──
  xpRewardCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  xpRewardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  xpRewardCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  xpRewardCircleText: {
    fontSize: 24,
  },
  xpRewardLabel: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '500',
    marginBottom: 2,
  },
  xpRewardValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  xpRewardBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  xpRewardBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // ── Action Button ──
  actionButtonContainer: {
    marginBottom: 8,
  },
  actionButton: {
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  actionButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
    marginRight: 8,
    letterSpacing: 0.3,
  },
  actionButtonArrow: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  // ── Bottom Spacer ──
  bottomSpacer: {
    height: 20,
  },
});
