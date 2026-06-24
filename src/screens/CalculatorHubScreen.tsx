import React from 'react';
import { Platform, View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, Dimensions } from 'react-native';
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
 route: keyof RootStackParamList;
}

export default function CalculatorHubScreen() {
 const navigation = useNavigation<NavigationProp>();

 const calculators: Calculator[] = [
  { id: '1', title: 'SIP Calculator', description: 'Calculate SIP returns', iconName: 'cash-outline', iconLib: 'Ionicons', route: 'SIPCalculator' },
  { id: '2', title: 'Lumpsum', description: 'One-time investment', iconName: 'wallet-outline', iconLib: 'Ionicons', route: 'LumpsumCalculator' },
  { id: '3', title: 'SWP Calculator', description: 'Withdrawal planning', iconName: 'bank-transfer-out', iconLib: 'MaterialCommunityIcons', route: 'SWPCalculator' },
  { id: '4', title: 'Goal Planner', description: 'Plan your goals', iconName: 'bullseye-arrow', iconLib: 'MaterialCommunityIcons', route: 'GoalPlanner' },
  { id: '5', title: 'Retirement', description: 'Retirement corpus', iconName: 'umbrella-beach', iconLib: 'FontAwesome5', route: 'RetirementCalculator' },
  { id: '6', title: 'Compounding', description: 'Power of compounding', iconName: 'trending-up', iconLib: 'Ionicons', route: 'CompoundingCalculator' },
  { id: '7', title: 'EMI Calculator', description: 'Loan EMI calculator', iconName: 'home-outline', iconLib: 'Ionicons', route: 'EMICalculator' },
  { id: '8', title: 'Tax Calculator', description: 'Calculate tax savings', iconName: 'receipt-outline', iconLib: 'Ionicons', route: 'TaxCalculator' },
  { id: '9', title: 'Inflation', description: 'Impact of inflation', iconName: 'chart-line-variant', iconLib: 'MaterialCommunityIcons', route: 'InflationCalculator' },
  { id: '10', title: 'Step-Up SIP', description: 'Incremental growth', iconName: 'rocket-outline', iconLib: 'Ionicons', route: 'StepUpSIPCalculator' },
 ];

 const renderIcon = (calc: Calculator, size: number, color = '#FFF') =>{
  if (calc.iconLib === 'MaterialCommunityIcons') return <MaterialCommunityIcons name={calc.iconName as any} size={size} color={color} />;
  if (calc.iconLib === 'FontAwesome5') return <FontAwesome5 name={calc.iconName as any} size={size} color={color} />;
  return <Ionicons name={calc.iconName as any} size={size} color={color} />;
 };

 // The teal gradient used for all cards to make them look like the original background
 const tealGradient = ['#0D9B6A', '#08756D'] as const;

 return (
  <SafeAreaView style={st.container}>
   <StatusBar barStyle="dark-content" backgroundColor={COLORS.bgScreen} />
   
   <ScrollView style={st.scrollView} showsVerticalScrollIndicator={false}>
    <View style={st.headerWrapper}>
     <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.headerCard}>
      <View style={[st.headerOrb, { width: 200, height: 200, top: -80, right: -50, backgroundColor: '#FFF', opacity: 0.1 }]} />
      <View style={st.headerContent}>
       <View style={{ flex: 1 }}>
        <Text style={st.title}>Calculators</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                  <Text style={st.subtitle}>Plan your financial future</Text>
        </View>
       </View>
       <Image source={require('../../photos/mascott poses/banker.png')} style={st.headerMascot} resizeMode="contain" />
      </View>
     </LinearGradient>
    </View>

    {/* Featured */}
    <View style={st.section}>
     <View style={{ width: '100%', marginBottom: 16 }}>
      <View style={{ width: '100%', marginBottom: 16 }}>
      <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.headingTab}>
       <Text style={st.headingTabText}>Most Popular</Text>
      </LinearGradient>
     </View>
     </View>
     <View style={st.featuredGrid}>
       {calculators.slice(0, 2).map(calc =>(
        <TouchableOpacity key={calc.id} style={st.featuredCard} onPress={() =>navigation.navigate(calc.route as any)} activeOpacity={0.8}>
         <View style={st.featuredCardInner}>
          <View style={[st.featuredOrb, { backgroundColor: 'rgba(13, 155, 106, 0.75)' }]} />
          <View style={st.featuredIconWrap}>{renderIcon(calc, 32, '#FFF')}</View>
          <Text style={st.featuredTitle}>{calc.title}</Text>
          <Text style={st.featuredDesc}>{calc.description}</Text>
          <View style={st.featuredArrow}><Ionicons name="arrow-forward" size={14} color="#08756D" /></View>
         </View>
        </TouchableOpacity>
       ))}
      </View>
    </View>

    {/* Grid */}
    <View style={st.allCalcWrapper}>
     <View style={{ width: '100%', marginBottom: 16 }}>
      <View style={{ width: '100%', marginBottom: 16 }}>
      <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.headingTab}>
       <Text style={st.headingTabText}>All Calculators</Text>
      </LinearGradient>
     </View>
     </View>
     
     {/* Wrap all small calculators in a single teal box like the original screenshot */}
     <View style={st.grid}>
          {calculators.slice(2).map(calc =>(
           <TouchableOpacity key={calc.id} style={st.calcCard} onPress={() =>navigation.navigate(calc.route as any)} activeOpacity={0.8}>
             <View style={st.calcCardContent}>
              <View style={st.calcIconWrap}>{renderIcon(calc, 26, '#FFF')}</View>
              <Text style={st.calcTitle}>{calc.title}</Text>
              <Text style={st.calcDesc}>{calc.description}</Text>
             </View>
           </TouchableOpacity>
          ))}
         </View>
    </View>

    {/* Tip */}
    <LinearGradient colors={tealGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.tipCard}>
     <Image source={require('../../photos/mascott poses/professor1.png')} style={st.tipMascot} resizeMode="contain" />
     <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
       <Ionicons name="bulb" size={16} color={COLORS.gold} /><Text style={st.tipTitle}>Pro Tip</Text>
      </View>
      <Text style={st.tipText}>Use multiple calculators together to create a comprehensive financial plan!</Text>
     </View>
    </LinearGradient>

    <View style={{ height: 40 }} />
   </ScrollView>
   <BottomNav active="Calculator" />
  </SafeAreaView>
 );
}

