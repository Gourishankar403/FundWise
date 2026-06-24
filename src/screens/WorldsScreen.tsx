import React, { useState, useCallback } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StatusBar, SafeAreaView, StyleSheet,
  ActivityIndicator, Dimensions, Image, RefreshControl,
} from 'react-native';
import { animated, useSpring, useTrail } from '@react-spring/native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useWorlds } from '../hooks/useLearning';
import { LearningWorldWithProgress } from '../types';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import BottomNav from '../components/BottomNav';
import { COLORS, GRADIENTS, FONTS, FONT_SIZES, RADIUS, SHADOWS } from '../lib/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Worlds'>;
const { width } = Dimensions.get('window');

const WORLD_COLORS = [
  { gradient: GRADIENTS.hero, bg: COLORS.primarySoft },
  { gradient: GRADIENTS.ocean, bg: COLORS.secondarySoft },
  { gradient: GRADIENTS.coral, bg: COLORS.coralSoft },
  { gradient: GRADIENTS.gold, bg: COLORS.goldSoft },
  { gradient: GRADIENTS.purple, bg: COLORS.purpleSoft },
  { gradient: GRADIENTS.pink, bg: COLORS.pinkSoft },
];

const WorldCard = ({ world, index, onPress }: { world: LearningWorldWithProgress; index: number; onPress: () => void }) => {
  const isLocked = !world.is_unlocked;
  const progressPercent = world.total_levels > 0 ? Math.round((world.levels_completed / world.total_levels) * 100) : 0;
  const isLeft = index % 2 === 0;
  const c = WORLD_COLORS[index % WORLD_COLORS.length];

  return (
    <TouchableOpacity style={[s.worldCard, isLocked && s.worldCardLocked, isLeft ? s.worldLeft : s.worldRight]} onPress={onPress} disabled={isLocked} activeOpacity={0.8}>
      {!isLocked && <LinearGradient colors={c.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />}
      {isLocked && <View style={s.lockRibbon}><Ionicons name="lock-closed" size={10} color={COLORS.textMuted} /><Text style={s.lockText}> Locked</Text></View>}
      <View style={s.worldContent}>
        <View style={[s.worldIconC, { backgroundColor: isLocked ? '#F1F5F9' : (world.display_name === 'Mutual Fund Basics' ? 'transparent' : 'rgba(255,255,255,0.22)') }]}>
          {isLocked ? (
             <Ionicons name="lock-closed" size={26} color={COLORS.textMuted} />
          ) : world.display_name === 'Mutual Fund Basics' ? (
             <Image source={require('../../photos/amc_logos/franklin_templeton.png')} style={{ width: 56, height: 56, resizeMode: 'cover', borderRadius: 20 }} />
          ) : (
             <MaterialCommunityIcons name="book-open-variant" size={26} color="#FFF" />
          )}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[s.worldTitle, isLocked && { color: COLORS.textMuted }]}>{world.display_name}</Text>
          {world.display_name === 'Mutual Fund Basics' && !isLocked && (
             <Text style={{ fontSize: 12, fontWeight: '700', color: '#FFD700', marginTop: -2, marginBottom: 4 }}>Powered by Franklin Templeton</Text>
          )}
          {world.display_name !== 'Mutual Fund Basics' && (
             <Text style={[s.worldDesc, isLocked && { color: COLORS.textMuted }]} numberOfLines={2}>{isLocked ? `Unlock at ${world.required_xp} XP` : world.description}</Text>
          )}
          {!isLocked && (
            <View style={s.progressC}>
              <View style={s.progressBar}><View style={[s.progressFill, { width: `${progressPercent}%` }]} /></View>
              <Text style={s.progressText}>{world.levels_completed}/{world.total_levels} Levels</Text>
            </View>
          )}
        </View>
        {!isLocked && <View style={s.arrowC}><Ionicons name="arrow-forward" size={16} color="#FFF" /></View>}
      </View>
      {progressPercent === 100 && <View style={s.completeBadge}><FontAwesome5 name="crown" size={10} color={COLORS.gold} /><Text style={s.completeText}> Complete!</Text></View>}
      {!isLocked && <View style={s.levelChip}><Ionicons name="layers-outline" size={14} color="#FFF" /><Text style={s.levelChipText}> {world.total_levels} Levels</Text></View>}
      {world.display_name === 'Mutual Fund Basics' && !isLocked && (
          <Image source={require('../../photos/mascott poses/Good_Job.png')} style={{ position: 'absolute', bottom: 8, right: 12, width: 50, height: 50, resizeMode: 'contain' }} />
      )}
    </TouchableOpacity>
  );
};

