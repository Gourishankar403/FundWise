import React, { useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image,
  StyleSheet, ActivityIndicator, Animated, Easing, Dimensions,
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

export default function EnhancedHomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useUserStore();
  const { lessons, isLoading: lessonsLoading } = useLessonsWithProgress();
  const { news, isLoading: newsLoading } = useLatestNews(3);
  const { worlds, loading: worldsLoading } = useWorlds();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(30)).current;

  useEffect(() => { if (!user) navigation.navigate('Welcome'); }, [user]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(slideUp, { toValue: 0, duration: 900, easing: Easing.out(Easing.back(1.1)), useNativeDriver: true }),
    ]).start();
  }, []);

  if (!user) return <SafeAreaView style={s.container}><View style={s.loadingC}><ActivityIndicator size="large" color={COLORS.primary} /></View></SafeAreaView>;

  const displayLessons = lessons?.slice(0, 4) || [];
  const completedLessons = displayLessons.filter(l => l.progress?.completed).length;
  const totalLessons = displayLessons.length;
  const progressPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const orderedWorlds = React.useMemo(() => (worlds ? [...worlds].sort((a, b) => (a.order_index || 0) - (b.order_index || 0)) : []), [worlds]);
  const worldLessonsCompleted = React.useMemo(() => { const m: Record<string, boolean> = {}; orderedWorlds.forEach(w => { m[w.id] = w.total_levels > 0 && w.levels_completed >= w.total_levels; }); return m; }, [orderedWorlds]);
  const computedUnlocks = React.useMemo(() => { const u: Record<string, boolean> = {}; orderedWorlds.forEach((w, i) => { u[w.id] = i === 0 ? true : !!worldLessonsCompleted[orderedWorlds[i - 1]?.id]; }); return u; }, [orderedWorlds, worldLessonsCompleted]);
  const previewWorlds = orderedWorlds.slice(0, 3);

  const cardAccents = [
    { gradient: GRADIENTS.hero, icon: COLORS.primary, bg: COLORS.primarySoft },
    { gradient: GRADIENTS.ocean, icon: COLORS.secondary, bg: COLORS.secondarySoft },
    { gradient: GRADIENTS.coral, icon: COLORS.coral, bg: COLORS.coralSoft },
  ];

  return (
    <SwipeNavigator currentTab="Home">
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={s.scrollView} showsVerticalScrollIndicator={false}>

        {/* ── HEADER ─────────────────────────────── */}
        <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.header}>
          <View style={[s.headerOrb, { width: 200, height: 200, top: -80, left: -50, backgroundColor: '#FFF', opacity: 0.1 }]} />
          <View style={[s.headerOrb, { width: 140, height: 140, top: 20, right: -40, backgroundColor: COLORS.secondary, opacity: 0.15 }]} />
          <Animated.View style={[s.headerRow, { opacity: fadeAnim, transform: [{ translateY: slideUp }] }]}>
            <View style={s.headerText}>
              <Text style={s.greeting}>Hello,</Text>
              <Text style={s.title}>{user.name}</Text>
              <View style={s.progressPill}>
                <Ionicons name="flash" size={14} color={COLORS.gold} style={{ marginRight: 6 }} />
                <Text style={s.progressPillText}>Progress: {progressPct}%</Text>
              </View>
            </View>
            <View style={s.headerRight}>
              <TouchableOpacity style={s.notifBubble}>
                <Ionicons name="notifications-outline" size={20} color="#FFF" />
                <View style={s.notifDot} />
              </TouchableOpacity>
              <Image source={require('../../photos/mascott poses/cheerleader.png')} style={s.headerMascot} resizeMode="contain" />
            </View>
          </Animated.View>
        </LinearGradient>

        {/* ── HERO CARD ───────────────────────────── */}
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideUp }] }}>
          <TouchableOpacity style={s.heroCard} onPress={() => navigation.navigate('Worlds')} activeOpacity={0.85}>
            <LinearGradient colors={['#0D9B6A', '#087A53']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.heroGradient}>
              <View style={[s.heroDecor, { width: 180, height: 180, top: -60, right: -40, backgroundColor: 'rgba(255,255,255,0.08)' }]} />
              <View style={[s.heroDecor, { width: 100, height: 100, bottom: -30, left: -20, backgroundColor: 'rgba(59,130,246,0.15)' }]} />
              <View style={s.heroContent}>
                <View style={s.heroBadge}>
                  <MaterialCommunityIcons name="lightning-bolt" size={12} color={COLORS.gold} />
                  <Text style={s.heroBadgeText}>CONTINUE</Text>
                </View>
                <Text style={s.heroTitle}>Your Learning{'\n'}Journey</Text>
                <Text style={s.heroSubtitle}>Continue exploring financial worlds</Text>
                <View style={s.heroButton}>
                  <Text style={s.heroButtonText}>Explore</Text>
                  <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
                </View>
              </View>
              <FontAwesome5 name="trophy" size={52} color="rgba(255,255,255,0.12)" style={{ marginLeft: 8 }} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* ── QUICK STATS ─────────────────────────── */}
        <View style={s.statsRow}>
          {[
            { icon: 'book-open-variant', lib: 'mci', color: COLORS.primary, bg: COLORS.primarySoft, val: totalLessons || 78, label: 'Lessons' },
            { icon: 'flame', lib: 'ion', color: COLORS.accent, bg: COLORS.accentSoft, val: user.streak || 0, label: 'Streak' },
            { icon: 'star', lib: 'fa5', color: COLORS.gold, bg: COLORS.goldSoft, val: user.xp, label: 'XP' },
          ].map((st, i) => (
            <View key={i} style={s.statCard}>
              <View style={[s.statIconWrap, { backgroundColor: st.bg }]}>
                {st.lib === 'mci' && <MaterialCommunityIcons name={st.icon as any} size={22} color={st.color} />}
                {st.lib === 'ion' && <Ionicons name={st.icon as any} size={22} color={st.color} />}
                {st.lib === 'fa5' && <FontAwesome5 name={st.icon as any} size={18} color={st.color} />}
              </View>
              <Text style={s.statValue}>{st.val}</Text>
              <Text style={s.statLabel}>{st.label}</Text>
            </View>
          ))}
        </View>

        {/* ── LEARNING PATH ───────────────────────── */}
        <View style={s.sectionCard}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Learning Path</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Worlds')} style={s.seeAllBtn}>
              <Text style={s.seeAllText}>See all</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.secondary} />
            </TouchableOpacity>
          </View>
          {worldsLoading ? (
            <View style={s.loadingC}><ActivityIndicator size="small" color={COLORS.primary} /><Text style={s.loadingText}>Loading worlds...</Text></View>
          ) : previewWorlds.length === 0 ? (
            <Text style={s.emptyText}>No worlds available yet</Text>
          ) : (
            <View style={{ gap: 12 }}>
              {previewWorlds.map((world, index) => {
                const isLocked = !(computedUnlocks[world.id] ?? world.is_unlocked);
                const progressPercent = world.total_levels > 0 ? Math.round((world.levels_completed / world.total_levels) * 100) : 0;
                const acc = cardAccents[index % cardAccents.length];
                return (
                  <TouchableOpacity key={world.id} style={[s.worldCard, isLocked && s.worldCardLocked]} activeOpacity={0.8} disabled={isLocked}
                    onPress={() => !isLocked && navigation.navigate('Levels', { worldId: world.id, worldName: world.display_name, worldColor: world.color })}>
                    <View style={s.worldRow}>
                      <LinearGradient colors={isLocked ? ['#E2E8F0', '#F1F5F9'] as const : acc.gradient} style={s.worldIconWrap}>
                        {isLocked ? <Ionicons name="lock-closed" size={18} color={COLORS.textMuted} /> : <MaterialCommunityIcons name="book-open-variant" size={18} color="#FFF" />}
                      </LinearGradient>
                      <View style={{ flex: 1 }}>
                        <Text style={[s.worldTitle, isLocked && { color: COLORS.textMuted }]}>{world.display_name}</Text>
                        <Text style={[s.worldDesc, isLocked && { color: COLORS.textMuted }]} numberOfLines={1}>{isLocked ? `Unlock at ${world.required_xp} XP` : world.description}</Text>
                      </View>
                      {!isLocked && <View style={[s.worldArrow, { backgroundColor: acc.bg }]}><Ionicons name="arrow-forward" size={14} color={acc.icon} /></View>}
                    </View>
                    {!isLocked && (
                      <View style={s.worldProgress}>
                        <View style={s.worldBar}><LinearGradient colors={acc.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[s.worldFill, { width: `${progressPercent}%` }]} /></View>
                        <Text style={[s.worldPct, { color: acc.icon }]}>{world.levels_completed}/{world.total_levels}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {/* ── XP PROGRESS ─────────────────────────── */}
        <View style={s.sectionCard}>
          <View style={s.xpHeader}>
            <View>
              <Text style={s.xpLabel}>XP Progress</Text>
              <Text style={s.xpValue}>{user.xp.toLocaleString()} <Text style={{ fontSize: 16, color: COLORS.textMuted }}>XP</Text></Text>
            </View>
            <LinearGradient colors={GRADIENTS.progress} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.levelBadge}>
              <Text style={s.levelText}>Level {user.level}</Text>
            </LinearGradient>
          </View>
          <View style={s.xpBar}>
            <LinearGradient colors={GRADIENTS.progress} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[s.xpFill, { width: `${(user.xp % 100)}%` }]} />
          </View>
          <Text style={s.xpProgress}>{user.xp % 100}/100 XP to level {user.level + 1}</Text>
        </View>

        {/* ── DAILY BITE ──────────────────────────── */}
        <View style={[s.sectionCard, { borderColor: COLORS.goldLight, borderWidth: 1.5 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <View style={[s.dailyIcon, { backgroundColor: COLORS.goldSoft }]}>
              <Ionicons name="bulb" size={22} color={COLORS.gold} />
            </View>
            <Text style={s.sectionTitle}>Daily Bite</Text>
          </View>
          <Text style={s.dailyText}>"Compounding is the 8th wonder of the world. He who understands it, earns it." - Einstein</Text>
          <TouchableOpacity style={s.dailyBtn}>
            <Text style={s.dailyBtnText}>Learn More</Text>
            <Ionicons name="arrow-forward" size={14} color={COLORS.primary} style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>

        {/* ── QUICK ACTIONS ───────────────────────── */}
        <View style={s.quickActions}>
          <Text style={s.sectionTitleLg}>Quick Actions</Text>
          <View style={s.actionsGrid}>
            {[
              { title: 'Daily News', sub: 'Market updates', icon: 'newspaper-outline', color: COLORS.teal, bg: COLORS.tealSoft, chip: 'News', route: 'NewsList' },
              { title: 'Take Quiz', sub: '5 min check-in', icon: 'target', color: COLORS.secondary, bg: COLORS.secondarySoft, chip: 'Quiz', route: 'QuizMiniGame', lib: 'mci' },
              { title: 'Portfolio', sub: 'Your holdings', icon: 'briefcase-outline', color: COLORS.purple, bg: COLORS.purpleSoft, chip: 'Track', route: 'Portfolio', lib: 'mci' },
              { title: 'Simulator', sub: 'Practice trades', icon: 'bar-chart-outline', color: COLORS.accent, bg: COLORS.accentSoft, chip: 'Play', route: 'MarketSimulator' },
            ].map((a, i) => (
              <TouchableOpacity key={i} style={s.actionCard} onPress={() => navigation.navigate(a.route as any)}>
                <View style={[s.actionIconWrap, { backgroundColor: a.bg }]}>
                  {a.lib === 'mci' ? <MaterialCommunityIcons name={a.icon as any} size={24} color={a.color} /> : <Ionicons name={a.icon as any} size={24} color={a.color} />}
                </View>
                <Text style={s.actionTitle}>{a.title}</Text>
                <Text style={s.actionSub}>{a.sub}</Text>
                <View style={[s.actionChip, { backgroundColor: a.bg }]}>
                  <Text style={[s.actionChipText, { color: a.color }]}>{a.chip}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── ACHIEVEMENT ─────────────────────────── */}
        <View style={s.sectionCard}>
          <Text style={[s.sectionTitle, { marginBottom: 14 }]}>Recent Achievement</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <LinearGradient colors={GRADIENTS.gold} style={s.achieveIcon}><FontAwesome5 name="star" size={26} color="#FFF" /></LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={s.achieveName}>Week Warrior</Text>
              <Text style={s.achieveDesc}>Completed 7-day streak!</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </View>
        </View>

        {/* ── QUOTE ───────────────────────────────── */}
        <View style={s.quoteCard}>
          <LinearGradient colors={[COLORS.primaryMuted, COLORS.secondaryMuted]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.quoteGradient}>
            <Image source={require('../../photos/mascott poses/zen master.png')} style={s.quoteMascot} resizeMode="contain" />
            <View style={{ flex: 1 }}>
              <Text style={s.quoteText}>"Small daily improvements over time lead to stunning results."</Text>
              <Ionicons name="sparkles" size={16} color={COLORS.primary} style={{ marginTop: 6 }} />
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
  container: { flex: 1, backgroundColor: COLORS.bgScreen },
  scrollView: { flex: 1 },
  loadingC: { padding: 20, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 8, fontSize: 14, color: COLORS.textMuted },
  emptyText: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', padding: 20 },
  // Header
  header: { paddingTop: 56, paddingBottom: 28, paddingHorizontal: 22, borderBottomLeftRadius: RADIUS.xxl, borderBottomRightRadius: RADIUS.xxl, overflow: 'hidden' },
  headerOrb: { position: 'absolute', borderRadius: 999 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerText: { flex: 1, paddingRight: 12 },
  greeting: { fontSize: 15, ...FONTS.bodyMedium, color: 'rgba(255,255,255,0.75)' },
  title: { fontSize: FONT_SIZES.h2, ...FONTS.displayBold, color: '#FFFFFF', marginBottom: 12 },
  progressPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 14, alignSelf: 'flex-start' },
  progressPillText: { fontSize: 13, ...FONTS.bodyBold, color: '#FFFFFF' },
  headerRight: { alignItems: 'center', gap: 8 },
  notifBubble: { width: 42, height: 42, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.18)', justifyContent: 'center', alignItems: 'center' },
  notifDot: { position: 'absolute', top: 8, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.coral, borderWidth: 1.5, borderColor: COLORS.primary },
  headerMascot: { width: 72, height: 72 },
  // Hero
  heroCard: { marginHorizontal: 20, marginTop: 20, borderRadius: RADIUS.xl, overflow: 'hidden', ...SHADOWS.lg },
  heroGradient: { padding: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden' },
  heroDecor: { position: 'absolute', borderRadius: 999 },
  heroContent: { flex: 1, zIndex: 2 },
  heroBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 10 },
  heroBadgeText: { fontSize: 10, ...FONTS.caption, color: COLORS.goldLight, marginLeft: 4 },
  heroTitle: { fontSize: FONT_SIZES.h3, ...FONTS.displayBold, color: '#FFF', lineHeight: 28, marginBottom: 6 },
  heroSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 14 },
  heroButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 14, alignSelf: 'flex-start' },
  heroButtonText: { fontSize: 14, ...FONTS.bodyBold, color: COLORS.primary, marginRight: 6 },
  // Stats
  statsRow: { flexDirection: 'row', marginHorizontal: 20, marginTop: 16, gap: 10 },
  statCard: { flex: 1, borderRadius: RADIUS.lg, padding: 16, alignItems: 'center', backgroundColor: '#FFF', ...SHADOWS.card },
  statIconWrap: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  statValue: { fontSize: 24, ...FONTS.displayBold, color: COLORS.textPrimary },
  statLabel: { fontSize: 11, ...FONTS.bodyMedium, color: COLORS.textMuted, marginTop: 2 },
  // Section
  sectionCard: { backgroundColor: '#FFF', marginHorizontal: 20, marginTop: 18, padding: 22, borderRadius: RADIUS.xl, ...SHADOWS.card },
  sectionHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 },
  sectionTitle: { fontSize: FONT_SIZES.h4, ...FONTS.headingBold, color: COLORS.textPrimary },
  sectionTitleLg: { fontSize: FONT_SIZES.h3, ...FONTS.headingBold, color: COLORS.textPrimary, marginBottom: 16 },
  seeAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  seeAllText: { fontSize: 13, ...FONTS.bodyBold, color: COLORS.secondary },
  // World
  worldCard: { borderRadius: RADIUS.lg, padding: 16, backgroundColor: COLORS.bgSecondary, borderWidth: 1, borderColor: COLORS.border },
  worldCardLocked: { opacity: 0.5 },
  worldRow: { flexDirection: 'row', alignItems: 'center' },
  worldIconWrap: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  worldTitle: { fontSize: 15, ...FONTS.bodyBold, color: COLORS.textPrimary, marginBottom: 2 },
  worldDesc: { fontSize: 12, color: COLORS.textSecondary },
  worldArrow: { width: 32, height: 32, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  worldProgress: { marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  worldBar: { flex: 1, height: 6, backgroundColor: '#E2E8F0', borderRadius: 3, overflow: 'hidden' },
  worldFill: { height: '100%', borderRadius: 3 },
  worldPct: { fontSize: 11, ...FONTS.bodyBold },
  // XP
  xpHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  xpLabel: { fontSize: 14, color: COLORS.textSecondary, ...FONTS.bodyMedium },
  xpValue: { fontSize: 30, ...FONTS.displayBold, color: COLORS.textPrimary },
  levelBadge: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 14 },
  levelText: { fontSize: 14, ...FONTS.bodyBold, color: '#FFF' },
  xpBar: { height: 10, backgroundColor: '#E2E8F0', borderRadius: 5, overflow: 'hidden', marginBottom: 10 },
  xpFill: { height: '100%', borderRadius: 5 },
  xpProgress: { fontSize: 12, color: COLORS.textMuted, ...FONTS.bodyMedium },
  // Daily
  dailyIcon: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  dailyText: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 22, marginBottom: 14, fontStyle: 'italic' },
  dailyBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primarySoft, paddingVertical: 10, paddingHorizontal: 18, borderRadius: 12, alignSelf: 'flex-start' },
  dailyBtnText: { fontSize: 14, ...FONTS.bodyBold, color: COLORS.primary },
  // Actions
  quickActions: { marginHorizontal: 20, marginTop: 22 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionCard: { width: '47%' as any, backgroundColor: '#FFF', padding: 20, borderRadius: RADIUS.xl, alignItems: 'flex-start', ...SHADOWS.card, minHeight: 150 },
  actionIconWrap: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  actionTitle: { fontSize: 15, ...FONTS.bodyBold, color: COLORS.textPrimary, marginTop: 12 },
  actionSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 4 },
  actionChip: { marginTop: 12, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 5, borderRadius: RADIUS.pill },
  actionChipText: { fontSize: 10, ...FONTS.caption },
  // Achievement
  achieveIcon: { width: 56, height: 56, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginRight: 16, ...SHADOWS.warm },
  achieveName: { fontSize: FONT_SIZES.h4, ...FONTS.headingSemiBold, color: COLORS.textPrimary, marginBottom: 4 },
  achieveDesc: { fontSize: 14, color: COLORS.textSecondary },
  // Quote
  quoteCard: { marginHorizontal: 20, marginTop: 18, borderRadius: RADIUS.xl, overflow: 'hidden' },
  quoteGradient: { flexDirection: 'row', padding: 20, alignItems: 'center', borderRadius: RADIUS.xl, borderWidth: 1, borderColor: COLORS.border },
  quoteMascot: { width: 60, height: 60, marginRight: 14 },
  quoteText: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 20, fontStyle: 'italic', ...FONTS.bodyMedium },
});
