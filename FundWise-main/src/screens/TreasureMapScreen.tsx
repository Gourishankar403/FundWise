import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, SafeAreaView, Image, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import BottomNav from '../components/BottomNav';
import { useLessonsWithProgress } from '../hooks/useLessons';
import { useUserStore } from '../store/userStore';
import { useCategories } from '../hooks/useCategories';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'LearningMap'>;

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const LESSON_ICONS = ['💰', '📚', '📊', '🏦', '💡', '🎯', '📈', '🏆'];

export default function TreasureMapScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useUserStore();
  const { lessons, isLoading } = useLessonsWithProgress();
  const { categories, isLoading: categoriesLoading } = useCategories();

  // Build learning path from Supabase lessons
  const learningPath = React.useMemo(() => {
    if (!lessons || lessons.length === 0) return [];
    const categoryOrder = (categories || []).map((category) => category.id);
    const orderedLessons = [...lessons].sort((a, b) => {
      const aCategoryIndex = categoryOrder.indexOf(a.category_id || '');
      const bCategoryIndex = categoryOrder.indexOf(b.category_id || '');
      const aCategoryRank = aCategoryIndex === -1 ? Number.MAX_SAFE_INTEGER : aCategoryIndex;
      const bCategoryRank = bCategoryIndex === -1 ? Number.MAX_SAFE_INTEGER : bCategoryIndex;
      if (aCategoryRank !== bCategoryRank) return aCategoryRank - bCategoryRank;
      return (a.order_index || 0) - (b.order_index || 0);
    });

    const worldOrder: string[] = [];
    const lessonsByWorld: Record<string, typeof orderedLessons> = {};

    orderedLessons.forEach((lesson) => {
      const worldKey = lesson.category_id || 'uncategorized';
      if (!lessonsByWorld[worldKey]) {
        lessonsByWorld[worldKey] = [];
        worldOrder.push(worldKey);
      }
      lessonsByWorld[worldKey].push(lesson);
    });

    const worldCompleted: Record<string, boolean> = {};
    worldOrder.forEach((worldKey) => {
      worldCompleted[worldKey] = lessonsByWorld[worldKey].every((lesson) => lesson.progress?.completed);
    });

    const worldUnlocked: Record<string, boolean> = {};
    worldOrder.forEach((worldKey, index) => {
      if (index === 0) {
        worldUnlocked[worldKey] = true;
      } else {
        const prevWorld = worldOrder[index - 1];
        worldUnlocked[worldKey] = worldCompleted[prevWorld];
      }
    });

    const path: any[] = [];
    orderedLessons.forEach((lesson, index) => {
      const isCompleted = lesson.progress?.completed || false;
      const worldKey = lesson.category_id || 'uncategorized';
      const isWorldUnlocked = worldUnlocked[worldKey];
      const prevLesson = orderedLessons[index - 1];
      const prevWorldKey = prevLesson ? (prevLesson.category_id || 'uncategorized') : null;
      const isLocked = !isWorldUnlocked || (!!prevLesson && prevWorldKey === worldKey && !prevLesson.progress?.completed);
      const top = 80 + index * 100;
      const left = index % 2 === 0 ? 40 : 120;
      path.push({
        id: lesson.id,
        type: 'lesson',
        unlocked: !isLocked,
        completed: isCompleted,
        position: { top, left },
        icon: isLocked ? '🔒' : LESSON_ICONS[index % LESSON_ICONS.length],
        title: lesson.title,
      });
      if (index < orderedLessons.length - 1) {
        path.push({
          id: `check-${lesson.id}`,
          type: 'checkpoint',
          unlocked: !isLocked,
          completed: isCompleted,
          position: { top: top + 50, left: left + 40 },
          icon: isCompleted ? '✅' : '○',
        });
      }
    });
    path.push({
      id: 'treasure',
      type: 'treasure',
      unlocked: orderedLessons.every((l) => l.progress?.completed),
      completed: orderedLessons.every((l) => l.progress?.completed),
      position: { top: 80 + orderedLessons.length * 100, left: 80 },
      icon: '🏆',
      title: 'Mastery!',
    });
    return path;
  }, [lessons, categories]);

  const mascotPosition = React.useMemo(() => {
    if (!learningPath.length) return { top: 300, left: 20 };
    const nextLesson = learningPath.find((node) => node.type === 'lesson' && node.unlocked && !node.completed);
    if (nextLesson) {
      return { top: Math.max(60, nextLesson.position.top - 70), left: Math.max(10, nextLesson.position.left - 60) };
    }
    const lastLesson = learningPath.filter((node) => node.type === 'lesson').slice(-1)[0];
    if (lastLesson) {
      return { top: lastLesson.position.top - 60, left: lastLesson.position.left - 60 };
    }
    return { top: 300, left: 20 };
  }, [learningPath]);

  if (isLoading || categoriesLoading || !user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.mapContainer, { justifyContent: 'center', alignItems: 'center' }]}>
          <ActivityIndicator size="large" color="#5C4033" />
          <Text style={styles.subtitle}>Loading your journey...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerGlow} />
        <View style={styles.headerGlowTwo} />
        <View style={styles.headerTopRow}>
          <View>
            <Text style={styles.kicker}>Investor Trail</Text>
            <Text style={styles.title}>Learning Journey</Text>
            <Text style={styles.subtitle}>📍 {user.name}'s Path • Grow your money skills</Text>
          </View>
          <View style={styles.progressPill}>
            <Text style={styles.progressPillText}>
              {lessons?.filter((l) => l.progress?.completed).length || 0}/{lessons?.length || 0}
            </Text>
            <Text style={styles.progressPillLabel}>Lessons</Text>
          </View>
        </View>
        <View style={styles.headerBadgeRow}>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>💰 Smart Streak</Text>
          </View>
          <View style={[styles.headerBadge, styles.headerBadgeAlt]}>
            <Text style={styles.headerBadgeTextAlt}>📈 Level Up</Text>
          </View>
          <View style={[styles.headerBadge, styles.headerBadgeBright]}>
            <Text style={styles.headerBadgeText}>✨ Bonus XP</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.mapContainer}>
          {/* Floating market dots */}
          <View style={styles.dotLayer}>
            <View style={[styles.dot, styles.dotOne]} />
            <View style={[styles.dot, styles.dotTwo]} />
            <View style={[styles.dot, styles.dotThree]} />
            <View style={[styles.dot, styles.dotFour]} />
          </View>
          {/* Sparkle decals */}
          <Text style={[styles.sparkle, styles.sparkleOne]}>✨</Text>
          <Text style={[styles.sparkle, styles.sparkleTwo]}>✦</Text>
          <Text style={[styles.sparkle, styles.sparkleThree]}>✺</Text>
          {/* Animated Path SVG - Dotted line connecting nodes */}
          {learningPath.map((node: any, index: number) => {
            if (index < learningPath.length - 1) {
              const nextNode = learningPath[index + 1];
              const isCompleted = node.completed && nextNode.completed;
              
              return React.createElement(View, {
                key: `path-${node.id}`,
                style: [
                  styles.pathLine,
                  {
                    top: node.position.top + 35,
                    left: node.position.left + 35,
                    height: nextNode.position.top - node.position.top,
                    transform: [
                      {
                        rotate: nextNode.position.left > node.position.left ? '30deg' : '-30deg'
                      }
                    ],
                  },
                  isCompleted ? styles.pathLineCompleted : styles.pathLineLocked,
                ],
              });
            }
            return null;
          })}

          {/* Learning Nodes */}
          {learningPath.map((node: any) => (
            <TouchableOpacity
              key={node.id}
              style={[
                styles.node,
                {
                  top: node.position.top,
                  left: node.position.left,
                },
              ]}
              onPress={() => {
                if (node.unlocked && node.type === 'lesson' && node.id !== 'treasure') {
                  navigation.navigate('EnhancedLesson', { lessonId: node.id });
                }
              }}
              activeOpacity={node.unlocked ? 0.7 : 1}
            >
              {/* Node Circle */}
              <View style={[
                styles.nodeCircle,
                node.completed && styles.nodeCircleCompleted,
                !node.unlocked && styles.nodeCircleLocked,
                node.type === 'treasure' && styles.nodeCircleTreasure,
              ]}>
                <Text style={styles.nodeIcon}>{node.icon}</Text>
                
                {/* Checkmark for completed */}
                {node.completed && node.type !== 'checkpoint' && (
                  <View style={styles.completedBadge}>
                    <Text style={styles.completedBadgeText}>✓</Text>
                  </View>
                )}
              </View>

              {/* Node Label */}
              {node.title && (
                <View style={styles.nodeLabel}>
                  <Text style={[
                    styles.nodeLabelText,
                    !node.unlocked && styles.nodeLabelTextLocked
                  ]}>
                    {node.title}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}

          {/* Mascot at Current Position */}
          <View style={[styles.mascotContainer, mascotPosition]}>
            <Image 
              source={require('../../photos/mascott poses/guide.png')}
              style={styles.mascot}
              resizeMode="contain"
            />
            <View style={styles.mascotBubble}>
              <Text style={styles.mascotBubbleText}>Next stop: wealth!</Text>
            </View>
          </View>

          {/* Treasure Chest at the End */}
          <View style={[styles.treasureChest, { top: 950, left: 60 }]}>
            <Text style={styles.treasureIcon}>🎁</Text>
            <Text style={styles.treasureText}>Unlock all investing worlds!</Text>
            <Text style={styles.treasureSubtext}>Collect rewards and badges</Text>
          </View>

          {/* Market Decorations */}
          <Text style={[styles.cloud, { top: 150, right: 20 }]}>💹</Text>
          <Text style={[styles.cloud, { top: 350, left: 20 }]}>💵</Text>
          <Text style={[styles.cloud, { top: 550, right: 30 }]}>🪙</Text>
          <Text style={[styles.cloud, { top: 750, left: 30 }]}>📊</Text>
        </View>
      </ScrollView>
      
      <BottomNav active="LearningMap" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F2',
  },
  header: {
    backgroundColor: '#E6F4EA',
    paddingTop: 56,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    overflow: 'hidden',
  },
  headerGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#D9F2E3',
    top: -110,
    right: -90,
  },
  headerGlowTwo: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#FDE68A',
    bottom: -90,
    left: -60,
    opacity: 0.8,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  kicker: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E6F4B',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  progressPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 2,
    borderColor: '#CDEBD1',
    alignItems: 'center',
  },
  progressPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E6F4B',
  },
  progressPillLabel: {
    fontSize: 10,
    color: '#4B7B63',
    marginTop: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#4B7B63',
    marginTop: 6,
  },
  headerBadgeRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 8,
    flexWrap: 'wrap',
  },
  headerBadge: {
    backgroundColor: '#1F2937',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  headerBadgeAlt: {
    backgroundColor: '#FBBF24',
  },
  headerBadgeBright: {
    backgroundColor: '#22C55E',
  },
  headerBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerBadgeTextAlt: {
    fontSize: 11,
    fontWeight: '700',
    color: '#111827',
  },
  scrollView: {
    flex: 1,
  },
  mapContainer: {
    minHeight: SCREEN_HEIGHT * 2,
    padding: 20,
    position: 'relative',
    backgroundColor: '#F4F7F2',
  },
  sparkle: {
    position: 'absolute',
    fontSize: 16,
    color: '#F59E0B',
    opacity: 0.8,
  },
  sparkleOne: {
    top: 120,
    left: 14,
  },
  sparkleTwo: {
    top: 420,
    right: 24,
  },
  sparkleThree: {
    top: 680,
    left: 30,
  },
  dotLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 900,
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D9F2E3',
    opacity: 0.7,
  },
  dotOne: {
    top: 60,
    left: 24,
  },
  dotTwo: {
    top: 240,
    right: 30,
  },
  dotThree: {
    top: 520,
    left: 40,
  },
  dotFour: {
    top: 760,
    right: 50,
  },
  pathLine: {
    position: 'absolute',
    width: 4,
    borderStyle: 'dotted',
    borderWidth: 3,
    borderColor: '#B9E0C7',
  },
  pathLineCompleted: {
    borderColor: '#22C55E',
    borderStyle: 'solid',
  },
  pathLineLocked: {
    borderColor: '#D3D3D3',
  },
  node: {
    position: 'absolute',
    alignItems: 'center',
    width: 70,
  },
  nodeCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#CDEBD1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  nodeCircleCompleted: {
    backgroundColor: '#E9F9EE',
    borderColor: '#22C55E',
  },
  nodeCircleLocked: {
    backgroundColor: '#E0E0E0',
    borderColor: '#BDBDBD',
  },
  nodeCircleTreasure: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 5,
    borderColor: '#FFD700',
    backgroundColor: '#FFF9E6',
  },
  nodeIcon: {
    fontSize: 32,
  },
  completedBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  completedBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  nodeLabel: {
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CDEBD1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nodeLabelText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  nodeLabelTextLocked: {
    color: '#999',
  },
  mascotContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  mascot: {
    width: 80,
    height: 80,
  },
  mascotBubble: {
    marginTop: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CDEBD1',
  },
  mascotBubbleText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1E6F4B',
  },
  treasureChest: {
    position: 'absolute',
    alignItems: 'center',
    backgroundColor: '#FFF7E6',
    padding: 20,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  treasureIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  treasureText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#5C4033',
    textAlign: 'center',
    marginBottom: 4,
  },
  treasureSubtext: {
    fontSize: 12,
    color: '#8B6F47',
    textAlign: 'center',
  },
  cloud: {
    position: 'absolute',
    fontSize: 40,
    opacity: 0.3,
  },
});
