import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  Animated,
  ScrollView,
  Image,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { cacheService } from '../services/cacheService';
import FinnyTutor from '../components/FinnyTutor';
import { IntroSlide } from '../types';
import * as Speech from 'expo-speech';
import { haptics } from '../lib/haptics';
import { introSlidesToSections, flattenLessonToText } from '../lib/lessonReadAloudUtils';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'LevelIntro'>;
type RouteType = RouteProp<RootStackParamList, 'LevelIntro'>;

const { width, height } = Dimensions.get('window');

// Mascot image mapping — all images loaded at import time (cached in bundle)
const MASCOT_IMAGES: Record<string, any> = {
  thinker: require('../../photos/mascott poses/thinker.png'),
  guide: require('../../photos/mascott poses/guide.png'),
  guide2: require('../../photos/mascott poses/guide2.png'),
  professor1: require('../../photos/mascott poses/professor1.png'),
  professor2: require('../../photos/mascott poses/professor2.png'),
  cheerleader: require('../../photos/mascott poses/cheerleader.png'),
  'zen master': require('../../photos/mascott poses/zen master.png'),
  newsie: require('../../photos/mascott poses/newsie.png'),
};

// ============================
// INDIVIDUAL SLIDE
// ============================
const SlideContent = React.memo((
  {
    slideData,
    worldColor,
    mascotBounce,
  }: {
    slideData: IntroSlide;
    worldColor: string;
    mascotBounce: Animated.Value;
  }
) => {
  const accent = slideData.accent_color || worldColor;

  return (
    <View style={[slideStyles.slideContainer, { width }]}>
      <ScrollView
        style={slideStyles.slideScroll}
        contentContainerStyle={slideStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Mascot with layered glow ── */}
        <Animated.View
          style={[
            slideStyles.mascotWrap,
            { transform: [{ translateY: mascotBounce }] },
          ]}
        >
          {/* Outer soft glow */}
          <View style={[slideStyles.mascotGlowOuter, { backgroundColor: accent + '0C' }]} />
          {/* Inner glow ring */}
          <View style={[slideStyles.mascotGlowInner, { backgroundColor: accent + '14' }]} />
          <Image
            source={MASCOT_IMAGES[slideData.mascot_pose] || MASCOT_IMAGES.guide2}
            style={slideStyles.mascotImg}
            resizeMode="contain"
          />
          {slideData.icon ? (
            <View style={[slideStyles.iconBadge, { backgroundColor: accent + '22', borderColor: '#FFFFFF' }]}>
              <Text style={slideStyles.iconText}>{slideData.icon}</Text>
            </View>
          ) : null}
        </Animated.View>

        {/* ── Card ── */}
        <View style={slideStyles.card}>
          {/* Card accent bar */}
          <View style={[slideStyles.cardAccentBar, { backgroundColor: accent }]} />

          <View style={slideStyles.cardInner}>
            <Text style={[slideStyles.title, { color: accent }]}>{slideData.title}</Text>
            {slideData.subtitle ? (
              <Text style={slideStyles.subtitle}>{slideData.subtitle}</Text>
            ) : null}
            {slideData.content ? (
              <Text style={slideStyles.body}>{slideData.content}</Text>
            ) : null}

            {/* Two Columns */}
            {slideData.two_columns ? (
              <View style={slideStyles.cols}>
                <View style={[slideStyles.col, { backgroundColor: '#EFF6FF' }]}>
                  <Text style={[slideStyles.colHead, { color: '#1E40AF' }]}>
                    {slideData.two_columns.left_title}
                  </Text>
                  {slideData.two_columns.left_items.map((t, i) => (
                    <View key={i} style={slideStyles.colRow}>
                      <View style={[slideStyles.colDot, { backgroundColor: '#3B82F6' }]} />
                      <Text style={slideStyles.colTxt}>{t}</Text>
                    </View>
                  ))}
                </View>
                <View style={[slideStyles.col, { backgroundColor: '#FFF7ED' }]}>
                  <Text style={[slideStyles.colHead, { color: '#C2410C' }]}>
                    {slideData.two_columns.right_title}
                  </Text>
                  {slideData.two_columns.right_items.map((t, i) => (
                    <View key={i} style={slideStyles.colRow}>
                      <View style={[slideStyles.colDot, { backgroundColor: '#EA580C' }]} />
                      <Text style={slideStyles.colTxt}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ) : null}

            {/* Three Cards */}
            {slideData.three_cards ? (
              <View style={slideStyles.miniCards}>
                {slideData.three_cards.map((c, i) => (
                  <View key={i} style={[slideStyles.miniCard, { borderColor: accent + '28', backgroundColor: accent + '08' }]}>
                    <View style={[slideStyles.miniEmojiWrap, { backgroundColor: accent + '15' }]}>
                      <Text style={slideStyles.miniEmoji}>{c.emoji}</Text>
                    </View>
                    <Text style={[slideStyles.miniTitle, { color: accent }]}>{c.title}</Text>
                    <Text style={slideStyles.miniDesc}>{c.desc}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            {/* Bullets */}
            {slideData.bullets && slideData.bullets.length > 0 ? (
              <View style={slideStyles.bullets}>
                {slideData.bullets.map((b, i) => (
                  <View key={i} style={slideStyles.bulletRow}>
                    <View style={[slideStyles.bulletNum, { backgroundColor: accent + '18' }]}>
                      <Text style={[slideStyles.bulletNumText, { color: accent }]}>{i + 1}</Text>
                    </View>
                    <Text style={slideStyles.bulletTxt}>{b}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            {/* Highlights */}
            {slideData.highlights && slideData.highlights.length > 0 ? (
              <View style={[slideStyles.hlBox, { backgroundColor: accent + '0C', borderColor: accent + '22' }]}>
                <Text style={slideStyles.hlIcon}>💡</Text>
                <View style={slideStyles.hlContent}>
                  {slideData.highlights.map((h, i) => (
                    <Text key={i} style={[slideStyles.hlTxt, { color: accent }]}>{h}</Text>
                  ))}
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </View>
  );
});

// ============================
// MAIN SCREEN
// ============================
export default function LevelIntroScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { levelId, levelName, worldId, worldColor } = route.params;

  const [slides, setSlides] = useState<IntroSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [speakingSlideIndex, setSpeakingSlideIndex] = useState<number | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  const isSpeakingThisSlide = speakingSlideIndex === currentSlide;

  // Single set of animations — played ONCE on mount
  const enterAnim = useRef(new Animated.Value(0)).current;
  const progressWidth = useRef(new Animated.Value(0)).current;
  const mascotBounce = useRef(new Animated.Value(0)).current;

  // Fetch slides from cache first, then network
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const levelData = await cacheService.getLevel(levelId);
        if (cancelled) return;
        if (levelData?.intro_slides && levelData.intro_slides.length > 0) {
          setSlides(levelData.intro_slides);
        } else {
          navigation.replace('LevelPlay', { levelId, levelName, worldId, worldColor });
          return;
        }
      } catch {
        if (!cancelled) navigation.replace('LevelPlay', { levelId, levelName, worldId, worldColor });
        return;
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [levelId]);

  // Play entrance animation once
  useEffect(() => {
    if (!loading && slides.length > 0) {
      Animated.spring(enterAnim, { toValue: 1, tension: 50, friction: 9, useNativeDriver: true }).start();
      // Mascot idle bounce
      Animated.loop(
        Animated.sequence([
          Animated.timing(mascotBounce, { toValue: -8, duration: 1600, useNativeDriver: true }),
          Animated.timing(mascotBounce, { toValue: 0, duration: 1600, useNativeDriver: true }),
        ])
      ).start();
    }
  }, [loading, slides.length]);

  // Progress bar
  useEffect(() => {
    if (slides.length > 0) {
      Animated.timing(progressWidth, {
        toValue: ((currentSlide + 1) / slides.length) * 100,
        duration: 350,
        useNativeDriver: false,
      }).start();
    }
  }, [currentSlide, slides.length]);

  // Handlers
  const handleNext = useCallback(() => {
    haptics.light();
    if (currentSlide < slides.length - 1) {
      const next = currentSlide + 1;
      setCurrentSlide(next);
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
    } else {
      navigation.replace('LevelPlay', { levelId, levelName, worldId, worldColor });
    }
  }, [currentSlide, slides.length, levelId, levelName, worldId, worldColor, navigation]);

  const handleSkip = useCallback(() => {
    haptics.medium();
    navigation.replace('LevelPlay', { levelId, levelName, worldId, worldColor });
  }, [levelId, levelName, worldId, worldColor, navigation]);

  const handleBack = useCallback(() => {
    haptics.light();
    if (currentSlide > 0) {
      const prev = currentSlide - 1;
      setCurrentSlide(prev);
      scrollRef.current?.scrollTo({ x: prev * width, animated: true });
    } else {
      navigation.goBack();
    }
  }, [currentSlide, navigation]);

  const onScrollEnd = useCallback((e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    if (idx >= 0 && idx < slides.length) setCurrentSlide(idx);
  }, [slides.length]);

  // Read aloud current slide only (no modal, stay on same page)
  const handleReadAloud = useCallback(() => {
    if (!slides.length) return;
    const slide = slides[currentSlide];
    if (!slide) return;

    const sections = introSlidesToSections([slide]);
    const text = flattenLessonToText(sections);
    if (!text.trim()) return;

    // Stop any previous speech, then read this slide
    Speech.stop();
    Speech.speak(text, {
      language: 'en',
      rate: 0.92,
      onStart: () => {
        setSpeakingSlideIndex(currentSlide);
      },
      onDone: () => {
        setSpeakingSlideIndex(null);
      },
      onStopped: () => {
        setSpeakingSlideIndex(null);
      },
      onError: () => {
        setSpeakingSlideIndex(null);
      },
    });
  }, [slides, currentSlide]);

  // If user swipes to another slide while speaking, stop reading
  useEffect(() => {
    if (speakingSlideIndex !== null && speakingSlideIndex !== currentSlide) {
      Speech.stop();
      setSpeakingSlideIndex(null);
    }
  }, [currentSlide, speakingSlideIndex]);

  // Pre-render all slides via memoisation
  const renderedSlides = useMemo(
    () =>
      slides.map((s, i) => (
        <SlideContent
          key={i}
          slideData={s}
          worldColor={worldColor}
          mascotBounce={mascotBounce}
        />
      )),
    [slides, worldColor, mascotBounce],
  );

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: worldColor + '08' }]}>
        <View style={styles.loading}>
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color={worldColor} />
            <Text style={[styles.loadingText, { color: worldColor }]}>Preparing your lesson...</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const accent = slides[currentSlide]?.accent_color || worldColor;
  const isLast = currentSlide === slides.length - 1;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* ── Background decorations ── */}
      <View style={[styles.bgBlob1, { backgroundColor: accent + '06' }]} />
      <View style={[styles.bgBlob2, { backgroundColor: accent + '04' }]} />

      {/* ── TOP BAR ── */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack} activeOpacity={0.7}>
          <Text style={styles.backBtnTxt}>{currentSlide > 0 ? '←' : '×'}</Text>
        </TouchableOpacity>

        <View style={styles.progOuter}>
          <Animated.View style={[styles.progInner, {
            backgroundColor: accent,
            width: progressWidth.interpolate({
              inputRange: [0, 100],
              outputRange: ['0%', '100%'],
            }),
          }]} />
        </View>

        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip} activeOpacity={0.7}>
          <Text style={[styles.skipTxt, { color: accent }]}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* ── Level badge ── */}
      <View style={[styles.badge, { backgroundColor: accent + '12', borderColor: accent + '20' }]}>
        <Text style={[styles.badgeTxt, { color: accent }]}>{levelName}</Text>
      </View>

      {/* ── SLIDES ── */}
      <Animated.View style={[styles.slidesWrap, {
        opacity: enterAnim,
        transform: [{ translateY: enterAnim.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }],
      }]}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScrollEnd}
          scrollEventThrottle={16}
          decelerationRate="fast"
          overScrollMode="never"
          removeClippedSubviews={Platform.OS === 'android'}
        >
          {renderedSlides}
        </ScrollView>
      </Animated.View>

      {/* ── BOTTOM NAVIGATION ── */}
      <View style={styles.bottom}>
        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dotBase,
                i === currentSlide && [styles.dotActive, { backgroundColor: accent }],
              ]}
            />
          ))}
        </View>

        <Text style={styles.counter}>{currentSlide + 1} / {slides.length}</Text>

        {/* Read aloud - accessibility (per slide, stays on this page) */}
        <TouchableOpacity
          style={[styles.readAloudBtn, { backgroundColor: accent + '18', borderColor: accent + '50' }]}
          onPress={() => {
            haptics.selection();
            if (isSpeakingThisSlide) {
              Speech.stop();
              setSpeakingSlideIndex(null);
            } else {
              handleReadAloud();
            }
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.readAloudBtnIcon}>{isSpeakingThisSlide ? '⏹' : '🔊'}</Text>
          <View style={styles.readAloudBtnTextWrap}>
            <Text style={[styles.readAloudBtnLabel, { color: accent }]}>
              {isSpeakingThisSlide ? 'Stop reading' : 'Read this slide aloud'}
            </Text>
            <Text style={[styles.readAloudBtnSub, { color: accent }]}>
              {isSpeakingThisSlide ? 'Tap to stop Finny' : 'Finny will read this slide for you'}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Main action button */}
        <TouchableOpacity
          style={[styles.mainBtn, { backgroundColor: accent }]}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <View style={styles.mainBtnInner}>
            <Text style={styles.mainBtnTxt}>
              {isLast ? "Let's Start!" : 'Next'}
            </Text>
            <Text style={styles.mainBtnArrow}>
              {isLast ? '🚀' : '→'}
            </Text>
          </View>
        </TouchableOpacity>

      </View>

      <FinnyTutor
        mode="lesson"
        accentColor={accent}
        lessonTitle={levelName}
        lessonDescription={slides[currentSlide]?.content || slides[currentSlide]?.subtitle}
      />
    </SafeAreaView>
  );
}

