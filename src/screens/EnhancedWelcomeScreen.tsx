import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useAuth } from '../hooks/useAuth';
import { useUserStore } from '../store/userStore';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { COLORS, GRADIENTS, FONTS, FONT_SIZES, SPACING, RADIUS, SHADOWS } from '../lib/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: 1,
    mascot: require('../../photos/mascott poses/login final.png'),
    title: 'Master Your\nFinances',
    subtitle: 'Learn investing through fun, bite-sized lessons designed for the real world',
    iconName: 'school' as const,
    iconLib: 'MaterialCommunityIcons' as const,
    accentColor: COLORS.primary,
  },
  {
    id: 2,
    mascot: require('../../photos/mascott poses/cheerleader.png'),
    title: 'Earn Rewards\n& Level Up',
    subtitle: 'Complete quizzes, earn XP, and unlock trophies on your journey',
    iconName: 'trophy' as const,
    iconLib: 'FontAwesome5' as const,
    accentColor: COLORS.secondary,
  },
  {
    id: 3,
    mascot: require('../../photos/mascott poses/guide.png'),
    title: 'Build Smart\nHabits',
    subtitle: 'Track your learning streaks and grow your financial IQ daily',
    iconName: 'trending-up' as const,
    iconLib: 'Ionicons' as const,
    accentColor: COLORS.accent,
  },
];