const st = StyleSheet.create({
 container: { flex: 1, backgroundColor: '#D6EFE0' }, // White/Mint background
 headerWrapper: { paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 10 : 20, paddingBottom: 10 },
 headerCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 24, ...SHADOWS.md, overflow: 'hidden' },
 headerOrb: { position: 'absolute', borderRadius: 999 },
 headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 110, width: '100%', paddingRight: 90 },
 title: { fontSize: 26, ...FONTS.displayBold, color: '#FFF' },
 subtitle: { fontSize: 13, color: '#FFF', fontWeight: '500' },
 headerMascot: { width: 110, height: 110, position: 'absolute', right: -20, bottom: -10 },
 scrollView: { flex: 1 },
 section: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 8 },
 headingTab: { width: '100%', paddingVertical: 18, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
 headingTabText: { fontSize: 18, fontFamily: 'Inter-Bold', fontWeight: 'bold', color: '#FFF', textTransform: 'uppercase', letterSpacing: 0.5 },
 sectionTitle: { fontSize: FONT_SIZES.h3, ...FONTS.headingBold, color: '#0D9B6A', marginBottom: 12 },
 allCalcWrapper: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 30, marginBottom: 10 },
 allCalcTitle: { fontSize: FONT_SIZES.h3, ...FONTS.headingBold, color: '#0D9B6A', textAlign: 'center', marginBottom: 20 },
 allCalcGradientBox: { padding: 16, borderRadius: RADIUS.xl, ...SHADOWS.md, borderWidth: 0 },
 featuredGrid: { flexDirection: 'row', gap: 12 },
 featuredCard: { flex: 1, borderRadius: RADIUS.xl, ...SHADOWS.md, overflow: 'hidden', backgroundColor: 'rgba(13, 155, 106, 0.75)', borderWidth: 0 },
 featuredCardInner: { flex: 1, padding: 16, justifyContent: 'flex-start', overflow: 'hidden' },
 featuredOrb: { position: 'absolute', width: 120, height: 120, borderRadius: 60, top: -40, right: -30, opacity: 0 },
 featuredIconWrap: { width: 46, height: 46, borderRadius: 14, backgroundColor: 'rgba(13, 155, 106, 0.75)', justifyContent: 'center', alignItems: 'center' },
 featuredTitle: { fontSize: FONT_SIZES.h4, ...FONTS.headingBold, color: '#FFF', marginTop: 12 },
 featuredDesc: { fontSize: 13, color: '#FFF', marginTop: 4, fontWeight: '500' },
 featuredArrow: { width: 30, height: 30, borderRadius: 10, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-end', marginTop: 8 },
 grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
 calcCard: { width: '48%' as any, borderRadius: RADIUS.lg, backgroundColor: 'rgba(13, 155, 106, 0.75)', overflow: 'hidden', borderWidth: 0 },
 calcCardContent: { flex: 1, padding: 16, justifyContent: 'flex-start' },
 calcIconWrap: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 12, backgroundColor: 'rgba(13, 155, 106, 0.75)' },
 calcTitle: { fontSize: 15, ...FONTS.bodyBold, color: '#FFF', marginBottom: 4 },
 calcDesc: { fontSize: 13, color: '#FFF', fontWeight: '500' },
 tipCard: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 20, padding: 20, borderRadius: RADIUS.xl, alignItems: 'center', ...SHADOWS.md, borderWidth: 0 },
 tipMascot: { width: 80, height: 80, marginRight: 16 },
 tipTitle: { fontSize: 16, ...FONTS.headingBold, color: '#FFF' },
 tipText: { fontSize: 13, color: '#FFF', lineHeight: 18, fontWeight: '500' },
});
