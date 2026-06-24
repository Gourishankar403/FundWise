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
  Dimensions,
  Animated,
  Easing,
  Image,
  Alert,
  Modal,
  BackHandler,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import BottomNav from '../components/BottomNav';
import { haptics } from '../lib/haptics';
import { useUserStore } from '../store/userStore';
import { useWorlds } from '../hooks/useLearning';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../lib/supabase';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { COLORS, GRADIENTS, FONTS, FONT_SIZES, RADIUS, SHADOWS } from '../lib/theme';

const { width } = Dimensions.get('window');

// Animated Ring Component for Avatar - Truly infinite rotation
const AnimatedAvatarRing = ({ children }: { children: React.ReactNode }) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Create truly infinite rotation - the key is to never reset the value
    const startRotation = () => {
      rotateAnim.setValue(0);
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          startRotation(); // Recursively restart for seamless loop
        }
      });
    };
    startRotation();

    return () => {
      rotateAnim.stopAnimation();
    };
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.avatarRingContainer}>
      <Animated.View
        style={[
          styles.avatarRingOuter,
          { transform: [{ rotate }] },
        ]}
      />
      <View style={styles.avatarRingInner}>{children}</View>
    </View>
  );
};

// Simple Stat Card Component with static emoji
const StatCard = ({
  icon,
  value,
  label,
  gradientColors,
}: {
  icon: string;
  value: string;
  label: string;
  gradientColors: readonly [string, string];
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[styles.statCard, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={styles.statCardTouchable}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statIconGradient}
        >
          <Text style={styles.statIcon}>{icon}</Text>
          {/* icon is emoji, passed through — will be replaced at call site */}
        </LinearGradient>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Enhanced Navigation Button Component
const NavButton = ({
  icon,
  label,
  onPress,
  gradientColors,
  delay = 0,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  gradientColors: readonly [string, string];
  delay?: number;
}) => {
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 400,
        delay,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.92,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.navButtonContainer,
        { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
      ]}
    >
      <TouchableOpacity
        style={styles.navButton}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.navIconGradient}
        >
          <Text style={styles.navIcon}>{icon}</Text>
          {/* icon is emoji, passed through — will be replaced at call site */}
        </LinearGradient>
        <Text style={styles.navLabel}>{label}</Text>
        <View style={styles.navArrow}>
          <Text style={styles.navArrowText}>→</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Animated XP Progress Bar Component
const XPProgressBar = ({
  currentXP,
  maxXP,
  level,
}: {
  currentXP: number;
  maxXP: number;
  level: number;
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const shimmerAnim = useRef(new Animated.Value(0)).current;
  const progress = Math.min((currentXP / maxXP) * 100, 100);

  useEffect(() => {
    // Progress fill animation
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 1200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    // Shimmer animation
    Animated.loop(
      Animated.timing(shimmerAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [progress]);

  const animatedWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const shimmerTranslate = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 300],
  });

  return (
    <View style={styles.xpContainer}>
      <View style={styles.xpHeader}>
        <View style={styles.xpLevelBadge}>
          <Text style={styles.xpLevelText}>Level {level}</Text>
        </View>
        <Text style={styles.xpProgressText}>
          {currentXP.toLocaleString()} / {maxXP.toLocaleString()} XP
        </Text>
      </View>
      <View style={styles.xpBarBackground}>
        <Animated.View style={[styles.xpBarFill, { width: animatedWidth }]}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.primaryDark, COLORS.accent] as const}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          <Animated.View
            style={[
              styles.xpShimmer,
              { transform: [{ translateX: shimmerTranslate }] },
            ]}
          />
        </Animated.View>
      </View>
      <Text style={styles.xpNextLevel}>
        {maxXP - currentXP} XP to Level {level + 1}
      </Text>
    </View>
  );
};

