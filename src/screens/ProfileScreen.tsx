import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Easing,
  Image,
  Alert,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import BottomNav from '../components/BottomNav';
import { haptics } from '../lib/haptics';
import { useUserStore } from '../store/userStore';
import { useWorlds } from '../hooks/useLearning';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../lib/supabase';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { COLORS, GRADIENTS, FONTS, FONT_SIZES, RADIUS, SHADOWS } from '../lib/theme';

// Animated Ring Component for Avatar
const AnimatedAvatarRing = ({ children }: { children: React.ReactNode }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startRotation = () => {
      rotateAnim.setValue(0);
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) startRotation();
      });
    };
    startRotation();
    return () => rotateAnim.stopAnimation();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={s.avatarRingContainer}>
      <Animated.View style={[s.avatarRingOuter, { transform: [{ rotate }] }]} />
      <View style={s.avatarRingInner}>{children}</View>
    </View>
  );
};

// Premium Stat Card matching Home Screen theme
const StatCard = ({ iconName, iconLib, value, label }: any) => (
  <View style={s.statCard}>
    <View style={s.statIconGradientWrap}>
      {iconLib === 'mci' ? (
        <MaterialCommunityIcons name={iconName} size={24} color="#FFF" />
      ) : iconLib === 'fa5' ? (
        <FontAwesome5 name={iconName} size={20} color="#FFF" />
      ) : (
        <Ionicons name={iconName} size={22} color="#FFF" />
      )}
    </View>
    <Text style={s.statValue}>{value}</Text>
    <Text style={s.statLabel}>{label}</Text>
  </View>
);