// ====================
// SLIDE STYLES
// ====================
const slideStyles = StyleSheet.create({
  slideContainer: { flex: 1 },
  slideScroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 20,
    alignItems: 'center',
  },

  // ── Mascot ──
  mascotWrap: {
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 14,
    position: 'relative',
  },
  mascotGlowOuter: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    top: -12,
  },
  mascotGlowInner: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    top: 3,
  },
  mascotImg: {
    width: 120,
    height: 120,
  },
  iconBadge: {
    position: 'absolute',
    bottom: 0,
    right: -6,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconText: { fontSize: 20 },

  // ── Card ──
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    width: '100%',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 5,
  },
  cardAccentBar: {
    height: 4,
    width: '100%',
  },
  cardInner: {
    padding: 22,
    paddingTop: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 5,
    lineHeight: 29,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  body: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 24,
    fontWeight: '500',
    marginBottom: 10,
  },

  // ── Bullets ──
  bullets: { marginTop: 10, marginBottom: 6 },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  bulletNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 1,
  },
  bulletNumText: {
    fontSize: 12,
    fontWeight: '800',
  },
  bulletTxt: {
    fontSize: 14.5,
    color: '#334155',
    flex: 1,
    lineHeight: 22,
    fontWeight: '500',
  },

  // ── Highlights ──
  hlBox: {
    borderRadius: 14,
    padding: 16,
    marginTop: 12,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  hlIcon: {
    fontSize: 18,
    marginRight: 10,
    marginTop: 1,
  },
  hlContent: {
    flex: 1,
  },
  hlTxt: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 22,
  },

  // ── Two Columns ──
  cols: { flexDirection: 'row', gap: 10, marginTop: 12, marginBottom: 6 },
  col: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
  },
  colHead: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 10,
    letterSpacing: 0.2,
  },
  colRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  colDot: { width: 6, height: 6, borderRadius: 3, marginTop: 6, marginRight: 8 },
  colTxt: { fontSize: 13, color: '#334155', flex: 1, lineHeight: 19, fontWeight: '500' },

  // ── Three Cards ──
  miniCards: { flexDirection: 'row', gap: 8, marginTop: 12, marginBottom: 6 },
  miniCard: {
    flex: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  miniEmojiWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  miniEmoji: { fontSize: 22 },
  miniTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 4,
    textAlign: 'center',
  },
  miniDesc: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 16,
    fontWeight: '500',
  },
});

