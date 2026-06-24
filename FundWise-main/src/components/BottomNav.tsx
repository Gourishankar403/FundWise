import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { Text, TouchableRipple } from 'react-native-paper';
import { haptics } from '../lib/haptics';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../lib/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Tab {
  name: keyof RootStackParamList;
  iconName: string;
  iconLib: 'Ionicons' | 'MaterialCommunityIcons';
  iconNameActive: string;
  label: string;
}

interface BottomNavProps {
  active?: keyof RootStackParamList;
}

export default function BottomNav({ active = 'Home' }: BottomNavProps) {
  const navigation = useNavigation<NavigationProp>();
  const rippleColor = 'rgba(13, 155, 106, 0.12)';

  const tabs: Tab[] = [
    { name: 'Home', iconName: 'home-outline', iconNameActive: 'home', iconLib: 'Ionicons', label: 'Home' },
    { name: 'LearningMap', iconName: 'stats-chart-outline', iconNameActive: 'stats-chart', iconLib: 'Ionicons', label: 'Stats' },
    { name: 'CalculatorHub', iconName: 'calculator-outline', iconNameActive: 'calculator', iconLib: 'Ionicons', label: 'Calc' },
    { name: 'VirtualPortfolio', iconName: 'briefcase-outline', iconNameActive: 'briefcase', iconLib: 'MaterialCommunityIcons', label: 'Portfolio' },
    { name: 'NewsList', iconName: 'newspaper-outline', iconNameActive: 'newspaper', iconLib: 'Ionicons', label: 'News' },
    { name: 'Profile', iconName: 'person-outline', iconNameActive: 'person', iconLib: 'Ionicons', label: 'Profile' },
  ];

  const renderIcon = (tab: Tab, isActive: boolean) => {
    const iconName = isActive ? tab.iconNameActive : tab.iconName;
    const color = isActive ? COLORS.white : COLORS.textMuted;
    const size = 20;

    if (tab.iconLib === 'MaterialCommunityIcons') {
      return <MaterialCommunityIcons name={iconName as any} size={size} color={color} />;
    }
    return <Ionicons name={iconName as any} size={size} color={color} />;
  };

  const TabsContent = () => (
    <View style={styles.tabsRow}>
      {tabs.map((tab) => {
        const isActive = active === tab.name;
        return (
          <TouchableRipple
            key={tab.name}
            style={styles.tab}
            onPress={() => {
              haptics.selection();
              navigation.navigate(tab.name as never);
            }}
            borderless
            rippleColor={rippleColor}
          >
            <View style={styles.tabContent}>
              <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
                {renderIcon(tab, isActive)}
              </View>
              <Text numberOfLines={1} style={[styles.label, isActive && styles.labelActive]}>
                {tab.label}
              </Text>
            </View>
          </TouchableRipple>
        );
      })}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.glassOuter}>
        {/* BlurView for true glassmorphism on iOS, fallback on Android */}
        {Platform.OS === 'ios' ? (
          <BlurView intensity={80} tint="light" style={styles.blurView}>
            <View style={styles.glassOverlay}>
              <TabsContent />
            </View>
          </BlurView>
        ) : (
          <View style={styles.androidGlass}>
            <TabsContent />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    paddingBottom: 12,
    paddingHorizontal: 16,
  },
  glassOuter: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.glass,
  },
  // iOS: real blur
  blurView: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
  },
  glassOverlay: {
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  // Android: semi-transparent white fallback
  androidGlass: {
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 2,
    borderRadius: 20,
  },
  tabContent: {
    alignItems: 'center',
    minWidth: 0,
    gap: 3,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  iconWrapActive: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  label: {
    fontSize: 9,
    color: COLORS.textMuted,
    ...FONTS.bodyMedium,
    textAlign: 'center',
    width: '100%',
  },
  labelActive: {
    color: COLORS.primary,
    ...FONTS.bodyBold,
  },
});