// Achievement Badge Component
const AchievementBadge = ({
  icon,
  title,
  unlocked,
}: {
  icon: string;
  title: string;
  unlocked: boolean;
}) => (
  <View style={[styles.achievementBadge, !unlocked && styles.achievementLocked]}>
    <Text style={styles.achievementIcon}>{unlocked ? icon : '🔒'}</Text>
    <Text style={[styles.achievementTitle, !unlocked && styles.achievementTitleLocked]}>
      {title}
    </Text>
  </View>
);

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, setUser } = useUserStore();
  const { worlds } = useWorlds();
  const [uploading, setUploading] = useState(false);
  const [avatarMenuVisible, setAvatarMenuVisible] = useState(false);

  // Header glow animation
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2500,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2500,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Close avatar menu on Android back press
  useEffect(() => {
    if (!avatarMenuVisible) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setAvatarMenuVisible(false);
      return true; // prevent default (e.g. exiting app)
    });
    return () => sub.remove();
  }, [avatarMenuVisible]);

  // Pick image from gallery
  const pickImage = async () => {
    try {
      // Request permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please allow access to your photo library to change your profile picture.');
        return;
      }

      // Pick image (resize + compress to stay under 1MB bucket limit)
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        await uploadImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  // Take photo with camera
  const takePhoto = async () => {
    try {
      // Request permissions
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please allow access to your camera to take a profile picture.');
        return;
      }

      // Take photo (resize + compress to stay under 1MB bucket limit)
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        await uploadImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  // Decode base64 to ArrayBuffer (fetch(file://) fails on Android RN)
  const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  };

  // Extract storage path from avatar URL (e.g. avatars/userId-123.jpg)
  const getAvatarStoragePath = (avatarUrl: string): string | null => {
    const match = avatarUrl.match(/\/user-avatars\/(.+)$/);
    return match ? match[1] : null;
  };

  // Delete old avatar from bucket before replacing (no-op if not from our bucket)
  const deleteOldAvatarFromBucket = async () => {
    if (!user?.avatar_url) return;
    const path = getAvatarStoragePath(user.avatar_url);
    if (!path) return; // e.g. Google profile photo URL
    await supabase.storage.from('user-avatars').remove([path]);
  };

  // Resize + compress image to stay under 1MB bucket limit (512px, JPEG 0.6)
  const resizeAndCompress = async (uri: string): Promise<{ base64: string; uri: string }> => {
    const result = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width: 512, height: 512 } }],
      {
        compress: 0.6,
        format: ImageManipulator.SaveFormat.JPEG,
        base64: true,
      }
    );
    if (!result.base64) throw new Error('Failed to process image');
    return { base64: result.base64, uri: result.uri };
  };

  // Upload image to Supabase storage (user-avatars bucket)
  const uploadImage = async (uri: string) => {
    if (!user) return;

    setUploading(true);
    try {
      // Delete old avatar from bucket before uploading new one
      await deleteOldAvatarFromBucket();

      // Resize & compress to stay under 1MB, then get base64 (fetch(file://) fails on Android)
      const { base64 } = await resizeAndCompress(uri);
      const uploadBody = base64ToArrayBuffer(base64);

      const fileName = `${user.id}-${Date.now()}.jpg`;
      const filePath = `avatars/${fileName}`;
      const contentType = 'image/jpeg';

      // Upload to Supabase Storage bucket: user-avatars
      const { error: uploadError } = await supabase.storage
        .from('user-avatars')
        .upload(filePath, uploadBody, {
          contentType,
          upsert: true,
        });

      if (uploadError) {
        console.error('Storage upload error:', uploadError);
        throw new Error(
          uploadError.message ||
            'Failed to upload. Make sure the user-avatars bucket exists. Run supabase/storage_avatars_setup.sql in Supabase SQL Editor.'
        );
      }

      // Get public URL for the uploaded file
      const { data: urlData } = supabase.storage
        .from('user-avatars')
        .getPublicUrl(filePath);

      const publicUrl = urlData.publicUrl;

      // Update user profile with new avatar URL in users table
      const { error: updateError } = await supabase
        .from('users')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id);

      if (updateError) throw updateError;

      // Update local state
      setUser({ ...user, avatar_url: publicUrl });
      Alert.alert('Success', 'Profile picture updated!');
    } catch (error) {
      console.error('Error uploading image:', error);
      const message = error instanceof Error ? error.message : 'Failed to upload image. Please try again.';
      Alert.alert('Error', message);
    } finally {
      setUploading(false);
    }
  };

  // Remove profile photo
  const removeProfilePhoto = async () => {
    if (!user) return;

    try {
      // Delete from storage bucket first (if it's from our bucket)
      await deleteOldAvatarFromBucket();

      const { error } = await supabase
        .from('users')
        .update({ avatar_url: null })
        .eq('id', user.id);

      if (error) throw error;

      setUser({ ...user, avatar_url: null });
      Alert.alert('Success', 'Profile picture removed!');
    } catch (error) {
      console.error('Error removing profile photo:', error);
      Alert.alert('Error', 'Failed to remove profile picture. Please try again.');
    }
  };

  const closeAvatarMenu = () => setAvatarMenuVisible(false);

  const handleAvatarPress = () => {
    haptics.selection();
    setAvatarMenuVisible(true);
  };

  const menuOption = (iconName: string, label: string, onPress: () => void, destructive?: boolean) => (
    <TouchableOpacity
      key={label}
      style={[styles.menuOption, destructive && styles.menuOptionDestructive]}
      onPress={() => {
        haptics.selection();
        closeAvatarMenu();
        onPress();
      }}
      activeOpacity={0.7}
    >
      <Ionicons name={iconName as any} size={22} color={destructive ? COLORS.error : COLORS.primary} />
      <Text style={[styles.menuOptionText, destructive && styles.menuOptionTextDestructive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  // Calculate worlds completed
  const worldsCompleted =
    worlds?.filter((w) => w.progress && w.levels_completed === w.total_levels).length ||
    0;
  const totalWorlds = worlds?.length || 30;

  // Calculate level title
  const getLevelTitle = (level: number) => {
    if (level <= 5) return 'Curious Cub';
    if (level <= 10) return 'Rising Star';
    if (level <= 20) return 'Smart Investor';
    if (level <= 30) return 'Market Maven';
    return 'Investment Guru';
  };

  // Get level icon based on level
  const getLevelIcon = (level: number): { name: string; lib: 'Ionicons' | 'MaterialCommunityIcons' | 'FontAwesome5'; color: string } => {
    if (level <= 5) return { name: 'paw', lib: 'MaterialCommunityIcons', color: COLORS.primary };
    if (level <= 10) return { name: 'star', lib: 'FontAwesome5', color: '#F9A825' };
    if (level <= 20) return { name: 'trending-up', lib: 'Ionicons', color: '#1976D2' };
    if (level <= 30) return { name: 'bullseye-arrow', lib: 'MaterialCommunityIcons', color: '#E65100' };
    return { name: 'crown', lib: 'FontAwesome5', color: '#F9A825' };
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading your profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const currentLevel = user.level || 1;
  const currentXP = user.xp || 0;
  const maxXP = currentLevel * 1000;
  const streak = user.streak || 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Avatar action menu modal */}
      <Modal
        visible={avatarMenuVisible}
        transparent
        animationType="fade"
        onRequestClose={closeAvatarMenu}
      >
        <Pressable style={styles.menuOverlay} onPress={closeAvatarMenu}>
          <Pressable style={styles.menuCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.menuHandle} />
            <Text style={styles.menuTitle}>Profile Picture</Text>
            <Text style={styles.menuSubtitle}>Choose how to update your photo</Text>
            <View style={styles.menuOptions}>
              {menuOption('camera', 'Take Photo', takePhoto)}
              {menuOption('images', 'Choose from Gallery', pickImage)}
              {user?.avatar_url && menuOption('trash-outline', 'Remove Photo', removeProfilePhoto, true)}
              <TouchableOpacity
                style={[styles.menuOption, styles.menuOptionCancel]}
                onPress={() => {
                  haptics.selection();
                  closeAvatarMenu();
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.menuOptionTextCancel}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section with Gradient */}
        <LinearGradient
          colors={[COLORS.primary, COLORS.primaryDark, COLORS.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerSection}
        >
          {/* Animated background orbs */}
          <Animated.View
            style={[
              styles.headerOrb1,
              {
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.08, 0.18],
                }),
                transform: [
                  {
                    scale: glowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 1.15],
                    }),
                  },
                ],
              },
            ]}
          />
          <Animated.View
            style={[
              styles.headerOrb2,
              {
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.1, 0.2],
                }),
                transform: [
                  {
                    scale: glowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1.1, 1],
                    }),
                  },
                ],
              },
            ]}
          />

          {/* Header Top Row */}
          <View style={styles.headerTopRow}>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => navigation.navigate('Settings' as never)}
            >
              <Ionicons name="settings-outline" size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <TouchableOpacity onPress={handleAvatarPress} disabled={uploading}>
              <AnimatedAvatarRing>
                <View style={styles.avatarInner}>
                  {uploading ? (
                    <ActivityIndicator size="large" color={COLORS.primary} />
                  ) : user.avatar_url ? (
                    <Image
                      source={{ uri: user.avatar_url }}
                      style={styles.avatarImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.avatarPlaceholder}>
                      <Text style={styles.avatarInitial}>
                        {(user.name || 'U').charAt(0).toUpperCase()}
                      </Text>
                    </View>
                  )}
                </View>
              </AnimatedAvatarRing>
            </TouchableOpacity>

            {/* User Name & Level */}
            <Text style={styles.userName}>{user.name || 'FundWise Learner'}</Text>
            <View style={styles.levelTitleBadge}>
              {(() => {
                const levelIcon = getLevelIcon(currentLevel);
                if (levelIcon.lib === 'MaterialCommunityIcons') return <MaterialCommunityIcons name={levelIcon.name as any} size={18} color={levelIcon.color} />;
                if (levelIcon.lib === 'FontAwesome5') return <FontAwesome5 name={levelIcon.name as any} size={16} color={levelIcon.color} />;
                return <Ionicons name={levelIcon.name as any} size={18} color={levelIcon.color} />;
              })()}
              <Text style={styles.levelTitleText}>
                Level {currentLevel} • {getLevelTitle(currentLevel)}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Stats Cards */}
        <View style={styles.statsSection}>
          <StatCard
            icon="🔥"
            value={`${streak}`}
            label="Day Streak"
            gradientColors={['#E65100', '#FF8F00'] as const}
          />
          <StatCard
            icon="⭐"
            value={`${currentXP.toLocaleString()}`}
            label="Total XP"
            gradientColors={[COLORS.primary, COLORS.primaryLight] as const}
          />
          <StatCard
            icon="🌍"
            value={`${worldsCompleted}/${totalWorlds}`}
            label="Worlds"
            gradientColors={['#1565C0', '#1976D2'] as const}
          />
        </View>

        {/* XP Progress Card */}
        <View style={styles.xpCard}>
          <XPProgressBar currentXP={currentXP} maxXP={maxXP} level={currentLevel} />
        </View>

        {/* Quick Achievements */}
        <View style={styles.achievementsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Achievements</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('TrophyRoom' as never)}
            >
              <Text style={styles.sectionLink}>View All →</Text>
              {/* uses icon */}
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.achievementsScroll}
          >
            <AchievementBadge icon="🔥" title="Hot Streak" unlocked={streak >= 3} />
            <AchievementBadge icon="🎓" title="First Lesson" unlocked={true} />
            <AchievementBadge icon="💎" title="Diamond" unlocked={currentLevel >= 10} />
            <AchievementBadge icon="🚀" title="Rocket" unlocked={worldsCompleted >= 5} />
            <AchievementBadge icon="🏆" title="Champion" unlocked={currentLevel >= 20} />
          </ScrollView>
        </View>

        {/* Navigation Grid */}
        <View style={styles.navSection}>
          <Text style={styles.sectionTitle}>Explore</Text>
          <View style={styles.navGrid}>
            <NavButton
              icon="🗺️"
              label="Learning Journey"
              gradientColors={[COLORS.primary, COLORS.primaryLight] as const}
              onPress={() => navigation.navigate('LearningJourney' as never)}
              delay={0}
            />
            <NavButton
              icon="🏆"
              label="Trophy Room"
              gradientColors={['#E65100', '#FF8F00'] as const}
              onPress={() => navigation.navigate('TrophyRoom' as never)}
              delay={100}
            />
            <NavButton
              icon="📜"
              label="Certificate Vault"
              gradientColors={['#1565C0', '#1976D2'] as const}
              onPress={() => navigation.navigate('CertificateVault' as never)}
              delay={200}
            />
            <NavButton
              icon="🧮"
              label="Calculators"
              gradientColors={['#6A1B9A', '#9C27B0'] as const}
              onPress={() => navigation.navigate('CalculatorHub' as never)}
              delay={300}
            />
          </View>
        </View>

        {/* Motivational Quote Card */}
        <View style={styles.quoteCard}>
          <LinearGradient
            colors={[COLORS.primaryMuted, COLORS.secondaryMuted] as const}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.quoteGradient}
          >
            <View style={styles.quoteContent}>
              <Image
                source={require('../../photos/mascott poses/zen master.png')}
                style={styles.quoteMascot}
                resizeMode="contain"
              />
              <View style={styles.quoteTextContainer}>
                <Text style={styles.quoteText}>
                  "Keep learning, keep growing! You're doing amazing!"
                </Text>
                <Ionicons name="sparkles" size={16} color={COLORS.accent} style={{ marginTop: 4 }} />
                <Text style={styles.quoteAuthor}>— Your FundWise Buddy</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      <BottomNav active="Profile" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    color: COLORS.textMuted,
    fontSize: 16,
    fontWeight: '500',
  },

  // Avatar menu modal
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingBottom: 34,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  menuHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.textMuted,
    marginBottom: 20,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
  menuOptions: {
    width: '100%',
    gap: 8,
  },
  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgSecondary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    gap: 14,
  },
  menuOptionDestructive: {
    backgroundColor: COLORS.coralSoft,
  },
  menuOptionCancel: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  menuOptionIcon: {
    fontSize: 22,
  },
  menuOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  menuOptionTextDestructive: {
    color: COLORS.error,
  },
  menuOptionTextCancel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textMuted,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },

  // Header Section
  headerSection: {
    paddingTop: 50,
    paddingBottom: 32,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  headerOrb1: {
    position: 'absolute',
    top: -60,
    left: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.primary,
  },
  headerOrb2: {
    position: 'absolute',
    top: 20,
    right: -50,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: COLORS.secondary + '20',
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  settingsIcon: {
    fontSize: 22,
  },

  // Avatar Section - Updated elegant colors (teal/emerald gradient instead of Google colors)
  avatarSection: {
    alignItems: 'center',
    zIndex: 1,
  },
  avatarRingContainer: {
    width: 130,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarRingOuter: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: 'transparent',
    borderTopColor: COLORS.primary,
    borderRightColor: COLORS.primaryDark,
    borderBottomColor: COLORS.secondary,
    borderLeftColor: COLORS.primaryLight,
  },
  avatarRingInner: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  avatarInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.bgSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 42,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  levelTitleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  levelEmoji: {
    fontSize: 18,
  },
  levelTitleText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.secondary,
  },

  // Stats Section
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: -20,
    gap: 10,
    zIndex: 2,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  statCardTouchable: {
    alignItems: 'center',
    width: '100%',
  },
  statIconGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statIcon: {
    fontSize: 24,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    fontWeight: '500',
  },

  // XP Card
  xpCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 20,
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  xpContainer: {
    width: '100%',
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  xpLevelBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
  },
  xpLevelText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  xpProgressText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  xpBarBackground: {
    height: 14,
    backgroundColor: COLORS.bgScreen,
    borderRadius: 7,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    borderRadius: 7,
    overflow: 'hidden',
  },
  xpShimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    transform: [{ skewX: '-20deg' }],
  },
  xpNextLevel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },

  // Achievements Section
  achievementsSection: {
    marginTop: 24,
    paddingLeft: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  sectionLink: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  achievementsScroll: {
    paddingRight: 16,
  },
  achievementBadge: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 16,
    marginRight: 12,
    width: 85,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  achievementLocked: {
    opacity: 0.5,
    backgroundColor: COLORS.bgSecondary,
  },
  achievementIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  achievementTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  achievementTitleLocked: {
    color: COLORS.textMuted,
  },

  // Navigation Section
  navSection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  navGrid: {
    marginTop: 14,
    gap: 12,
  },
  navButtonContainer: {
    width: '100%',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  navIconGradient: {
    width: 50,
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  navIcon: {
    fontSize: 26,
  },
  navLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  navArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.bgSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navArrowText: {
    fontSize: 16,
    color: COLORS.textMuted,
    fontWeight: '600',
  },

  // Quote Card
  quoteCard: {
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  quoteGradient: {
    padding: 20,
  },
  quoteContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quoteMascot: {
    width: 70,
    height: 70,
    marginRight: 16,
  },
  quoteTextContainer: {
    flex: 1,
  },
  quoteText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  quoteAuthor: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 8,
    fontWeight: '500',
  },

  bottomPadding: {
    height: 30,
  },
});
