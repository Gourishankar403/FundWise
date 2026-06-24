import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StatusBar, SafeAreaView, Image, StyleSheet,
  ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Animated, Easing, Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { useAuth } from '../hooks/useAuth';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, GRADIENTS, FONTS, FONT_SIZES, RADIUS, SHADOWS } from '../lib/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { signUp, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const mascotScale = useRef(new Animated.Value(0.5)).current;
  const inputAnims = useRef([new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 600, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.spring(mascotScale, { toValue: 1, friction: 5, tension: 60, useNativeDriver: true }),
      ]),
      Animated.timing(slideUpAnim, { toValue: 0, duration: 500, easing: Easing.out(Easing.back(1.2)), useNativeDriver: true }),
      Animated.stagger(100, inputAnims.map(a => Animated.spring(a, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }))),
      Animated.spring(buttonAnim, { toValue: 1, friction: 5, tension: 70, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleSignUp = async () => {
    if (!name.trim()) { Alert.alert('Missing', 'Please enter your name'); return; }
    if (!email.trim()) { Alert.alert('Missing', 'Please enter your email'); return; }
    if (!password.trim() || password.length < 6) { Alert.alert('Invalid', 'Password must be at least 6 characters'); return; }
    const result = await signUp(email, password, name);
    if (result.success) Alert.alert('Welcome!', `Great to have you, ${name}! +50 XP earned!`, [{ text: 'Start Learning', onPress: () => navigation.navigate('Quiz') }]);
    else Alert.alert('Sign Up Failed', result.error || 'Please try again');
  };

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bgScreen} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {/* Decorative orbs */}
          <View style={[s.orb, { width: 220, height: 220, top: -80, left: -60, backgroundColor: COLORS.tealLight, opacity: 0.15 }]} />
          <View style={[s.orb, { width: 160, height: 160, top: 200, right: -50, backgroundColor: COLORS.secondaryLight, opacity: 0.12 }]} />
          <View style={[s.orb, { width: 120, height: 120, bottom: 100, left: -20, backgroundColor: COLORS.goldLight, opacity: 0.1 }]} />

          <View style={s.content}>
            <View style={s.card}>
              {/* Top accent bar */}
              <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.cardAccent} />

              <Animated.Text style={[s.title, { opacity: fadeAnim }]}>Your Journey{'\n'}Begins!</Animated.Text>

              <Animated.View style={{ transform: [{ scale: mascotScale }] }}>
                <View style={s.mascotGlow} />
                <Image source={require('../../photos/mascott poses/cheerleader.png')} style={s.mascotImage} resizeMode="contain" />
              </Animated.View>

              <Animated.View style={[s.form, { opacity: fadeAnim, transform: [{ translateY: slideUpAnim }] }]}>
                {[
                  { icon: 'person-outline', placeholder: 'Your Name', value: name, onChangeText: setName, autoCapitalize: 'words' as const },
                  { icon: 'mail-outline', placeholder: 'Email', value: email, onChangeText: setEmail, keyboardType: 'email-address' as const, autoCapitalize: 'none' as const },
                  { icon: 'lock-closed-outline', placeholder: 'Password (min 6 characters)', value: password, onChangeText: setPassword, secureTextEntry: true, autoCapitalize: 'none' as const },
                ].map((inp, i) => (
                  <Animated.View key={i} style={[s.inputWrapper, { opacity: inputAnims[i], transform: [{ translateX: inputAnims[i].interpolate({ inputRange: [0, 1], outputRange: [-20, 0] }) }] }]}>
                    <Ionicons name={inp.icon as any} size={18} color={COLORS.textMuted} style={{ marginRight: 12 }} />
                    <TextInput style={s.input} placeholder={inp.placeholder} placeholderTextColor={COLORS.textMuted} value={inp.value} onChangeText={inp.onChangeText}
                      autoCapitalize={inp.autoCapitalize} keyboardType={inp.keyboardType as any} secureTextEntry={inp.secureTextEntry} editable={!loading} />
                  </Animated.View>
                ))}

                <View style={s.xpRow}>
                  <View style={s.xpBadge}>
                    <MaterialCommunityIcons name="gift-outline" size={16} color={COLORS.gold} />
                    <Text style={s.xpText}> +50 XP for signing up!</Text>
                  </View>
                </View>

                <Animated.View style={{ opacity: buttonAnim, transform: [{ scale: buttonAnim.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }] }}>
                  <TouchableOpacity style={[s.button, loading && { opacity: 0.5 }]} onPress={handleSignUp} activeOpacity={0.8} disabled={loading}>
                    <LinearGradient colors={GRADIENTS.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.buttonGradient}>
                      {loading ? <ActivityIndicator color="#FFF" /> : <>
                        <Text style={s.buttonText}>Create Account</Text>
                        <View style={s.buttonArrow}><Ionicons name="arrow-forward" size={16} color={COLORS.primary} /></View>
                      </>}
                    </LinearGradient>
                  </TouchableOpacity>
                </Animated.View>

                <TouchableOpacity style={s.skipButton} onPress={() => navigation.navigate('Quiz')} disabled={loading}>
                  <Text style={s.skipText}>Skip for now</Text>
                  <Ionicons name="arrow-forward" size={14} color={COLORS.secondary} style={{ marginLeft: 4 }} />
                </TouchableOpacity>
              </Animated.View>

              <Text style={s.disclaimer}>For educational purposes only. Not financial advice</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgScreen },
  scrollContent: { flexGrow: 1, justifyContent: 'center' },
  orb: { position: 'absolute', borderRadius: 999 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, minHeight: 600 },
  card: { backgroundColor: '#FFFFFF', borderRadius: RADIUS.xxl, padding: 30, width: '100%', maxWidth: 400, alignItems: 'center', ...SHADOWS.cardLifted, overflow: 'hidden' },
  cardAccent: { position: 'absolute', top: 0, left: 0, right: 0, height: 4, borderTopLeftRadius: RADIUS.xxl, borderTopRightRadius: RADIUS.xxl },
  title: { fontSize: FONT_SIZES.h2, ...FONTS.displayBold, color: COLORS.textPrimary, marginBottom: 24, textAlign: 'center', lineHeight: 34 },
  mascotGlow: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: COLORS.primaryLight, opacity: 0.12, top: 10, left: 10 },
  mascotImage: { width: 160, height: 160, marginBottom: 24 },
  form: { width: '100%', gap: 14 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.bgSecondary, borderRadius: RADIUS.lg, paddingHorizontal: 16, borderWidth: 1.5, borderColor: COLORS.border },
  input: { flex: 1, paddingVertical: 16, fontSize: 16, color: COLORS.textPrimary, ...FONTS.bodyMedium },
  xpRow: { flexDirection: 'row', justifyContent: 'center' },
  xpBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: RADIUS.pill, backgroundColor: COLORS.goldSoft, borderWidth: 1, borderColor: COLORS.goldLight },
  xpText: { fontSize: 14, color: COLORS.goldDark, ...FONTS.bodyBold },
  button: { borderRadius: RADIUS.xl, overflow: 'hidden', ...SHADOWS.greenGlow },
  buttonGradient: { flexDirection: 'row', paddingVertical: 18, borderRadius: RADIUS.xl, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: FONT_SIZES.h4, color: '#FFF', ...FONTS.headingBold, marginRight: 10 },
  buttonArrow: { width: 30, height: 30, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  skipButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12 },
  skipText: { fontSize: 14, color: COLORS.secondary, ...FONTS.bodyMedium },
  disclaimer: { fontSize: 10, color: COLORS.textMuted, textAlign: 'center', marginTop: 20 },
});
