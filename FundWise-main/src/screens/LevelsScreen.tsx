import React, { useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  ActivityIndicator,
  Image,
  Animated,
} from 'react-native';
import { animated, useSpring, useTrail } from '@react-spring/native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useLevels } from '../hooks/useLearning';
import { haptics } from '../lib/haptics';
import { LevelWithProgress } from '../types';
import BottomNav from '../components/BottomNav';
import { LinearGradient } from 'expo-linear-gradient';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Levels'>;
type RouteType = RouteProp<RootStackParamList, 'Levels'>;

const THEME = {
  brand: '#C8ECD0',
  brandStrong: '#6FC48E',
  brandDeep: '#3E9D67',
  brandLight: '#EAF9EE',
  white: '#FFFFFF',
  background: '#F4FFF6',
  textStrong: '#123B27',
  textBody: '#2D5B45',
  textMuted: '#789786',
  locked: '#D5DADF',
  shadow: '#0E4B2F',
};

const LEVEL_ICONS: Record<string, string[]> = {
  easy: ['📗', '🪙', '📈', '💵', '🏦'],
  medium: ['💹', '📊', '🧾', '💡', '⚡'],
  hard: ['🏆', '🎯', '🛡️', '🌍', '💎'],
};

const withAlpha = (hex: string, opacity: number): string => {
  const alpha = Math.round(Math.max(0, Math.min(1, opacity)) * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex}${alpha}`;
};

const LevelCard = ({
  level,
  index,
  worldColor,
  onPress,
}: {
  level: LevelWithProgress;
  index: number;
  worldColor: string;
  onPress: () => void;
}) => {
  const isLocked = level.status === 'locked';
  const isCompleted = level.status === 'completed';
  const isInProgress = level.status === 'in_progress';
  const isBoss = level.is_boss_level;

  const iconSet = LEVEL_ICONS[level.difficulty] || LEVEL_ICONS.easy;
  const icon = isLocked ? '🔒' : level.icon || iconSet[index % iconSet.length];

  const cardScale = useRef(new Animated.Value(1)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isInProgress) {
      pulse.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.08, duration: 650, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 650, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [isInProgress, pulse]);

  const onPressIn = () => {
    Animated.spring(cardScale, {
      toValue: 0.985,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(cardScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 20,
      bounciness: 8,
    }).start();
  };

  const difficultyChip = (() => {
    if (level.difficulty === 'hard') {
      return { label: 'Boss Prep', bg: '#97EDB4', text: '#124E2F' };
    }
    if (level.difficulty === 'medium') {
      return { label: 'Mid Grind', bg: '#BCEFCF', text: '#145A35' };
    }
    return { label: 'Quick Win', bg: '#DCF7E6', text: '#1C6A40' };
  })();

  const statusLabel = (() => {
    if (isLocked) return 'Locked';
    if (isCompleted) return 'Cleared';
    if (isInProgress) return 'Resume';
    return 'Start';
  })();

  const statusBg = (() => {
    if (isLocked) return '#EEF1F4';
    if (isCompleted) return withAlpha(THEME.brandStrong, 0.18);
    return withAlpha(THEME.brandDeep, 0.18);
  })();

  const rightCircleBg = (() => {
    if (isLocked) return '#DDE2E7';
    if (isCompleted) return '#22B06E';
    return THEME.brandDeep;
  })();

  return (
    <Animated.View style={[styles.levelCardWrap, { transform: [{ scale: cardScale }] }]}>
      <TouchableOpacity
        style={[
          styles.levelCard,
          isLocked && styles.levelCardLocked,
          isBoss && !isLocked && styles.levelCardBoss,
        ]}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={isLocked}
        activeOpacity={0.9}
      >
        <View style={[styles.levelTopGlow, { backgroundColor: isLocked ? '#EFF2F4' : withAlpha(THEME.brand, 0.22) }]} />
        <View style={[styles.leftRail, { backgroundColor: isLocked ? '#CDD5DD' : THEME.brandDeep }]} />

        <View style={styles.levelMainRow}>
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor: isLocked ? '#F3F5F7' : '#F0FFF4',
                borderColor: isLocked ? '#E3E7EC' : withAlpha(THEME.brandDeep, 0.28),
              },
            ]}
          >
            <Text style={styles.iconEmoji}>{icon}</Text>
            <View style={[styles.levelNumber, { backgroundColor: isLocked ? '#B8C2CC' : THEME.brandDeep }]}>
              <Text style={styles.levelNumberText}>{index + 1}</Text>
            </View>
          </View>

          <View style={styles.levelBody}>
            <View style={styles.titleRow}>
              <Text style={[styles.levelTitle, isLocked && styles.lockedText]} numberOfLines={1}>
                {level.display_name}
              </Text>
              {isBoss && !isLocked ? (
                <View style={styles.bossChip}>
                  <Text style={styles.bossChipText}>Boss</Text>
                </View>
              ) : null}
            </View>

            <View style={styles.metaRow}>
              <View style={[styles.metaChip, { backgroundColor: difficultyChip.bg }]}>
                <Text style={[styles.metaChipText, { color: difficultyChip.text }]}>{difficultyChip.label}</Text>
              </View>
              <View style={[styles.metaChip, styles.neutralChip]}>
                <Text style={[styles.metaChipText, styles.neutralChipText]}>{level.total_questions} Q</Text>
              </View>
              {!isLocked && !isCompleted ? (
                <View style={[styles.metaChip, styles.xpChip]}>
                  <Text style={styles.xpChipText}>+{level.xp_reward} XP</Text>
                </View>
              ) : null}
            </View>

            {isCompleted ? (
              <View style={styles.starRow}>
                {[1, 2, 3].map((s) => (
                  <Text key={s} style={[styles.star, s <= level.stars && styles.starActive]}>
                    ★
                  </Text>
                ))}
                {level.stars === 3 ? <Text style={styles.perfectText}>Perfect clear</Text> : null}
              </View>
            ) : (
              <View style={[styles.statusPill, { backgroundColor: statusBg }]}>
                <Text style={[styles.statusPillText, { color: isLocked ? '#738391' : THEME.brandDeep }]}>
                  {statusLabel}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.statusCol}>
            {isInProgress ? (
              <Animated.View
                style={[
                  styles.pulseRing,
                  {
                    transform: [{ scale: pulse }],
                    opacity: pulse.interpolate({
                      inputRange: [1, 1.08],
                      outputRange: [0.25, 0.08],
                    }),
                  },
                ]}
              />
            ) : null}
            <View style={[styles.statusCircle, { backgroundColor: rightCircleBg }]}>
              <Text style={styles.statusCircleText}>{isCompleted ? '✓' : isLocked ? '🔒' : '→'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomTagRow}>
          <View style={[styles.worldTag, { borderColor: withAlpha(worldColor, 0.4) }]}>
            <View style={[styles.worldTagDot, { backgroundColor: worldColor }]} />
            <Text style={styles.worldTagText}>World tone</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function LevelsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { worldId, worldName, worldColor } = route.params;
  const { levels, loading, error } = useLevels(worldId);

  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: 1, duration: 2200, useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 2200, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [float]);

  const completedCount = useMemo(() => levels.filter((l) => l.status === 'completed').length, [levels]);
  const totalStars = useMemo(() => levels.reduce((sum, l) => sum + l.stars, 0), [levels]);
  const maxStars = levels.length * 3;
  const progressPercent = levels.length > 0 ? Math.round((completedCount / levels.length) * 100) : 0;
  const bossCount = useMemo(() => levels.filter((l) => l.is_boss_level).length, [levels]);

  const headerSpring = useSpring({
    from: { opacity: 0, y: -12 },
    to: { opacity: 1, y: 0 },
  });

  const mascotSpring = useSpring({
    from: { opacity: 0, y: 16 },
    to: { opacity: 1, y: 0 },
  });

  const trail = useTrail(levels.length, {
    from: { opacity: 0, y: 12 },
    to: { opacity: 1, y: 0 },
  });

  const handleLevelPress = (level: LevelWithProgress) => {
    haptics.selection();
    navigation.navigate('LevelIntro', {
      levelId: level.id,
      levelName: level.display_name,
      worldId,
      worldColor,
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={THEME.brandDeep} />
          <Text style={styles.stateText}>Loading your level map...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerState}>
          <Text style={styles.errorEmoji}>😵</Text>
          <Text style={styles.errorTitle}>Could not load levels</Text>
          <Text style={styles.errorBody}>{error}</Text>
          <TouchableOpacity
            style={styles.errorBackButton}
            onPress={() => {
              haptics.light();
              navigation.goBack();
            }}
          >
            <Text style={styles.errorBackText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.background} />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.floatBlobA,
          { transform: [{ translateY: float.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) }] },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.floatBlobB,
          { transform: [{ translateY: float.interpolate({ inputRange: [0, 1], outputRange: [0, 8] }) }] },
        ]}
      />

      <animated.View
        style={[
          styles.headerWrap,
          { opacity: headerSpring.opacity, transform: [{ translateY: headerSpring.y }] },
        ]}
      >
        <LinearGradient
          colors={[THEME.white, THEME.brandLight, withAlpha(THEME.brand, 0.55)]}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerTopRow}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                haptics.light();
                navigation.goBack();
              }}
            >
              <Text style={styles.backIcon}>←</Text>
            </TouchableOpacity>

            <View style={styles.headerTitleCol}>
              <Text style={styles.kicker}>LEVEL QUEST</Text>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {worldName}
              </Text>
              <Text style={styles.headerSubtitle}>Finish each node and unlock boss energy.</Text>
            </View>

            <View style={styles.starsBox}>
              <Text style={styles.starsBoxTop}>⭐</Text>
              <Text style={styles.starsBoxCount}>
                {totalStars}/{maxStars}
              </Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
          </View>
          <View style={styles.progressMetaRow}>
            <Text style={styles.progressMetaText}>{completedCount}/{levels.length} cleared</Text>
            <Text style={styles.progressMetaText}>{progressPercent}%</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{completedCount}</Text>
              <Text style={styles.statLabel}>Cleared</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{levels.length - completedCount}</Text>
              <Text style={styles.statLabel}>Left</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{bossCount}</Text>
              <Text style={styles.statLabel}>Boss</Text>
            </View>
          </View>
        </LinearGradient>
      </animated.View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <animated.View
          style={[
            styles.mascotRow,
            { opacity: mascotSpring.opacity, transform: [{ translateY: mascotSpring.y }] },
          ]}
        >
          <Image
            source={require('../../photos/mascott poses/guide2.png')}
            style={styles.mascot}
            resizeMode="contain"
          />
          <View style={styles.mascotBubble}>
            <Text style={styles.mascotBubbleText}>
              {completedCount === 0
                ? 'First level first. Quick win, then stack stars.'
                : completedCount === levels.length
                  ? 'Map cleared. You absolutely cooked this world.'
                  : `${progressPercent}% done. Keep the streak hot.`}
            </Text>
          </View>
        </animated.View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Path</Text>
          <Text style={styles.sectionSub}>Tap unlocked levels to continue</Text>
        </View>

        {levels.map((level, index) => (
          <animated.View
            key={level.id}
            style={{ opacity: trail[index]?.opacity, transform: [{ translateY: trail[index]?.y }] }}
          >
            {index > 0 ? (
              <View style={styles.connectorWrap}>
                <View
                  style={[
                    styles.connector,
                    {
                      backgroundColor:
                        level.status === 'completed' || levels[index - 1]?.status === 'completed'
                          ? withAlpha(THEME.brandDeep, 0.45)
                          : '#DCE6DF',
                    },
                  ]}
                />
              </View>
            ) : null}
            <LevelCard level={level} index={index} worldColor={worldColor} onPress={() => handleLevelPress(level)} />
          </animated.View>
        ))}

        <View style={styles.trophyCard}>
          <LinearGradient
            colors={[THEME.white, THEME.brandLight]}
            style={styles.trophyGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.trophyIcon}>{completedCount === levels.length ? '🏆' : '🎯'}</Text>
            <Text style={styles.trophyTitle}>
              {completedCount === levels.length ? 'World mastered' : 'Finish the map'}
            </Text>
            <Text style={styles.trophySubtitle}>
              {completedCount === levels.length
                ? `Strong run. You grabbed ${totalStars} stars in this world.`
                : `${levels.length - completedCount} levels left before full clear.`}
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.bottomPad} />
      </ScrollView>

      <BottomNav active="LearningMap" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  centerState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  stateText: {
    marginTop: 12,
    color: THEME.textMuted,
    fontSize: 15,
    fontWeight: '600',
  },
  errorEmoji: {
    fontSize: 42,
    marginBottom: 8,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: THEME.textStrong,
    marginBottom: 4,
  },
  errorBody: {
    fontSize: 14,
    color: THEME.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  errorBackButton: {
    backgroundColor: THEME.brandDeep,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },
  errorBackText: {
    color: THEME.white,
    fontWeight: '700',
  },
  floatBlobA: {
    position: 'absolute',
    top: 85,
    right: -40,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: withAlpha(THEME.brandStrong, 0.22),
  },
  floatBlobB: {
    position: 'absolute',
    top: 250,
    left: -35,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: withAlpha(THEME.brand, 0.35),
  },
  headerWrap: {
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: THEME.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 6,
  },
  headerGradient: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 14,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: withAlpha(THEME.white, 0.86),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: withAlpha(THEME.brandDeep, 0.15),
  },
  backIcon: {
    fontSize: 18,
    color: THEME.brandDeep,
    fontWeight: '800',
  },
  headerTitleCol: {
    flex: 1,
    paddingRight: 8,
  },
  kicker: {
    fontSize: 10,
    fontWeight: '800',
    color: THEME.brandDeep,
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '900',
    color: THEME.textStrong,
  },
  headerSubtitle: {
    marginTop: 3,
    fontSize: 12,
    color: THEME.textBody,
    fontWeight: '600',
  },
  starsBox: {
    width: 70,
    borderRadius: 14,
    backgroundColor: withAlpha(THEME.white, 0.8),
    borderWidth: 1,
    borderColor: withAlpha(THEME.brandDeep, 0.16),
    alignItems: 'center',
    paddingVertical: 7,
  },
  starsBoxTop: {
    fontSize: 14,
    marginBottom: 2,
  },
  starsBoxCount: {
    fontSize: 12,
    fontWeight: '800',
    color: THEME.brandDeep,
  },
  progressTrack: {
    height: 8,
    borderRadius: 5,
    backgroundColor: withAlpha(THEME.white, 0.72),
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    backgroundColor: THEME.brandDeep,
    borderRadius: 5,
  },
  progressMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressMetaText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.textBody,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: withAlpha(THEME.white, 0.78),
    borderRadius: 14,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: withAlpha(THEME.brandDeep, 0.1),
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 17,
    fontWeight: '900',
    color: THEME.brandDeep,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.textMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: withAlpha(THEME.brandDeep, 0.12),
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  mascotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  mascot: {
    width: 72,
    height: 72,
  },
  mascotBubble: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: THEME.white,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: withAlpha(THEME.brandDeep, 0.16),
    shadowColor: THEME.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  mascotBubbleText: {
    fontSize: 13,
    color: THEME.textBody,
    fontWeight: '700',
    lineHeight: 18,
  },
  sectionHead: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    color: THEME.textStrong,
    fontWeight: '900',
    marginBottom: 2,
  },
  sectionSub: {
    fontSize: 12,
    color: THEME.textMuted,
    fontWeight: '600',
  },
  connectorWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 18,
  },
  connector: {
    width: 3,
    height: 18,
    borderRadius: 2,
  },
  levelCardWrap: {
    marginBottom: 2,
  },
  levelCard: {
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: THEME.white,
    borderWidth: 1,
    borderColor: withAlpha(THEME.brandDeep, 0.12),
    shadowColor: THEME.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 10,
    elevation: 3,
  },
  levelCardLocked: {
    opacity: 0.65,
  },
  levelCardBoss: {
    borderWidth: 2,
    borderColor: withAlpha(THEME.brandDeep, 0.45),
  },
  levelTopGlow: {
    height: 4,
    width: '100%',
  },
  leftRail: {
    position: 'absolute',
    left: 0,
    top: 4,
    bottom: 0,
    width: 4,
  },
  levelMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 10,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    marginRight: 10,
  },
  iconEmoji: {
    fontSize: 24,
  },
  levelNumber: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: THEME.white,
  },
  levelNumberText: {
    color: THEME.white,
    fontSize: 9,
    fontWeight: '800',
  },
  levelBody: {
    flex: 1,
    marginRight: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  levelTitle: {
    flex: 1,
    fontSize: 15,
    color: THEME.textStrong,
    fontWeight: '800',
    marginRight: 6,
  },
  lockedText: {
    color: '#8D99A5',
  },
  bossChip: {
    backgroundColor: '#D5F7E1',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  bossChipText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#17623B',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
  },
  metaChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  metaChipText: {
    fontSize: 10,
    fontWeight: '700',
  },
  neutralChip: {
    backgroundColor: '#F2F6F3',
  },
  neutralChipText: {
    color: '#577363',
  },
  xpChip: {
    backgroundColor: '#E8F9EE',
  },
  xpChipText: {
    fontSize: 10,
    color: '#14743F',
    fontWeight: '800',
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 6,
  },
  star: {
    fontSize: 14,
    color: '#CBD4DB',
  },
  starActive: {
    color: '#22B06E',
  },
  perfectText: {
    marginLeft: 5,
    fontSize: 10,
    fontWeight: '700',
    color: '#1B7C48',
  },
  statusPill: {
    marginTop: 6,
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  statusCol: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: withAlpha(THEME.brandDeep, 0.35),
  },
  statusCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusCircleText: {
    color: THEME.white,
    fontSize: 14,
    fontWeight: '800',
  },
  bottomTagRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingBottom: 10,
    marginTop: 4,
  },
  worldTag: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
    backgroundColor: '#F8FCF9',
  },
  worldTagDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
  },
  worldTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.textMuted,
  },
  trophyCard: {
    marginTop: 20,
    marginBottom: 8,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: withAlpha(THEME.brandDeep, 0.14),
    shadowColor: THEME.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  trophyGradient: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 22,
  },
  trophyIcon: {
    fontSize: 36,
    marginBottom: 8,
  },
  trophyTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: THEME.textStrong,
    marginBottom: 4,
  },
  trophySubtitle: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.textBody,
    textAlign: 'center',
    lineHeight: 19,
  },
  bottomPad: {
    height: 100,
  },
});
