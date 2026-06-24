import React from 'react';
import { View, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { Text } from 'react-native-paper';
import { haptics } from '../lib/haptics';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, FONTS, SHADOWS } from '../lib/theme';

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
    const color = isActive ? COLORS.white : '#546E7A';
    const size = 22;

    if (tab.iconLib === 'MaterialCommunityIcons') {
      return <MaterialCommunityIcons name={iconName as any} size={size} color={color} />;
    }
    return <Ionicons name={iconName as any} size={size} color={color} />;
  };

  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        {tabs.map((tab) => {
          const isActive = active === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tab}
              activeOpacity={0.7}
              onPress={() => {
                haptics.selection();
                navigation.navigate(tab.name as never);
              }}
            >
              <View style={styles.tabContent}>
                <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
                  {renderIcon(tab, isActive)}
                </View>
                <Text numberOfLines={1} style={[styles.label, isActive ? styles.labelActive : styles.labelInactive]}>
                  {tab.label}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    paddingHorizontal: 16,
    zIndex: 100,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    paddingVertical: 10,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 16,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  iconWrapActive: {
    backgroundColor: COLORS.primary,
  },
  label: {
    fontSize: 10,
    textAlign: 'center',
    ...FONTS.bodyMedium,
  },
  labelInactive: {
    color: '#546E7A',
    fontWeight: '600',
  },
  labelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