// Navigation Row Item matching the new theme
const NavRow = ({ icon, title, subtitle, onPress }: any) => (
  <TouchableOpacity style={s.navRowCard} onPress={onPress} activeOpacity={0.8}>
    <View style={s.navIconGradientWrap}>
      <Ionicons name={icon} size={20} color="#FFF" />
    </View>
    <View style={s.navRowContent}>
      <Text style={s.navRowTitle}>{title}</Text>
      {subtitle && <Text style={s.navRowSubtitle}>{subtitle}</Text>}
    </View>
    <Ionicons name="chevron-forward" size={20} color="#FFF" />
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, setUser, logout } = useUserStore();
  const { worlds } = useWorlds();
  
  const [uploading, setUploading] = useState(false);
  const [avatarMenuVisible, setAvatarMenuVisible] = useState(false);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const worldsCompleted = worlds?.filter(w => w.total_levels > 0 && w.levels_completed >= w.total_levels).length || 0;
  const totalWorlds = worlds?.length || 30;

  const currentLevel = user?.level || 1;
  const currentXP = user?.xp || 0;
  const streak = user?.streak || 0;

  const getLevelTitle = (level: number) => {
    if (level <= 5) return 'Curious Cub';
    if (level <= 10) return 'Rising Star';
    if (level <= 20) return 'Smart Investor';
    if (level <= 30) return 'Market Maven';
    return 'Investment Guru';
  };

  const handleLogout = () => {
    setLogoutModalVisible(true);
  };

  if (!user) {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Artistic Background Elements */}
      

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      
      {/* Avatar Modal */}
      <Modal visible={avatarMenuVisible} transparent animationType="fade" onRequestClose={() => setAvatarMenuVisible(false)}>
        <Pressable style={s.menuOverlay} onPress={() => setAvatarMenuVisible(false)}>
          <Pressable style={s.menuCard} onPress={(e) => e.stopPropagation()}>
            <View style={s.menuHandle} />
            <Text style={s.menuTitle}>Profile Picture</Text>
            <View style={{ height: 20 }} />
            <TouchableOpacity style={[s.menuOptionCancel, { borderColor: '#FFF' }]} onPress={() => setAvatarMenuVisible(false)}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFF' }}>Close</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Custom Logout Modal */}
      <Modal visible={logoutModalVisible} transparent animationType="fade" onRequestClose={() => setLogoutModalVisible(false)}>
        <Pressable style={s.menuOverlay} onPress={() => setLogoutModalVisible(false)}>
          <Pressable style={s.menuCard} onPress={(e) => e.stopPropagation()}>
            <View style={s.menuHandle} />
            <Text style={s.menuTitle}>Log Out</Text>
            <Text style={{ fontSize: 16, color: '#FFF', marginVertical: 16, textAlign: 'center' }}>Are you sure you want to log out of your account?</Text>
            
            <View style={{ width: '100%', gap: 12 }}>
              <TouchableOpacity 
                style={[s.menuOptionCancel, { backgroundColor: '#F0FAF5', borderColor: '#F0FAF5' }]} 
                onPress={async () => {
                  haptics.success();
                  setLogoutModalVisible(false);
                  await supabase.auth.signOut();
                  await logout();
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#08756D' }}>Yes, Log Out</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={s.menuOptionCancel} onPress={() => setLogoutModalVisible(false)}>
                <Text style={{ fontSize: 16, fontWeight: '600', color: '#FFF' }}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>


      <ScrollView style={s.scrollView} showsVerticalScrollIndicator={false}>
        
        {/* TOP HEADER WRAPPER */}
        <View style={s.headerWrapper}>
          <LinearGradient
            colors={GRADIENTS.header}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={s.headerCard}
          >
            {/* Orbs */}
            
            
            
            <View style={s.headerTopRow}>
              <Text style={s.headerTitle}>Profile</Text>
              <TouchableOpacity style={s.settingsBtn} onPress={() => navigation.navigate('Settings' as never)}>
                <Ionicons name="settings-outline" size={22} color="#FFF" />
              </TouchableOpacity>
            </View>

            <View style={s.avatarSection}>
              <TouchableOpacity onPress={() => setAvatarMenuVisible(true)} disabled={uploading}>
                <AnimatedAvatarRing>
                  <View style={s.avatarInner}>
                    {user.avatar_url ? (
                      <Image source={{ uri: user.avatar_url }} style={s.avatarImage} />
                    ) : (
                      <Text style={s.avatarInitial}>{(user.name || 'U').charAt(0).toUpperCase()}</Text>
                    )}
                  </View>
                </AnimatedAvatarRing>
              </TouchableOpacity>

              <Text style={s.userName}>{user.name || 'FundWise Learner'}</Text>
              <View style={s.levelBadge}>
                <FontAwesome5 name="star" size={12} color={COLORS.gold} />
                <Text style={s.levelBadgeText}>Level {currentLevel} • {getLevelTitle(currentLevel)}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* 🌟 STATS GRID (Match Home Screen style) 🌟 */}
        <View style={s.statsRow}>
          <StatCard 
            iconName="fire" iconLib="mci" 
            value={streak.toString()} label="Day Streak" 
          />
          <StatCard 
            iconName="star" iconLib="fa5" 
            value={currentXP.toLocaleString()} label="Total XP" 
          />
          <StatCard 
            iconName="earth" iconLib="mci" 
            value={`${worldsCompleted}/${totalWorlds}`} label="Worlds" 
          />
        </View>

        {/* 🌟 EXPLORE / ACTIONS 🌟 */}
        <View style={s.sectionWrapper}>
          <View style={{ width: '100%', marginBottom: 16 }}>
            <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.headingTab}>
              <Text style={s.headingTabText}>Explore</Text>
            </LinearGradient>
          </View>
          <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.bigGradientCard}>
            <NavRow 
              icon="trophy" title="Trophy Room" subtitle="View your achievements"
              onPress={() => navigation.navigate('TrophyRoom' as never)}
            />
            <NavRow 
              icon="ribbon" title="Certificates" subtitle="Your completed courses"
              onPress={() => navigation.navigate('CertificateVault' as never)}
            />
            <NavRow 
              icon="calculator" title="Calculators" subtitle="SIP, ROI & more"
              onPress={() => navigation.navigate('CalculatorHub' as never)}
            />
          </LinearGradient>
        </View>

        {/* 🌟 ACCOUNT & SETTINGS 🌟 */}
        <View style={s.sectionWrapper}>
          <View style={{ width: '100%', marginBottom: 16 }}>
            <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.headingTab}>
              <Text style={s.headingTabText}>Account</Text>
            </LinearGradient>
          </View>
          <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.bigGradientCard}>
            <NavRow 
              icon="person" title="Edit Profile" 
              onPress={() => setAvatarMenuVisible(true)}
            />
            <NavRow 
              icon="shield-checkmark" title="Privacy & Security" 
              onPress={() => navigation.navigate('PrivacySecurity' as never)}
            />
            <NavRow 
              icon="help-buoy" title="Help & Support" 
              onPress={() => navigation.navigate('HelpSupport' as never)}
            />
            <NavRow 
              icon="log-out-outline" title="Log Out" 
              onPress={handleLogout}
            />
          </LinearGradient>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
      </KeyboardAvoidingView>
      <BottomNav active="Profile" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  // #0B8B70 is a deep green with a tinge of blue, slightly muted
  container: { flex: 1, backgroundColor: '#D6EFE0', position: 'relative', overflow: 'hidden' },
  scrollView: { flex: 1 },
  bgOrbBlue: {
    position: 'absolute',
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: COLORS.secondary, // Blue color
    opacity: 0.4,
    right: -150,
    // Add a blur effect via CSS-like shadow if possible, or just rely on opacity
  },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  // Header
  headerWrapper: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerCard: {
    borderRadius: RADIUS.xxl,
    padding: 24,
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  headerOrb: { position: 'absolute', borderRadius: 999 },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    zIndex: 10,
  },
  headerTitle: { fontSize: FONT_SIZES.h1, ...FONTS.displayBold, color: '#FFF' },
  settingsBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  
  // Avatar
  avatarSection: { alignItems: 'center', zIndex: 10 },
  avatarRingContainer: { width: 110, height: 110, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarRingOuter: {
    position: 'absolute', width: 110, height: 110, borderRadius: 55,
    borderWidth: 3, borderTopColor: '#FFF', borderBottomColor: 'transparent',
    borderLeftColor: 'rgba(255,255,255,0.3)', borderRightColor: 'transparent',
  },
  avatarRingInner: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center',
    ...SHADOWS.md,
  },
  avatarInner: { width: 84, height: 84, borderRadius: 42, backgroundColor: COLORS.primarySoft, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  avatarImage: { width: '100%', height: '100%' },
  avatarInitial: { fontSize: 36, ...FONTS.displayBold, color: COLORS.primary },
  
  userName: { fontSize: 24, ...FONTS.displayBold, color: '#FFF', marginBottom: 8 },
  levelBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, gap: 6,
  },
  levelBadgeText: { fontSize: 14, ...FONTS.bodyBold, color: '#FFF' },

  // Stats Row
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 1.5, borderColor: '#FFF',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
  },
  statIconGradientWrap: {
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)'
  },
  statValue: { fontSize: 20, fontWeight: '800', color: '#FFF', marginBottom: 2 },
  statLabel: { fontSize: 14, fontWeight: '600', color: '#FFF' },

  // Sections
  sectionWrapper: { paddingHorizontal: 16, marginBottom: 30 },
  bigGradientCard: { padding: 16, borderRadius: RADIUS.xl, ...SHADOWS.md, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  headingTab: { width: '100%', paddingVertical: 18, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  headingTabText: { fontSize: 18, fontFamily: 'Inter-Bold', fontWeight: 'bold', color: '#FFF', textTransform: 'uppercase', letterSpacing: 0.5 },

  
  // Nav Rows
  navRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    padding: 16,
    borderRadius: RADIUS.lg,
    marginBottom: 12,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)'
  },
  navIconGradientWrap: {
    width: 46, height: 46, borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 16,
  },
  navRowContent: { flex: 1 },
  navRowTitle: { fontSize: 16, fontWeight: '700', color: '#FFF', marginBottom: 2 },
  navRowSubtitle: { fontSize: 14, fontWeight: '600', color: '#FFF' },

  // Menu Modal
  menuOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end',
  },
  menuCard: {
      backgroundColor: '#08756D', borderTopLeftRadius: 24, borderTopRightRadius: 24,
      padding: 24, alignItems: 'center', paddingBottom: 40, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.3)'
    },
  menuHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#E0E0E0', marginBottom: 20 },
  menuTitle: { fontSize: 20, ...FONTS.displayBold, color: '#FFF' },
  menuOptionCancel: {
      width: '100%', padding: 16, borderRadius: 16, alignItems: 'center',
      borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.3)', marginTop: 10, backgroundColor: 'rgba(255, 255, 255, 0.1)'
    },
});