export default function WorldsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { worlds, loading, error, refetch } = useWorlds();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => { setRefreshing(true); await refetch(true); setRefreshing(false); }, [refetch]);

  const orderedWorlds = React.useMemo(() => (worlds ? [...worlds].sort((a, b) => (a.order_index || 0) - (b.order_index || 0)) : []), [worlds]);
  const worldLessonsCompleted = React.useMemo(() => { const m: Record<string, boolean> = {}; orderedWorlds.forEach(w => { m[w.id] = w.total_levels > 0 && w.levels_completed >= w.total_levels; }); return m; }, [orderedWorlds]);
  const computedUnlocks = React.useMemo(() => { const u: Record<string, boolean> = {}; orderedWorlds.forEach((w, i) => { u[w.id] = i === 0 ? true : !!worldLessonsCompleted[orderedWorlds[i - 1]?.id]; }); return u; }, [orderedWorlds, worldLessonsCompleted]);
  const totalComplete = orderedWorlds.filter(w => w.total_levels > 0 && w.levels_completed >= w.total_levels).length;

  const headerSpring = useSpring({ from: { opacity: 0, y: -12 }, to: { opacity: 1, y: 0 } });
  const mascotSpring = useSpring({ from: { opacity: 0, y: 14 }, to: { opacity: 1, y: 0 } });
  const trail = useTrail(orderedWorlds.length, { from: { opacity: 0, y: 12 }, to: { opacity: 1, y: 0 } });

  if (loading) return <SafeAreaView style={s.container}><View style={s.loadingC}><ActivityIndicator size="large" color={COLORS.primary} /><Text style={s.loadingText}>Loading worlds...</Text></View></SafeAreaView>;

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <animated.View style={{ opacity: headerSpring.opacity, transform: [{ translateY: headerSpring.y }] }}>
        <View style={s.headerWrapper}>
          <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.header}>
          <View style={[s.headerOrb, { width: 180, height: 180, top: -80, right: -60, backgroundColor: '#FFF', opacity: 0.08 }]} />
          <View style={[s.headerOrb, { width: 140, height: 140, bottom: -70, left: -40, backgroundColor: COLORS.secondary, opacity: 0.12 }]} />
          <View style={s.headerTop}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={s.kicker}>YOUR PATH</Text>
              <Text style={s.headerTitle} numberOfLines={2}>Learning Journey</Text>
            </View>
            <View style={s.headerBadge}><MaterialCommunityIcons name="target" size={14} color="#FFF" /><Text style={s.headerBadgeText}> 30 Worlds</Text></View>
          </View>
          <Text style={s.headerSub}>Choose a world to start learning</Text>
          <View style={s.overview}>
            <View style={s.overviewItem}><Text style={s.overviewVal}>{totalComplete}</Text><Text style={s.overviewLabel}>Mastered</Text></View>
            <View style={s.overviewDiv} />
            <View style={s.overviewItem}><Text style={s.overviewVal}>{30 - totalComplete}</Text><Text style={s.overviewLabel}>Remaining</Text></View>
            <View style={s.overviewDiv} />
            <View style={s.overviewItem}><Text style={[s.overviewVal, { color: COLORS.primary }]}>{Math.round((totalComplete / 30) * 100)}%</Text><Text style={s.overviewLabel}>Progress</Text></View>
          </View>
        </LinearGradient>
        </View>
      </animated.View>

      <View style={s.pathContainer}><LinearGradient colors={[COLORS.primaryLight + '40', COLORS.secondaryLight + '30', COLORS.primaryLight + '15']} style={s.pathLine} /></View>

      <ScrollView style={s.scrollView} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} tintColor={COLORS.primary} />}>

        {error && (
          <View style={s.errorBanner}>
            <MaterialCommunityIcons name="wifi-off" size={20} color="#FFF" />
            <Text style={s.errorBannerText}>Couldn't load data. Tap to retry</Text>
            <TouchableOpacity onPress={() => onRefresh()} style={s.retryBtn}>
              <Ionicons name="refresh" size={16} color="#FFF" />
            </TouchableOpacity>
          </View>
        )}

        <animated.View style={[s.mascotRow, { opacity: mascotSpring.opacity, transform: [{ translateY: mascotSpring.y }] }]}>
          <Image source={require('../../photos/mascott poses/guide.png')} style={s.mascot} resizeMode="contain" />
          <View style={s.speechBubble}><Text style={s.speechText}>Pick your adventure!</Text><Ionicons name="rocket" size={16} color={COLORS.accent} style={{ marginLeft: 4 }} /></View>
        </animated.View>

        {orderedWorlds.map((world, i) => (
          <animated.View key={world.id} style={{ opacity: trail[i]?.opacity, transform: [{ translateY: trail[i]?.y }] }}>
            <View style={[s.pathDot, i % 2 === 0 ? s.pathDotL : s.pathDotR, { backgroundColor: world.is_unlocked || computedUnlocks[world.id] ? WORLD_COLORS[i % WORLD_COLORS.length].gradient[0] : '#E2E8F0' }]} />
            <WorldCard world={{ ...world, is_unlocked: computedUnlocks[world.id] ?? world.is_unlocked }} index={i} onPress={() => navigation.navigate('Levels', { worldId: world.id, worldName: world.display_name, worldColor: world.color })} />
          </animated.View>
        ))}

        <View style={s.comingSoon}>
          <LinearGradient colors={[COLORS.primaryMuted, COLORS.secondaryMuted]} style={s.comingSoonG}>
            <MaterialCommunityIcons name="crystal-ball" size={40} color={COLORS.primary} />
            <Text style={s.csTitle}>More Worlds Coming!</Text>
            <Text style={s.csText}>Stay tuned for new learning adventures</Text>
            <View style={s.csChips}>
              {[{ i: 'landmark', t: 'IPOs', lib: 'fa5' }, { i: 'bar-chart-outline', t: 'Derivatives' }, { i: 'globe-outline', t: 'Global' }].map((c, i) => (
                <View key={i} style={s.csChip}>
                  {c.lib === 'fa5' ? <FontAwesome5 name={c.i as any} size={11} color={COLORS.textSecondary} /> : <Ionicons name={c.i as any} size={11} color={COLORS.textSecondary} />}
                  <Text style={s.csChipText}> {c.t}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </View>

        <View style={{ height: 150 }} />
      </ScrollView>
      <BottomNav active="LearningMap" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#D6EFE0' },
  loadingC: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12, fontSize: 16, color: COLORS.textSecondary, ...FONTS.bodyMedium },
  errorText: { marginTop: 16, fontSize: 20, ...FONTS.headingBold, color: COLORS.textPrimary },
  errorBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E53E3E', borderRadius: RADIUS.lg, padding: 14, marginBottom: 16, gap: 10 },
  errorBannerText: { flex: 1, fontSize: 13, color: '#FFF', ...FONTS.bodyMedium },
  retryBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  headerWrapper: { paddingTop: 10, paddingHorizontal: 12, paddingBottom: 2 },
  header: { paddingTop: 38, paddingBottom: 16, paddingHorizontal: 20, borderRadius: RADIUS.xxl, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 3 },
  headerOrb: { position: 'absolute', borderRadius: 999 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  kicker: { fontSize: 13, ...FONTS.caption, color: '#FFD700', marginBottom: 4, letterSpacing: 1 },
  headerTitle: { fontSize: 28, ...FONTS.displayBold, color: '#FFF' },
  headerBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.pill },
  headerBadgeText: { fontSize: 12, ...FONTS.bodyBold, color: '#FFF' },
  headerSub: { fontSize: 15, color: '#FFFFFF', marginTop: 4 },
  overview: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: RADIUS.lg, paddingVertical: 14, marginTop: 14, ...SHADOWS.card },
  overviewItem: { flex: 1, alignItems: 'center' },
  overviewVal: { fontSize: 20, ...FONTS.displayBold, color: COLORS.textPrimary },
  overviewLabel: { fontSize: 11, color: '#000000', ...FONTS.bodyBold, marginTop: 2 },
  overviewDiv: { width: 1, backgroundColor: COLORS.border },
  pathContainer: { position: 'absolute', left: width / 2 - 2, top: 260, bottom: 100, width: 4, zIndex: 0 },
  pathLine: { flex: 1, borderRadius: 2 },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20 },
  mascotRow: { alignItems: 'center', marginBottom: 18, marginTop: 16, flexDirection: 'row', justifyContent: 'center' },
  mascot: { width: 125, height: 125 },
  speechBubble: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingHorizontal: 16, paddingVertical: 10, borderRadius: RADIUS.lg, marginLeft: 10, ...SHADOWS.card },
  speechText: { fontSize: 14, ...FONTS.bodyBold, color: COLORS.textPrimary },
  pathDot: { width: 14, height: 14, borderRadius: 7, borderWidth: 3, borderColor: COLORS.bgScreen, position: 'absolute', top: 30, zIndex: 5, ...SHADOWS.sm },
  pathDotL: { right: 14 },
  pathDotR: { left: 14 },
  worldCard: { borderRadius: RADIUS.xl, padding: 20, marginBottom: 20, ...SHADOWS.md, overflow: 'hidden', width: width * 0.75, backgroundColor: '#FFF' },
  worldCardLocked: { ...SHADOWS.card, opacity: 0.5 },
  worldLeft: { alignSelf: 'flex-start', marginLeft: 10, transform: [{ rotate: '-1.5deg' }] },
  worldRight: { alignSelf: 'flex-end', marginRight: 10, transform: [{ rotate: '1.5deg' }] },
  decorC1: { position: 'absolute', width: 100, height: 150, borderRadius: 50, top: -30, right: -30 },
  decorC2: { position: 'absolute', width: 60, height: 60, borderRadius: 30, bottom: -20, left: -20 },
  lockRibbon: { position: 'absolute', top: 12, left: -30, backgroundColor: '#F1F5F9', paddingHorizontal: 40, paddingVertical: 4, transform: [{ rotate: '-12deg' }], flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  lockText: { fontSize: 10, ...FONTS.caption, color: COLORS.textMuted },
  worldContent: { flexDirection: 'row', alignItems: 'center' },
  worldIconC: { width: 56, height: 56, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  worldTitle: { fontSize: 18, ...FONTS.headingBold, color: '#FFF', marginBottom: 4 },
  worldDesc: { fontSize: 13, color: '#FFFFFF', marginBottom: 8 },
  progressC: { marginTop: 4 },
  progressBar: { height: 6, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden', marginBottom: 4 },
  progressFill: { height: '100%', backgroundColor: '#FFF', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#FFFFFF', ...FONTS.bodyBold },
  arrowC: { width: 36, height: 36, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  completeBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: COLORS.goldSoft, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.goldLight },
  completeText: { fontSize: 10, ...FONTS.bodyBold, color: COLORS.goldDark },
  levelChip: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginTop: 10 },
  levelChipText: { fontSize: 12, ...FONTS.bodyBold, color: '#FFFFFF' },
  comingSoon: { borderRadius: RADIUS.xl, overflow: 'hidden', marginVertical: 20 },
  comingSoonG: { padding: 30, alignItems: 'center', borderRadius: RADIUS.xl, borderWidth: 2, borderColor: COLORS.border, borderStyle: 'dashed' },
  csTitle: { fontSize: 18, ...FONTS.headingBold, color: COLORS.textPrimary, marginTop: 10, marginBottom: 4 },
  csText: { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 12 },
  csChips: { flexDirection: 'row', gap: 8 },
  csChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border },
  csChipText: { fontSize: 11, ...FONTS.bodyMedium, color: COLORS.textSecondary },
});