// ====================
// SCREEN STYLES
// ====================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFBFF',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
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
    marginTop: 14,
    fontSize: 15,
    fontWeight: '600',
  },

  // ── Background decorations ──
  bgBlob1: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    top: -80,
    right: -60,
  },
  bgBlob2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    bottom: 60,
    left: -80,
  },

  // ── Top bar ──
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 20 : 14,
    paddingBottom: 10,
    marginTop: 8,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  backBtnTxt: {
    fontSize: 19,
    color: '#64748B',
    fontWeight: '600',
  },
  progOuter: {
    flex: 1,
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  progInner: {
    height: '100%',
    borderRadius: 4,
  },
  skipBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  skipTxt: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // ── Level badge ──
  badge: {
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 18,
    marginBottom: 4,
    borderWidth: 1,
  },
  badgeTxt: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // ── Slides ──
  slidesWrap: {
    flex: 1,
    marginTop: 8,
  },

  // ── Bottom navigation ──
  bottom: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: Platform.OS === 'android' ? 18 : 26,
    backgroundColor: '#FAFBFF',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  dotBase: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
  },
  dotActive: {
    width: 28,
    height: 8,
    borderRadius: 4,
  },
  counter: {
    textAlign: 'center',
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  readAloudBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 2,
  },
  readAloudBtnIcon: {
    fontSize: 26,
    marginRight: 14,
  },
  readAloudBtnTextWrap: {
    flex: 1,
  },
  readAloudBtnLabel: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 2,
  },
  readAloudBtnSub: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.9,
  },
  mainBtn: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  mainBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainBtnTxt: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.3,
    marginRight: 8,
  },
  mainBtnArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