export default function EnhancedWelcomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { signIn, signUp, signInWithGoogle, loading, error, clearError } = useAuth();
  const { user } = useUserStore();

  const [showAuthForm, setShowAuthForm] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollRef = useRef<ScrollView>(null);
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(40)).current;
  const logoScaleAnim = useRef(new Animated.Value(0.6)).current;
  const btnAnims = useRef([new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(slideUpAnim, { toValue: 0, duration: 900, easing: Easing.out(Easing.back(1.2)), useNativeDriver: true }),
        Animated.spring(logoScaleAnim, { toValue: 1, friction: 4, tension: 60, useNativeDriver: true }),
      ]),
      Animated.stagger(100, btnAnims.map(a => Animated.spring(a, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }))),
    ]).start();

    Animated.loop(Animated.sequence([
      Animated.timing(pulseAnim, { toValue: 1, duration: 2400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(pulseAnim, { toValue: 0, duration: 2400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ])).start();
  }, []);

  const handleScroll = (event: any) => {
    setActiveSlide(Math.round(event.nativeEvent.contentOffset.x / width));
  };

  // ── Already-logged-in ───────────────────────────────────────
  if (user && !showAuthForm) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
        <LinearGradient colors={GRADIENTS.header} style={styles.gradientBg}>
          {/* Decorative orbs */}
          <View style={[styles.decorOrb, { width: 200, height: 200, top: -60, left: -50, backgroundColor: '#FFFFFF', opacity: 0.1 }]} />
          <View style={[styles.decorOrb, { width: 150, height: 150, top: 100, right: -40, backgroundColor: COLORS.secondary, opacity: 0.15 }]} />

          <Animated.View style={[styles.welcomeBackContent, { opacity: fadeAnim }]}>
            <View style={styles.logoRow}>
              <View style={styles.logoIconWrap}>
                <MaterialCommunityIcons name="bank" size={22} color={COLORS.primary} />
              </View>
              <Text style={styles.logo}>Fund<Text style={{ color: COLORS.goldLight }}>Wise</Text></Text>
            </View>

            <View style={styles.mascotWrap}>
              <View style={[styles.mascotGlow, { backgroundColor: '#FFFFFF' }]} />
              <Image source={require('../../photos/mascott poses/cheerleader.png')} style={styles.mascotImage} resizeMode="contain" />
            </View>

            <Text style={styles.tagline}>Welcome back,</Text>
            <Text style={styles.taglineBold}>{user.name}!</Text>
          </Animated.View>

          <View style={styles.bottomSection}>
            <TouchableOpacity style={styles.primaryCTA} onPress={() => navigation.navigate('Home')} activeOpacity={0.8}>
              <LinearGradient colors={GRADIENTS.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.primaryCTAGradient}>
                <Text style={styles.primaryCTAText}>Continue Learning</Text>
                <View style={styles.ctaArrow}><Ionicons name="arrow-forward" size={18} color={COLORS.primary} /></View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  // ── Auth form ───────────────────────────────────────────────
  const handleSubmit = async () => {
    clearError();
    if (isSignUp) {
      if (!name.trim()) { Alert.alert('Missing Name', 'Please enter your name'); return; }
      if (!email.trim() || !password.trim()) { Alert.alert('Missing Fields', 'Please enter email and password'); return; }
      const result = await signUp(email, password, name);
      if (result.success) { Alert.alert('Account Created! 🎉', 'Welcome to FundWise!'); navigation.navigate('Home'); }
      else Alert.alert('Sign Up Failed', result.error || 'Please try again');
    } else {
      if (!email.trim() || !password.trim()) { Alert.alert('Missing Fields', 'Please enter email and password'); return; }
      const result = await signIn(email, password);
      if (result.success) navigation.navigate('Home');
      else Alert.alert('Sign In Failed', result.error || 'Please try again');
    }
  };

  // Clear stale errors when auth form mounts
  useEffect(() => { if (showAuthForm) clearError(); }, [showAuthForm]);

  if (showAuthForm) {
    return (
      <SafeAreaView style={styles.authSafeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.bgScreen} />
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
            <View style={styles.authContainer}>
              <TouchableOpacity style={styles.backButton} onPress={() => setShowAuthForm(false)}>
                <View style={styles.backButtonIcon}><Ionicons name="arrow-back" size={18} color={COLORS.primary} /></View>
                <Text style={styles.backButtonText}> Back</Text>
              </TouchableOpacity>

              <Text style={styles.authTitle}>{isSignUp ? 'Create Account' : 'Welcome Back'}</Text>
              <Text style={styles.authSubtitle}>{isSignUp ? 'Sign up to start your journey' : 'Sign in to continue learning'}</Text>

              {isSignUp && (
                <View style={styles.inputWrapper}>
                  <Ionicons name="person-outline" size={18} color={COLORS.textMuted} style={{ marginRight: 12 }} />
                  <TextInput style={styles.input} placeholder="Full Name" value={name} onChangeText={setName} autoCapitalize="words" placeholderTextColor={COLORS.textMuted} />
                </View>
              )}

              <View style={styles.inputWrapper}>
                <Ionicons name="mail-outline" size={18} color={COLORS.textMuted} style={{ marginRight: 12 }} />
                <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" placeholderTextColor={COLORS.textMuted} />
              </View>

              <View style={styles.inputWrapper}>
                <Ionicons name="lock-closed-outline" size={18} color={COLORS.textMuted} style={{ marginRight: 12 }} />
                <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" placeholderTextColor={COLORS.textMuted} />
              </View>


              <TouchableOpacity style={[styles.submitButton, loading && { opacity: 0.5 }]} onPress={handleSubmit} disabled={loading} activeOpacity={0.8}>
                <LinearGradient colors={GRADIENTS.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.submitGradient}>
                  {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitButtonText}>{isSignUp ? 'Sign Up' : 'Sign In'}</Text>}
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={{ marginTop: 18, alignItems: 'center' }} onPress={() => { setIsSignUp(!isSignUp); clearError(); }} disabled={loading}>
                <Text style={{ color: COLORS.secondary, fontSize: 14, ...FONTS.bodyMedium }}>{isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // ── Main welcome ────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 0.5, y: 1 }} style={styles.gradientBg}>
        {/* Decorative floating orbs */}
        <Animated.View style={[styles.decorOrb, { width: 240, height: 240, top: -80, left: -60, backgroundColor: '#FFFFFF', opacity: pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [0.08, 0.16] }), transform: [{ scale: pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] }) }] }]} />
        <View style={[styles.decorOrb, { width: 160, height: 160, top: 100, right: -50, backgroundColor: COLORS.secondary, opacity: 0.15 }]} />
        <View style={[styles.decorOrb, { width: 100, height: 150, bottom: 250, left: -20, backgroundColor: COLORS.goldLight, opacity: 0.1 }]} />
        <View style={[styles.decorOrb, { width: 80, height: 80, bottom: 200, right: 30, backgroundColor: '#FFFFFF', opacity: 0.06 }]} />

        {/* Logo */}
        <Animated.View style={[styles.logoRowTop, { opacity: fadeAnim, transform: [{ scale: logoScaleAnim }] }]}>
          <View style={styles.logoIconWrap}>
            <MaterialCommunityIcons name="bank" size={20} color={COLORS.primary} />
          </View>
          <Text style={styles.logo}>Fund<Text style={{ color: COLORS.goldLight }}>Wise</Text></Text>
        </Animated.View>

        {/* Slides */}
        <Animated.View style={[{ flex: 1 }, { opacity: fadeAnim, transform: [{ translateY: slideUpAnim }] }]}>
          <ScrollView ref={scrollRef} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={handleScroll}>
            {SLIDES.map((slide) => (
              <View key={slide.id} style={styles.slide}>
                <View style={styles.slideIconBadge}>
                  <View style={[styles.slideIconInner, { backgroundColor: slide.accentColor }]}>
                    {slide.iconLib === 'MaterialCommunityIcons' && <MaterialCommunityIcons name={slide.iconName as any} size={22} color="#FFF" />}
                    {slide.iconLib === 'FontAwesome5' && <FontAwesome5 name={slide.iconName as any} size={20} color="#FFF" />}
                    {slide.iconLib === 'Ionicons' && <Ionicons name={slide.iconName as any} size={22} color="#FFF" />}
                  </View>
                </View>
                <View style={styles.mascotWrap}>
                  <View style={[styles.mascotGlow, { backgroundColor: '#FFFFFF' }]} />
                  <Image source={slide.mascot} style={styles.slideMascot} resizeMode="contain" />
                </View>
                <Text style={styles.slideTitle}>{slide.title}</Text>
                <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
              </View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Pagination */}
        <View style={styles.pagination}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, activeSlide === i ? styles.dotActive : styles.dotInactive]} />
          ))}
        </View>

        {/* Bottom Buttons */}
        <View style={styles.bottomSection}>
          <Animated.View style={{ opacity: btnAnims[0], transform: [{ translateY: btnAnims[0].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
            <TouchableOpacity style={styles.googleButton} activeOpacity={0.8} disabled={loading}
              onPress={async () => { const r = await signInWithGoogle(); if (r.success) navigation.navigate('Home'); else if (r.error && r.error !== 'Google sign in was cancelled') Alert.alert('Failed', r.error); }}>
              <View style={styles.googleIconC}><Text style={styles.googleIcon}>G</Text></View>
              <Text style={styles.googleButtonText}>Sign in with Google</Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View style={{ opacity: btnAnims[1], transform: [{ translateY: btnAnims[1].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
            <TouchableOpacity style={styles.emailButton} activeOpacity={0.8} onPress={() => { setShowAuthForm(true); setIsSignUp(false); }}>
              <Ionicons name="mail-outline" size={18} color={COLORS.primary} style={{ marginRight: 10 }} />
              <Text style={styles.emailButtonText}>Sign in with Email</Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View style={{ opacity: btnAnims[2], transform: [{ translateY: btnAnims[2].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
            <TouchableOpacity style={styles.primaryCTA} onPress={() => navigation.navigate('Onboarding')} activeOpacity={0.8}>
              <LinearGradient colors={GRADIENTS.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.primaryCTAGradient}>
                <Text style={styles.primaryCTAText}>Get Started</Text>
                <View style={styles.ctaArrow}><Ionicons name="arrow-forward" size={18} color={COLORS.primary} /></View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  gradientBg: { flex: 1 },
  decorOrb: { position: 'absolute', borderRadius: 999 },
  authSafeArea: { flex: 1, backgroundColor: COLORS.bgScreen },
  // Logo
  logoRowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 50, zIndex: 10 },
  logoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  logoIconWrap: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', marginRight: 10, ...SHADOWS.card },
  logo: { fontSize: 36, ...FONTS.displayBold, color: '#FFFFFF' },
  // Welcome back
  welcomeBackContent: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  mascotWrap: { justifyContent: 'center', alignItems: 'center', marginVertical: 16 },
  mascotGlow: { position: 'absolute', width: 200, height: 200, borderRadius: 100, opacity: 0.12 },
  mascotImage: { width: 240, height: 240 },
  tagline: { fontSize: 18, color: 'rgba(255,255,255,0.8)', textAlign: 'center', ...FONTS.bodyMedium },
  taglineBold: { fontSize: FONT_SIZES.h1, ...FONTS.displayBold, color: '#FFFFFF', textAlign: 'center' },
  // Slides
  slide: { width, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  slideIconBadge: { marginBottom: 18 },
  slideIconInner: { width: 56, height: 56, borderRadius: 20, justifyContent: 'center', alignItems: 'center', ...SHADOWS.md },
  slideMascot: { width: 220, height: 220 },
  slideTitle: { fontSize: FONT_SIZES.h1, ...FONTS.displayBold, color: '#FFFFFF', textAlign: 'center', lineHeight: 40, marginBottom: 12 },
  slideSubtitle: { fontSize: FONT_SIZES.bodySmall, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 22, ...FONTS.bodyMedium, paddingHorizontal: 10 },
  // Pagination
  pagination: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 20, zIndex: 10 },
  dot: { height: 7, borderRadius: 4, marginHorizontal: 4 },
  dotActive: { width: 30, backgroundColor: '#FFFFFF' },
  dotInactive: { width: 8, backgroundColor: 'rgba(255,255,255,0.4)' },
  // Bottom
  bottomSection: { backgroundColor: '#FFFFFF', borderTopLeftRadius: RADIUS.xxl, borderTopRightRadius: RADIUS.xxl, paddingHorizontal: SPACING.xxl, paddingTop: SPACING.xxl, paddingBottom: 36, ...SHADOWS.cardLifted, zIndex: 10 },
  googleButton: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 16, borderRadius: RADIUS.xl, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COLORS.border, marginBottom: 12, ...SHADOWS.card },
  googleIconC: { width: 30, height: 30, borderRadius: 10, backgroundColor: COLORS.primarySoft, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  googleIcon: { fontSize: 16, fontWeight: 'bold' as const, color: COLORS.primary },
  googleButtonText: { fontSize: 16, color: COLORS.textPrimary, ...FONTS.bodyBold },
  emailButton: { flexDirection: 'row', backgroundColor: COLORS.primaryMuted, paddingVertical: 16, borderRadius: RADIUS.xl, alignItems: 'center', justifyContent: 'center', marginBottom: 12, borderWidth: 1, borderColor: COLORS.borderGreen },
  emailButtonText: { fontSize: 16, color: COLORS.primary, ...FONTS.bodyBold },
  primaryCTA: { borderRadius: RADIUS.xl, overflow: 'hidden', ...SHADOWS.greenGlow },
  primaryCTAGradient: { flexDirection: 'row', paddingVertical: 18, paddingHorizontal: 28, borderRadius: RADIUS.xl, alignItems: 'center', justifyContent: 'center' },
  primaryCTAText: { fontSize: 16, color: '#FFFFFF', ...FONTS.headingBold, marginRight: 10 },
  ctaArrow: { width: 32, height: 32, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  // Auth
  authContainer: { flex: 1, padding: 24, backgroundColor: COLORS.bgScreen, minHeight: '100%' as any },
  backButton: { flexDirection: 'row', alignItems: 'center', marginTop: 40, marginBottom: 24 },
  backButtonIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  backButtonText: { fontSize: 16, color: COLORS.textSecondary, ...FONTS.bodyBold },
  authTitle: { fontSize: FONT_SIZES.h1, ...FONTS.displayBold, color: COLORS.textPrimary, marginBottom: 8 },
  authSubtitle: { fontSize: 16, color: COLORS.textSecondary, marginBottom: 32, lineHeight: 24 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: COLORS.border, borderRadius: RADIUS.lg, marginBottom: 16, paddingHorizontal: 16 },
  input: { flex: 1, paddingVertical: 16, fontSize: 16, color: COLORS.textPrimary, ...FONTS.bodyMedium },
  submitButton: { borderRadius: RADIUS.lg, overflow: 'hidden', marginTop: 8, ...SHADOWS.greenGlow },
  submitGradient: { paddingVertical: 18, borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center' },
  submitButtonText: { color: '#fff', fontSize: 16, ...FONTS.headingBold },
  errorText: { color: COLORS.error, fontSize: 14, marginBottom: 12, textAlign: 'center', ...FONTS.bodyMedium },
});
