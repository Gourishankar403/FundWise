import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import BottomNav from '../components/BottomNav';
import { COLORS, GRADIENTS, FONTS, FONT_SIZES, RADIUS, SHADOWS } from '../lib/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CalculatorHub'>;

interface Calculator {
  id: string; title: string; description: string; iconName: string;
  iconLib: 'Ionicons' | 'MaterialCommunityIcons' | 'FontAwesome5';
  gradient: readonly [string, string]; bgSoft: string; route: keyof RootStackParamList;
}

export default function CalculatorHubScreen() {
  const navigation = useNavigation<NavigationProp>();

  const calculators: Calculator[] = [
    { id: '1', title: 'SIP Calculator', description: 'Calculate SIP returns', iconName: 'cash-outline', iconLib: 'Ionicons', gradient: GRADIENTS.mint, bgSoft: COLORS.primarySoft, route: 'SIPCalculator' },
    { id: '2', title: 'Lumpsum', description: 'One-time investment', iconName: 'wallet-outline', iconLib: 'Ionicons', gradient: GRADIENTS.ocean, bgSoft: COLORS.secondarySoft, route: 'LumpsumCalculator' },
    { id: '3', title: 'SWP Calculator', description: 'Withdrawal planning', iconName: 'bank-transfer-out', iconLib: 'MaterialCommunityIcons', gradient: GRADIENTS.coral, bgSoft: COLORS.coralSoft, route: 'SWPCalculator' },
    { id: '4', title: 'Goal Planner', description: 'Plan your goals', iconName: 'bullseye-arrow', iconLib: 'MaterialCommunityIcons', gradient: GRADIENTS.purple, bgSoft: COLORS.purpleSoft, route: 'GoalPlanner' },
    { id: '5', title: 'Retirement', description: 'Retirement corpus', iconName: 'umbrella-beach', iconLib: 'FontAwesome5', gradient: GRADIENTS.pink, bgSoft: COLORS.pinkSoft, route: 'RetirementCalculator' },
    { id: '6', title: 'Compounding', description: 'Power of compounding', iconName: 'trending-up', iconLib: 'Ionicons', gradient: GRADIENTS.teal, bgSoft: COLORS.tealSoft, route: 'CompoundingCalculator' },
    { id: '7', title: 'EMI Calculator', description: 'Loan EMI calculator', iconName: 'home-outline', iconLib: 'Ionicons', gradient: GRADIENTS.gold, bgSoft: COLORS.goldSoft, route: 'EMICalculator' },
    { id: '8', title: 'Tax Calculator', description: 'Calculate tax savings', iconName: 'receipt-outline', iconLib: 'Ionicons', gradient: ['#6366F1', '#8B5CF6'] as const, bgSoft: COLORS.purpleSoft, route: 'TaxCalculator' },
    { id: '9', title: 'Inflation', description: 'Impact of inflation', iconName: 'chart-line-variant', iconLib: 'MaterialCommunityIcons', gradient: GRADIENTS.sunrise, bgSoft: COLORS.accentSoft, route: 'InflationCalculator' },
    { id: '10', title: 'Step-Up SIP', description: 'Incremental growth', iconName: 'rocket-outline', iconLib: 'Ionicons', gradient: GRADIENTS.mint, bgSoft: COLORS.primarySoft, route: 'StepUpSIPCalculator' },
  ];

  const renderIcon = (calc: Calculator, size: number, color = '#FFF') => {
    if (calc.iconLib === 'MaterialCommunityIcons') return <MaterialCommunityIcons name={calc.iconName as any} size={size} color={color} />;
    if (calc.iconLib === 'FontAwesome5') return <FontAwesome5 name={calc.iconName as any} size={size} color={color} />;
    return <Ionicons name={calc.iconName as any} size={size} color={color} />;
  };

  return (
    <SafeAreaView style={st.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.header}>
        <View style={[st.headerOrb, { width: 160, height: 160, top: -40, left: -40, backgroundColor: '#FFF', opacity: 0.08 }]} />
        <View style={[st.headerOrb, { width: 120, height: 120, bottom: -30, right: -20, backgroundColor: COLORS.secondary, opacity: 0.12 }]} />
        <View style={st.headerContent}>
          <View>
            <Text style={st.title}>Calculators</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
              <Ionicons name="bar-chart-outline" size={14} color={COLORS.goldLight} />
              <Text style={st.subtitle}> Plan your financial future</Text>
            </View>
          </View>
          <Image source={require('../../photos/mascott poses/thinker.png')} style={st.headerMascot} resizeMode="contain" />
        </View>
      </LinearGradient>

      <ScrollView style={st.scrollView} showsVerticalScrollIndicator={false}>
        {/* Featured */}
        <View style={st.section}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
            <View style={[st.flameBadge, { backgroundColor: COLORS.accentSoft }]}><Ionicons name="flame" size={16} color={COLORS.accent} /></View>
            <Text style={st.sectionTitle}> Most Popular</Text>
          </View>
          <View style={st.featuredGrid}>
            {calculators.slice(0, 2).map(calc => (
              <TouchableOpacity key={calc.id} style={st.featuredCard} onPress={() => navigation.navigate(calc.route as any)} activeOpacity={0.8}>
                <LinearGradient colors={calc.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.featuredGradient}>
                  <View style={[st.featuredOrb, { backgroundColor: 'rgba(255,255,255,0.1)' }]} />
                  <View style={st.featuredIconWrap}>{renderIcon(calc, 32)}</View>
                  <Text style={st.featuredTitle}>{calc.title}</Text>
                  <Text style={st.featuredDesc}>{calc.description}</Text>
                  <View style={st.featuredArrow}><Ionicons name="arrow-forward" size={14} color="#FFF" /></View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Grid */}
        <View style={st.section}>
          <Text style={st.sectionTitle}>All Calculators</Text>
          <View style={st.grid}>
            {calculators.map(calc => (
              <TouchableOpacity key={calc.id} style={st.calcCard} onPress={() => navigation.navigate(calc.route as any)} activeOpacity={0.7}>
                <LinearGradient colors={calc.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.iconC}>{renderIcon(calc, 24)}</LinearGradient>
                <Text style={st.calcTitle}>{calc.title}</Text>
                <Text style={st.calcDesc}>{calc.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tip */}
        <View style={st.tipCard}>
          <Image source={require('../../photos/mascott poses/professor1.png')} style={st.tipMascot} resizeMode="contain" />
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="bulb" size={16} color={COLORS.gold} /><Text style={st.tipTitle}> Pro Tip</Text>
            </View>
            <Text style={st.tipText}>Use multiple calculators together to create a comprehensive financial plan!</Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
      <BottomNav active="Calculator" />
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgScreen },
  header: { paddingTop: 60, paddingBottom: 20, paddingHorizontal: 20, borderBottomLeftRadius: RADIUS.xxl, borderBottomRightRadius: RADIUS.xxl, overflow: 'hidden' },
  headerOrb: { position: 'absolute', borderRadius: 999 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flex: 1 },
  title: { fontSize: FONT_SIZES.h2, ...FONTS.displayBold, color: '#FFF' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.75)' },
  headerMascot: { width: 60, height: 60 },
  scrollView: { flex: 1 },
  section: { padding: 20 },
  flameBadge: { width: 28, height: 28, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  sectionTitle: { fontSize: FONT_SIZES.h3, ...FONTS.headingBold, color: COLORS.textPrimary, marginBottom: 16 },
  featuredGrid: { flexDirection: 'row', gap: 12 },
  featuredCard: { flex: 1, borderRadius: RADIUS.xl, overflow: 'hidden', ...SHADOWS.md },
  featuredGradient: { padding: 20, minHeight: 170, justifyContent: 'space-between', overflow: 'hidden' },
  featuredOrb: { position: 'absolute', width: 120, height: 120, borderRadius: 60, top: -40, right: -30 },
  featuredIconWrap: { width: 52, height: 52, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.22)', justifyContent: 'center', alignItems: 'center' },
  featuredTitle: { fontSize: FONT_SIZES.h4, ...FONTS.headingBold, color: '#FFF', marginTop: 12 },
  featuredDesc: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  featuredArrow: { width: 30, height: 30, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.18)', justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-end', marginTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  calcCard: { width: '48%' as any, backgroundColor: '#FFF', padding: 18, borderRadius: RADIUS.xl, ...SHADOWS.card },
  iconC: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  calcTitle: { fontSize: 15, ...FONTS.bodyBold, color: COLORS.textPrimary, marginBottom: 4 },
  calcDesc: { fontSize: 12, color: COLORS.textSecondary },
  tipCard: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 20, padding: 16, borderRadius: RADIUS.xl, alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1.5, borderColor: COLORS.goldLight, ...SHADOWS.card },
  tipMascot: { width: 60, height: 60, marginRight: 12 },
  tipTitle: { fontSize: 15, ...FONTS.headingBold, color: COLORS.textPrimary },
  tipText: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18 },
});
