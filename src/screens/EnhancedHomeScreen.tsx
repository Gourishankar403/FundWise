import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image,
  StyleSheet, ActivityIndicator, Animated, Easing, Dimensions, Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import BottomNav from '../components/BottomNav';
import SwipeNavigator from '../components/SwipeNavigator';
import { useUserStore } from '../store/userStore';
import { useLessonsWithProgress } from '../hooks/useLessons';
import { useLatestNews } from '../hooks/useNews';
import { useWorlds } from '../hooks/useLearning';
import { COLORS, GRADIENTS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../lib/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
const { width } = Dimensions.get('window');

// ─── Gamification constants ────────────────────────────────────
const XP_REWARD_THRESHOLD = 50; // next reward milestone per threshold band

/** Returns the next reward milestone above the user's current XP */
function nextRewardThreshold(xp: number): number {
  if (xp === 0) return XP_REWARD_THRESHOLD;
  return Math.ceil((xp + 1) / XP_REWARD_THRESHOLD) * XP_REWARD_THRESHOLD;
}

/** Fraction of progress toward the next reward (0–1) */
function xpRewardProgress(xp: number): number {
  const prev = Math.floor(xp / XP_REWARD_THRESHOLD) * XP_REWARD_THRESHOLD;
  const next = nextRewardThreshold(xp);
  if (next === prev) return 1;
  return (xp - prev) / (next - prev);
}

export default function EnhancedHomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useUserStore();
  const { lessons, isLoading: lessonsLoading } = useLessonsWithProgress();
  const { news, isLoading: newsLoading } = useLatestNews(3);
  const { worlds, loading: worldsLoading } = useWorlds();

  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideUp   = useRef(new Animated.Value(30)).current;
  const xpBarAnim = useRef(new Animated.Value(0)).current; // XP bar 0→1
  const pulseAnim = useRef(new Animated.Value(1)).current; // active node pulse

  useEffect(() => { if (!user) navigation.navigate('Welcome'); }, [user]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(slideUp,  { toValue: 0, duration: 900, easing: Easing.out(Easing.back(1.1)), useNativeDriver: true }),
    ]).start();
  }, []);

  useEffect(() => {
    if (!user) return;
    const pct = xpRewardProgress(user.xp);
    Animated.timing(xpBarAnim, {
      toValue: pct,
      duration: 1000,
      delay: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [user?.xp]);

  // Pulse loop on the current active path node
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.14, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,    duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
  }, []);

  // ── Worlds memos ── must be before any early return (Rules of Hooks) ──
  const orderedWorlds = React.useMemo(
    () => (worlds ? [...worlds].sort((a, b) => (a.order_index || 0) - (b.order_index || 0)) : []),
    [worlds],
  );
  const worldLessonsCompleted = React.useMemo(() => {
    const m: Record<string, boolean> = {};
    orderedWorlds.forEach(w => { m[w.id] = w.total_levels > 0 && w.levels_completed >= w.total_levels; });
    return m;
  }, [orderedWorlds]);
  const computedUnlocks = React.useMemo(() => {
    const u: Record<string, boolean> = {};
    orderedWorlds.forEach((w, i) => { u[w.id] = i === 0 ? true : !!worldLessonsCompleted[orderedWorlds[i - 1]?.id]; });
    return u;
  }, [orderedWorlds, worldLessonsCompleted]);

  if (!user) {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.loadingC}><ActivityIndicator size="large" color={COLORS.primary} /></View>
      </SafeAreaView>
    );
  }

  // ── Lessons progress ────────────────────────────────────────
  const displayLessons      = lessons?.slice(0, 4) || [];
  const completedLessons    = displayLessons.filter(l => l.progress?.completed).length;
  const totalLessons        = displayLessons.length;

  // ── XP reward system ────────────────────────────────────────
  const currentXP           = user.xp ?? 0;
  const nextReward          = nextRewardThreshold(currentXP);

  // ── Worlds ────────────────────────────────────────────────────
  const previewWorlds = orderedWorlds.slice(0, 3);

  // First world that is unlocked AND not yet fully completed → the "you are here" node
  const firstActiveIdx = previewWorlds.findIndex((w) => {
    const locked   = !(computedUnlocks[w.id] ?? w.is_unlocked);
    const complete = w.total_levels > 0 && w.levels_completed >= w.total_levels;
    return !locked && !complete;
  });

  const primaryAccent = { gradient: GRADIENTS.hero, icon: COLORS.primary, bg: COLORS.primarySoft };

  // Animated XP bar pixel width
  const xpBarWidth = xpBarAnim.interpolate({
    inputRange:  [0, 1],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  return (
    <SwipeNavigator currentTab="Home">
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgScreen} />
      <ScrollView style={s.scrollView} showsVerticalScrollIndicator={false}>

        {/* ── headerWrapper: provides the visible mint gap above the card ── */}
        {/*    paddingTop = status bar height + 16px breathing room           */}
        <View style={s.headerWrapper}>
          <LinearGradient
            colors={GRADIENTS.header}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={s.header}
          >
          {/* Decorative orbs */}
          <View style={[s.headerOrb, { width: 180, height: 180, top: -70, left: -50,  backgroundColor: '#FFF', opacity: 0.08 }]} />
          <View style={[s.headerOrb, { width: 120, height: 120, top: 10,  right: -35, backgroundColor: COLORS.secondary, opacity: 0.13 }]} />

          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideUp }] }}>

            {/* ── ROW 1: Hello, Username (left) + Bell (right) ── */}
            <View style={s.headerGreetingRow}>
              <View>
                <Text style={s.greeting}>Hello,</Text>
                <Text style={s.title}>{user.name}</Text>
              </View>
              <TouchableOpacity style={s.notifBubble}>
                <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
                <View style={s.notifDot} />
              </TouchableOpacity>
            </View>

            {/* ── ROW 2: Mascot centered ── */}
            <View style={s.mascotCenterRow}>
              <View style={s.mascotRing}>
                <Image
                  source={require('../../photos/mascott poses/cheerleader.png')}
                  style={s.headerMascot}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* ── ROW 3: XP progress bar full width ── */}
            <View style={s.xpProgressSection}>
              <View style={s.xpTopRow}>
                <View style={s.xpCurrent}>
                  <MaterialCommunityIcons name="lightning-bolt" size={13} color={COLORS.gold} />
                  <Text style={s.xpCurrentText}>{currentXP} XP</Text>
                </View>
                <Text style={s.xpNextLabel}>Next Reward: {nextReward} XP</Text>
              </View>
              <View style={s.xpBarTrack}>
                <Animated.View style={[s.xpBarFill, { width: xpBarWidth }]}>
                  <LinearGradient
                    colors={['#FCD34D', '#F59E0B']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                  />
                </Animated.View>
              </View>
            </View>

          </Animated.View>
        </LinearGradient>
        </View>  {/* end headerWrapper */}

        {/* ── HERO CARD — "Your Learning Journey" (PRIMARY) ─── */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideUp }] }}>
          <TouchableOpacity
            style={s.heroCard}
            onPress={() => navigation.navigate('Worlds')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#0D9B6A', '#087A53']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={s.heroGradient}
            >
              <View style={[s.heroDecor, { width: 180, height: 180, top: -60,  right: -40, backgroundColor: 'rgba(255,255,255,0.08)' }]} />
              <View style={[s.heroDecor, { width: 100, height: 150, bottom: -30, left: -20, backgroundColor: 'rgba(59,130,246,0.15)' }]} />

              <View style={s.heroContent}>
                <View style={s.heroBadge}>
                  <MaterialCommunityIcons name="lightning-bolt" size={12} color={COLORS.gold} />
                  <Text style={s.heroBadgeText}>CONTINUE</Text>
                </View>
                <Text style={s.heroTitle}>Your Learning{'\n'}Journey</Text>
                <Text style={s.heroSubtitle}>Continue exploring financial worlds</Text>

                {/* Lessons completed — replaces percentage */}
                <View style={s.heroLessonPill}>
                  <Ionicons name="checkmark-circle" size={14} color="rgba(255,255,255,0.85)" style={{ marginRight: 5 }} />
                  <Text style={s.heroLessonText}>
                    {completedLessons} Lesson{completedLessons !== 1 ? 's' : ''} Completed
                  </Text>
                </View>

                <TouchableOpacity
                  style={s.heroButton}
                  onPress={() => navigation.navigate('Worlds')}
                  activeOpacity={0.8}
                >
                  <Text style={s.heroButtonText}>Explore</Text>
                  <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
                </TouchableOpacity>
              </View>
              <FontAwesome5 name="trophy" size={52} color="rgba(255,255,255,0.12)" style={{ marginLeft: 8 }} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* ── QUICK STATS ────────────────────────────────────── */}
        <View style={s.statsRow}>

          {/* Lessons Completed */}
          <View style={[s.statCard, { borderWidth: 1.5, borderColor: COLORS.primaryLight }]}>
            <View style={[s.statIconWrap, { backgroundColor: COLORS.primarySoft }]}>
              <MaterialCommunityIcons name="book-open-variant" size={22} color={COLORS.primary} />
            </View>
            <Text style={s.statValue}>{completedLessons}</Text>
            <Text style={s.statLabel}>Lessons{'\n'}Completed</Text>
          </View>

          {/* Streak */}
          <View style={[s.statCard, { borderWidth: 1.5, borderColor: COLORS.primaryLight }]}>
            <View style={[s.statIconWrap, { backgroundColor: COLORS.accentSoft }]}>
              <Ionicons name="flame" size={22} color={COLORS.accent} />
            </View>
            <Text style={s.statValue}>{user.streak || 0}</Text>
            <Text style={s.statLabel}>Day{'\n'}Streak</Text>
          </View>

          {/* XP with next reward hint */}
          <View style={[s.statCard, { borderWidth: 1.5, borderColor: COLORS.primaryLight }]}>
            <View style={[s.statIconWrap, { backgroundColor: COLORS.goldSoft }]}>
              <FontAwesome5 name="star" size={18} color={COLORS.gold} />
            </View>
            <Text style={s.statValue}>{currentXP}</Text>
            <Text style={s.statLabel}>XP</Text>
            <Text style={s.statSubLabel}>Next: {nextReward} XP</Text>
          </View>
        </View>

        {/* ── XP PROGRESS (moved above Learning Path) ─────────── */}
        <LinearGradient
          colors={GRADIENTS.hero}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={[s.sectionCard, s.floatingCard, { borderWidth: 0 }]}
        >
          <View style={s.xpHeader}>
            <View>
              <Text style={[s.xpLabel, { color: '#FFF' }]}>XP Progress</Text>
              <Text style={[s.xpValue, { color: '#FFF' }]}>
                {user.xp.toLocaleString()} <Text style={{ fontSize: 16, color: 'rgba(255,255,255,0.8)' }}>XP</Text>
              </Text>
            </View>
            <View style={[s.levelBadge, { backgroundColor: COLORS.primaryLight }]}>
              <Text style={[s.levelText, { color: '#FFF' }]}>Level {user.level}</Text>
            </View>
          </View>
          <View style={[s.xpBar, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
            <View
              style={[s.xpFill, { backgroundColor: '#FFF', width: `${user.xp % 100}%` }]}
            />
          </View>
          <View style={s.xpFooterRow}>
            <Text style={[s.xpProgress, { color: '#FFF' }]}>{`${user.xp % 100}/100 XP to level ${user.level + 1}`}</Text>
            <View style={[s.xpNextBadge, { backgroundColor: 'rgba(255,255,255,0.25)', borderColor: 'transparent', paddingVertical: 6, paddingHorizontal: 10 }]}>
              <MaterialCommunityIcons name="lightning-bolt" size={18} color={COLORS.gold} />
              <Text style={[s.xpNextBadgeText, { color: '#FFF', fontSize: 13, fontWeight: 'bold' }]}>{`Next reward: ${nextReward} XP`}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* ── LEARNING PATH (Duolingo-style) ───────────────────── */}
        <LinearGradient
          colors={GRADIENTS.header}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={[s.sectionCard, { paddingHorizontal: 16, paddingBottom: 16, borderWidth: 0 }]}
        >
          <View style={s.sectionHeader}>
            <Text style={[s.sectionTitle, { marginLeft: 6, color: '#FFF' }]}>Learning Path</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Worlds')} style={s.seeAllBtn}>
              <Text style={[s.seeAllText, { color: '#FFF', fontSize: 16 }]}>See all</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>

          {worldsLoading ? (
            <View style={s.loadingC}>
              <ActivityIndicator size="small" color="#FFF" />
              <Text style={[s.loadingText, { color: '#FFF' }]}>Loading worlds...</Text>
            </View>
          ) : previewWorlds.length === 0 ? (
            <Text style={[s.emptyText, { color: '#FFF' }]}>No worlds available yet</Text>
          ) : (
            <View>
              {previewWorlds.map((world, index) => {
                const isLocked        = !(computedUnlocks[world.id] ?? world.is_unlocked);
                const progressPercent = world.total_levels > 0
                  ? Math.round((world.levels_completed / world.total_levels) * 100)
                  : 0;
                const xpGap     = world.required_xp
                  ? Math.max(0, world.required_xp - currentXP)
                  : index * 100;
                const isLast    = index === previewWorlds.length - 1;
                const isCurrent = index === firstActiveIdx;

                return (
                  <View key={world.id} style={[s.pathItemWrapper, { width: '100%' }]}>

                    {/* Left track: circular node + vertical connector */}
                    <View style={s.pathTrack}>
                      {isCurrent ? (
                        <Animated.View style={[s.pathNode, s.pathNodeCurrent, { backgroundColor: '#FFF', borderColor: 'transparent', transform: [{ scale: pulseAnim }] }]}>
                          <Ionicons name="lock-open" size={16} color={COLORS.tealDark} />
                        </Animated.View>
                      ) : isLocked ? (
                        <View style={[s.pathNode, { backgroundColor: 'transparent', borderColor: COLORS.gold, borderWidth: 2 }]}>
                          <Ionicons name="lock-closed" size={13} color={COLORS.gold} />
                        </View>
                      ) : (
                        <View style={[s.pathNode, { backgroundColor: 'rgba(255,255,255,0.3)', borderColor: 'transparent' }]}>
                          <Ionicons name="checkmark" size={16} color="#FFF" />
                        </View>
                      )}
                      {isLast ? null : (
                        <View style={[s.pathConnector, { backgroundColor: '#FFF', opacity: isLocked ? 0.3 : 0.6 }]} />
                      )}
                    </View>

                    {/* Right: world card */}
                    <TouchableOpacity
                      activeOpacity={isLocked ? 1 : 0.85}
                      disabled={isLocked}
                      onPress={() => {
                        if (!isLocked) {
                          navigation.navigate('Levels', {
                            worldId:    world.id,
                            worldName:  world.display_name,
                            worldColor: world.color,
                          });
                        }
                      }}
                      style={{ flex: 1, opacity: isLocked ? 0.9 : 1 }}
                    >
                      <View style={[s.pathCard, { backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 2, borderColor: '#FFF', elevation: 0, shadowColor: 'transparent' }]}>
                        {/* Header: icon + title */}
                        <View style={s.pathCardHeader}>
                          <View style={{ marginRight: 12, justifyContent: 'center' }}>
                            {isLocked
                              ? (
                                <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
                                  <Ionicons name="lock-closed" size={20} color={COLORS.gold} />
                                </View>
                              )
                              : <Ionicons name="lock-open" size={28} color="#FFF" />}
                          </View>
                          <View style={{ flex: 1, justifyContent: 'center' }}>
                            <Text
                              style={[s.pathWorldTitle, { color: '#FFF', fontSize: 16, fontWeight: 'bold' }]}
                              numberOfLines={1}
                            >
                              {world.display_name}
                            </Text>
                          </View>
                        </View>

                        {/* Progress bar (ONLY VISIBLE IF UNLOCKED) */}
                        {!isLocked && (
                          <View style={s.pathProgressRow}>
                            <View style={[s.pathBar, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
                              <View style={[s.pathFill, { backgroundColor: '#FFF', width: `${progressPercent}%` }]} />
                            </View>
                            <Text style={[s.pathPct, { color: '#FFF' }]}>
                              {`${world.levels_completed}/${world.total_levels}`}
                            </Text>
                          </View>
                        )}

                        {/* Continue button (ONLY VISIBLE IF UNLOCKED) */}
                        {!isLocked && (
                          <View
                            style={[s.pathContinueBtn, { backgroundColor: '#FFF', marginTop: 6, paddingVertical: 4, paddingHorizontal: 10 }]}
                          >
                            <Text style={[s.pathContinueBtnText, { color: COLORS.tealDark }]}>Continue</Text>
                            <Ionicons name="arrow-forward" size={13} color={COLORS.tealDark} />
                          </View>
                        )}

                      </View>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          )}
        </LinearGradient>

        {/* ── DAILY BITE ──────────────────────────────────────── */}
        <View style={[s.sectionCard, { borderWidth: 1.5, borderColor: COLORS.primaryLight }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <View style={[s.dailyIcon, { backgroundColor: COLORS.goldSoft }]}>
              <Ionicons name="bulb" size={22} color={COLORS.gold} />
            </View>
            <Text style={s.sectionTitle}>Daily Bite</Text>
          </View>
          <Text style={s.dailyText}>
            "Compounding is the 8th wonder of the world. He who understands it, earns it." - Einstein
          </Text>
          <TouchableOpacity style={s.dailyBtn}>
            <Text style={s.dailyBtnText}>Learn More</Text>
            <Ionicons name="arrow-forward" size={14} color={COLORS.primary} style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>

        {/* ── QUICK ACTIONS ───────────────────────────────────── */}
        <LinearGradient
          colors={GRADIENTS.header}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={[s.quickActions, { padding: 20, borderRadius: 24, borderWidth: 2, borderColor: '#FFF' }]}
        >
          <Text style={[s.sectionTitleLg, { textAlign: 'center', color: '#FFF' }]}>Quick Actions</Text>
          <View style={s.actionsGrid}>
            {[
              { title: 'Daily News',  sub: 'Market updates',  icon: 'newspaper-outline', route: 'NewsList' },
              { title: 'Take Quiz',   sub: '5 min check-in',  icon: 'target',            route: 'QuizMiniGame', lib: 'mci' },
              { title: 'Portfolio',   sub: 'Your holdings',   icon: 'briefcase-outline', route: 'Portfolio',    lib: 'mci' },
              { title: 'Simulator',   sub: 'Practice trades', icon: 'bar-chart-outline', route: 'MarketSimulator' },
            ].map((a, i) => (
              <TouchableOpacity key={i} style={[s.actionCard, { backgroundColor: 'rgba(255,255,255,0.25)', borderWidth: 1.5, borderColor: '#FFF', elevation: 0, shadowColor: 'transparent' }]} onPress={() => navigation.navigate(a.route as any)}>
                <View style={[s.actionIconWrap, { backgroundColor: 'rgba(255,255,255,0.35)' }]}>
                  {a.lib === 'mci'
                    ? <MaterialCommunityIcons name={a.icon as any} size={24} color="#FFF" />
                    : <Ionicons name={a.icon as any} size={24} color="#FFF" />}
                </View>
                <Text style={[s.actionTitle, { color: '#FFF' }]}>{a.title}</Text>
                <Text style={[s.actionSub, { color: '#FFF', fontWeight: '500' }]}>{a.sub}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </LinearGradient>

        {/* ── RECENT ACHIEVEMENT ──────────────────────────────── */}
        <View style={[s.sectionCard, { borderWidth: 1.5, borderColor: COLORS.primaryLight }]}>
          <Text style={[s.sectionTitle, { marginBottom: 14 }]}>Recent Achievement</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <LinearGradient colors={GRADIENTS.gold} style={[s.achieveIcon, { width: 66, height: 66, borderRadius: 20 }]}>
              <FontAwesome5 name="star" size={32} color="#FFF" />
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={[s.achieveName, { fontSize: 18 }]}>Week Warrior</Text>
              <Text style={s.achieveDesc}>Completed 7-day streak!</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </View>
        </View>

        {/* ── MOTIVATIONAL QUOTE ──────────────────────────────── */}
        <View style={s.quoteCard}>
          <LinearGradient
            colors={GRADIENTS.hero}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[s.quoteGradient, { borderWidth: 2, borderColor: '#FFF' }]}
          >
            <Image
              source={require('../../photos/mascott poses/zen master.png')}
              style={s.quoteMascot}
              resizeMode="contain"
            />
            <View style={{ flex: 1 }}>
              <Text style={[s.quoteText, { color: '#FFF', fontSize: 16, fontWeight: '500' }]}>"Small daily improvements over time lead to stunning results."</Text>
              <Ionicons name="sparkles" size={24} color={COLORS.gold} style={{ marginTop: 8 }} />
            </View>
          </LinearGradient>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
      <BottomNav active="Home" />
    </SafeAreaView>
    </SwipeNavigator>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8F4EC' },
  scrollView:  { flex: 1 },
  loadingC:    { padding: 20, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 8, fontSize: 14, color: COLORS.textMuted },
  emptyText:   { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', padding: 20 },

  // ── headerWrapper: mint bg padding above the card ────────────────
  // SafeAreaView already accounts for the status bar height.
  // This paddingTop + paddingHorizontal creates visible mint space
  // above and beside the card so ALL four rounded corners are exposed.
  headerWrapper: {
    backgroundColor: COLORS.bgScreen,
    paddingTop: 20,
    paddingHorizontal: 14,
    paddingBottom: 2,
  },

  // ── Header card — all 4 corners visible, no marginTop needed ────
  header: {
    paddingTop: 22,
    paddingBottom: 20,
    paddingHorizontal: 22,
    borderRadius: RADIUS.xxl,
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  headerOrb: { position: 'absolute', borderRadius: 999 },

  // ── Row 1: Greeting left + Bell right ─────────────────────
  headerGreetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  greeting: { fontSize: 14, ...FONTS.bodyMedium, color: 'rgba(255,255,255,0.9)' },
  title:    { fontSize: FONT_SIZES.h2, ...FONTS.displayBold, color: '#FFFFFF', marginTop: 2 },

  // ── Row 2: Mascot centered ────────────────────────────
  mascotCenterRow: {
    alignItems: 'center',
    marginBottom: 18,
  },

  // ── Inline XP progress bar (full-width below top row) ───────
  xpProgressSection: { marginTop: 4 },
  xpTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  xpCurrent: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  xpCurrentText: { fontSize: 15, ...FONTS.bodyBold, color: '#FFF' },
  xpNextLabel: {
    fontSize: 13,
    ...FONTS.bodyMedium,
    color: 'rgba(255,255,255,0.92)',
  },
  xpBarTrack: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  xpBarFill: { height: '100%', borderRadius: 3, overflow: 'hidden' },

  // ── Bell icon ─────────────────────────────────────
  notifBubble: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 7, right: 9,
    width: 8, height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.coral,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  // ── Mascot ring ───────────────────────────────────
  mascotRing: {
    width: 100,
    height: 150,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerMascot: { width: 98, height: 98 },

  // ── Hero card (primary focus, slightly more top margin) ────
  heroCard: {
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  heroGradient: {
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  heroDecor:    { position: 'absolute', borderRadius: 999 },
  heroContent:  { flex: 1, zIndex: 2 },
  heroBadge:    {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  heroBadgeText: { fontSize: 10, ...FONTS.caption, color: '#FFFFFF', marginLeft: 4 },
  heroTitle:     { fontSize: FONT_SIZES.h3, ...FONTS.displayBold, color: '#FFF', lineHeight: 28, marginBottom: 6 },
  heroSubtitle:  { fontSize: 14, color: '#FFFFFF', marginBottom: 10, opacity: 0.92 },

  // Lessons completed pill inside hero card
  heroLessonPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 14,
  },
  heroLessonText: { fontSize: 12, ...FONTS.bodyBold, color: 'rgba(255,255,255,0.9)' },

  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  heroButtonText: { fontSize: 14, ...FONTS.bodyBold, color: COLORS.primary, marginRight: 6 },

  // ── Stats row ──────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 16,
    justifyContent: 'space-between',
  },
  statCard: {
    width: '31%',
    borderRadius: RADIUS.lg,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: COLORS.primaryMuted,
    ...SHADOWS.card,
    minHeight: 110,
    justifyContent: 'center',
  },
  statIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: { fontSize: 22, ...FONTS.displayBold, color: '#000000' },
  statLabel: {
    fontSize: 10,
    ...FONTS.bodyMedium,
    color: '#000000',
    marginTop: 2,
    textAlign: 'center',
    lineHeight: 14,
  },
  // Sub-label for XP card ("Next: X XP")
  statSubLabel: {
    fontSize: 9,
    ...FONTS.caption,
    color: '#000000',
    marginTop: 3,
    textAlign: 'center',
  },

  // ── Section cards ────────────────────────────────────────────
  sectionCard:   { backgroundColor: '#FFF', marginHorizontal: 20, marginTop: 18, padding: 22, borderRadius: RADIUS.xl, ...SHADOWS.card },
  floatingCard:  { borderWidth: 1, borderColor: '#FFF', ...SHADOWS.warm },
  sectionHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 },
  sectionTitle:  { fontSize: FONT_SIZES.h4, ...FONTS.headingBold, color: COLORS.textPrimary },
  sectionTitleLg:{ fontSize: FONT_SIZES.h3, ...FONTS.headingBold, color: COLORS.textPrimary, marginBottom: 16 },
  seeAllBtn:     { flexDirection: 'row', alignItems: 'center', gap: 4 },
  seeAllText:    { fontSize: 13, ...FONTS.bodyBold, color: COLORS.secondary },

  // ── Duolingo-style path ───────────────────────────────────────
  pathItemWrapper:     { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 2 },
  pathTrack:           { width: 34, alignItems: 'center', paddingTop: 6 },
  pathNode:            { width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', zIndex: 2 },
  pathNodeCurrent:     { backgroundColor: COLORS.primary, borderWidth: 3, borderColor: COLORS.primaryLight },
  pathNodeLocked:      { backgroundColor: '#FFF', borderWidth: 2 },
  pathConnector:       { width: 2, flex: 1, minHeight: 24, backgroundColor: COLORS.primary, marginVertical: 3, opacity: 0.4 },
  pathConnectorLocked: { backgroundColor: COLORS.textMuted, opacity: 0.18 },
  pathCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: RADIUS.lg,
    padding: 14,
    marginLeft: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  pathCardActive:      { borderColor: COLORS.primaryLight, borderWidth: 1.5 },
  pathCardHeader:      { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  pathIconWrap:        { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  pathWorldTitle:      { fontSize: 15, ...FONTS.bodyBold, color: COLORS.textPrimary },
  pathWorldDesc:       { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  pathProgressRow:     { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  pathBar:             { flex: 1, height: 6, backgroundColor: '#E8F5F0', borderRadius: 3, overflow: 'hidden' },
  pathFill:            { height: '100%' as any, borderRadius: 3 },
  pathPct:             { fontSize: 11, ...FONTS.bodyBold },
  pathContinueBtn:     { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 7, paddingHorizontal: 14, borderRadius: 10, alignSelf: 'flex-start' },
  pathContinueBtnText: { fontSize: 13, ...FONTS.bodyBold, color: '#FFF' },
  pathXpBadge:         { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: COLORS.goldSoft, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, borderWidth: 1, marginTop: 6, alignSelf: 'flex-start' },
  pathXpBadgeText:     { fontSize: 12, ...FONTS.bodyMedium, color: COLORS.goldDark },

  // ── XP section card ─────────────────────────────────────────
  xpHeader:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  xpLabel:         { fontSize: 14, color: COLORS.textSecondary, ...FONTS.bodyMedium },
  xpValue:         { fontSize: 30, ...FONTS.displayBold, color: COLORS.textPrimary },
  levelBadge:      { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 14 },
  levelText:       { fontSize: 14, ...FONTS.bodyBold, color: '#FFF' },
  xpBar:           { height: 10, backgroundColor: '#E2E8F0', borderRadius: 5, overflow: 'hidden', marginBottom: 10 },
  xpFill:          { height: '100%', borderRadius: 5 },
  xpProgress:      { fontSize: 12, color: COLORS.textMuted, ...FONTS.bodyMedium },
  xpFooterRow:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  xpNextBadge:     { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.goldSoft, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, borderWidth: 1, borderColor: COLORS.goldLight },
  xpNextBadgeText: { fontSize: 10, ...FONTS.bodyMedium, color: COLORS.goldDark },

  // ── Daily Bite ───────────────────────────────────────────────
  dailyIcon:    { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  dailyText:    { fontSize: 14, color: COLORS.textSecondary, lineHeight: 22, marginBottom: 14, fontStyle: 'italic' },
  dailyBtn:     { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primarySoft, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 12, alignSelf: 'flex-start' },
  dailyBtnText: { fontSize: 14, ...FONTS.bodyBold, color: COLORS.primary },

  // ── Quick Actions ────────────────────────────────────────────
  quickActions:   { marginHorizontal: 20, marginTop: 22 },
  actionsGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionCard:     { width: '47%' as any, backgroundColor: '#FFF', padding: 20, borderRadius: RADIUS.xl, alignItems: 'flex-start', ...SHADOWS.card, height: 140 },
  actionIconWrap: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  actionTitle:    { fontSize: 15, ...FONTS.bodyBold, color: COLORS.textPrimary, marginTop: 12 },
  actionSub:      { fontSize: 11, color: COLORS.textMuted, marginTop: 4 },
  actionChip:     { marginTop: 12, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADIUS.pill },
  actionChipText: { fontSize: 10, ...FONTS.caption },

  // ── Achievement ──────────────────────────────────────────────
  achieveIcon: { width: 56, height: 56, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 16, ...SHADOWS.warm },
  achieveName: { fontSize: FONT_SIZES.h4, ...FONTS.headingSemiBold, color: COLORS.textPrimary, marginBottom: 4 },
  achieveDesc: { fontSize: 14, color: COLORS.textSecondary },

  // ── Quote card ───────────────────────────────────────────────
  quoteCard:     { marginHorizontal: 20, marginTop: 18, borderRadius: RADIUS.xl, overflow: 'hidden' },
  quoteGradient: { flexDirection: 'row', padding: 20, alignItems: 'center', borderRadius: RADIUS.xl, borderWidth: 1, borderColor: COLORS.border },
  quoteMascot:   { width: 110, height: 110, marginRight: 14 },
  quoteText:     { fontSize: 14, color: COLORS.textSecondary, lineHeight: 20, fontStyle: 'italic', ...FONTS.bodyMedium },
});
