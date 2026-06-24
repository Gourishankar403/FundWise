/**
 * Example Lessons Screen
 * 
 * Reference implementation for fetching and displaying lessons from Supabase.
 * Features a modern, polished UI with progress tracking and user stats.
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useLessonsWithProgress, useCompleteLesson } from '../hooks/useLessons';
import { useUserStore } from '../store/userStore';

const getDifficultyConfig = (difficulty: string) => {
  switch (difficulty) {
    case 'beginner': return { emoji: '🌱', color: '#10B981', bg: '#ECFDF5' };
    case 'intermediate': return { emoji: '🌿', color: '#F59E0B', bg: '#FFFBEB' };
    case 'advanced': return { emoji: '🌳', color: '#EF4444', bg: '#FEF2F2' };
    default: return { emoji: '📖', color: '#6366F1', bg: '#EEF2FF' };
  }
};

export default function ExampleLessonsScreen({ navigation }: any) {
  const { lessons, isLoading } = useLessonsWithProgress();
  const { user } = useUserStore();
  const completeLesson = useCompleteLesson();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <View style={styles.loadingCard}>
          <ActivityIndicator size="large" color="#5B9BD5" />
          <Text style={styles.loadingText}>Loading lessons...</Text>
        </View>
      </View>
    );
  }

  const handleCompleteLesson = (lessonId: string, xpReward: number) => {
    completeLesson.mutate(
      { lessonId, score: 100, xpReward },
      {
        onSuccess: () => {
          alert(`Lesson completed! +${xpReward} XP`);
        },
        onError: (error) => {
          alert('Failed to complete lesson: ' + error.message);
        },
      }
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>Learning Path</Text>
        <Text style={styles.subtitle}>Master financial concepts step by step</Text>
        {user && (
          <View style={styles.userStats}>
            <View style={[styles.statChip, { backgroundColor: '#EFF6FF' }]}>
              <Text style={styles.statChipText}>⭐ Level {user.level}</Text>
            </View>
            <View style={[styles.statChip, { backgroundColor: '#F0FDF4' }]}>
              <Text style={styles.statChipText}>💎 {user.xp} XP</Text>
            </View>
            <View style={[styles.statChip, { backgroundColor: '#FFFBEB' }]}>
              <Text style={styles.statChipText}>🔥 {user.streak} days</Text>
            </View>
          </View>
        )}
      </View>

      {/* ── Empty State ── */}
      {lessons && lessons.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>📚</Text>
          <Text style={styles.emptyTitle}>No Lessons Available</Text>
          <Text style={styles.emptyText}>
            Make sure you've run the seed.sql script in Supabase to populate lessons.
          </Text>
        </View>
      )}

      {/* ── Lesson Cards ── */}
      {lessons?.map((lesson: any, index: number) => {
        const isCompleted = lesson.progress?.completed || false;
        const isLocked = index > 0 && !lessons[index - 1]?.progress?.completed;
        const diff = getDifficultyConfig(lesson.difficulty);

        return (
          <TouchableOpacity
            key={lesson.id}
            style={[
              styles.lessonCard,
              isCompleted && styles.lessonCardCompleted,
              isLocked && styles.lessonCardLocked,
            ]}
            onPress={() => {
              if (!isLocked) {
                navigation.navigate('Lesson', { lessonId: lesson.id });
              }
            }}
            disabled={isLocked}
            activeOpacity={0.8}
          >
            {/* Accent stripe */}
            <View style={[styles.lessonAccent, { backgroundColor: isCompleted ? '#10B981' : isLocked ? '#CBD5E1' : diff.color }]} />

            <View style={styles.lessonContent}>
              <View style={styles.lessonHeader}>
                {/* Icon */}
                <View style={[styles.lessonIcon, {
                  backgroundColor: isCompleted ? '#DCFCE7' : isLocked ? '#F1F5F9' : diff.bg,
                }]}>
                  <Text style={styles.lessonIconText}>
                    {isCompleted ? '✓' : isLocked ? '🔒' : '📚'}
                  </Text>
                </View>

                {/* Info */}
                <View style={styles.lessonInfo}>
                  <Text style={[styles.lessonTitle, isLocked && styles.lockedText]}>
                    {lesson.title}
                  </Text>
                  <Text style={styles.lessonDescription} numberOfLines={2}>
                    {lesson.description}
                  </Text>
                  <View style={styles.lessonMeta}>
                    <View style={[styles.metaBadge, { backgroundColor: diff.bg }]}>
                      <Text style={[styles.metaText, { color: diff.color }]}>
                        {diff.emoji} {lesson.difficulty}
                      </Text>
                    </View>
                    <View style={[styles.metaBadge, { backgroundColor: '#FEF3C7' }]}>
                      <Text style={[styles.metaText, { color: '#D97706' }]}>
                        +{lesson.xp_reward} XP
                      </Text>
                    </View>
                    <Text style={styles.lessonCategory}>
                      {lesson.category?.toUpperCase()}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Complete button */}
              {!isCompleted && !isLocked && user && (
                <TouchableOpacity
                  style={[styles.completeButton, { backgroundColor: diff.color }]}
                  onPress={(e) => {
                    e.stopPropagation();
                    handleCompleteLesson(lesson.id, lesson.xp_reward);
                  }}
                  disabled={completeLesson.isPending}
                >
                  <Text style={styles.completeButtonText}>
                    {completeLesson.isPending ? 'Completing...' : 'Mark as Complete'}
                  </Text>
                </TouchableOpacity>
              )}

              {/* Score */}
              {isCompleted && lesson.progress?.score && (
                <View style={styles.scoreContainer}>
                  <Text style={styles.scoreText}>
                    ✅ Score: {lesson.progress.score}%
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        );
      })}

      {/* ── Footer ── */}
      <View style={styles.footer}>
        <Text style={styles.footerEmoji}>🚀</Text>
        <Text style={styles.footerText}>
          Complete lessons to earn XP and unlock new content!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 40,
  },
  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#64748B',
    fontWeight: '600',
  },
  // ── Header ──
  header: {
    padding: 24,
    paddingTop: Platform.OS === 'android' ? 56 : 60,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '500',
    marginBottom: 16,
  },
  userStats: {
    flexDirection: 'row',
    gap: 10,
  },
  statChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  statChipText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
  },
  // ── Empty State ──
  emptyState: {
    padding: 48,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 21,
  },
  // ── Lesson Card ──
  lessonCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 20,
    overflow: 'hidden',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  lessonCardCompleted: {
    borderWidth: 0,
  },
  lessonCardLocked: {
    opacity: 0.55,
  },
  lessonAccent: {
    width: 5,
  },
  lessonContent: {
    flex: 1,
    padding: 18,
  },
  lessonHeader: {
    flexDirection: 'row',
    gap: 14,
  },
  lessonIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lessonIconText: {
    fontSize: 24,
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
  lockedText: {
    color: '#94A3B8',
  },
  lessonDescription: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 10,
    lineHeight: 19,
    fontWeight: '500',
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  metaBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  metaText: {
    fontSize: 11,
    fontWeight: '700',
  },
  lessonCategory: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  // ── Complete Button ──
  completeButton: {
    marginTop: 14,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  // ── Score ──
  scoreContainer: {
    marginTop: 14,
    paddingVertical: 10,
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  scoreText: {
    color: '#16A34A',
    fontSize: 14,
    fontWeight: '700',
  },
  // ── Footer ──
  footer: {
    padding: 32,
    alignItems: 'center',
  },
  footerEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 21,
  },
});
