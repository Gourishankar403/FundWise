import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { FONTS, GRADIENTS, RADIUS } from '../lib/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, SafeAreaView, StyleSheet , Image, Platform} from 'react-native';
import BottomNav from '../components/BottomNav';

import { useNavigation } from '@react-navigation/native';

export default function CalculatorScreen() {
 const navigation = useNavigation();
 const [investment] = useState(6000);
 const [returns] = useState(60);

 return (
  <SafeAreaView style={styles.container}>
   <StatusBar barStyle="light-content" />
            {/* Glowing Orbs */}
            <View style={{ position: 'absolute', top: -50, right: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.5, transform: [{ scaleX: 1.5 }] }} />
            <View style={{ position: 'absolute', top: '40%', left: -100, width: 250, height: 250, borderRadius: 125, backgroundColor: '#3B82F6', opacity: 0.4 }} />
    
   
   
            <View style={styles.headerWrapper}>
                <LinearGradient colors={GRADIENTS.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="chevron-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Calculators</Text>
                    <Image source={require('../../photos/mascott poses/finny image.png')} style={{ width: 45, height: 45, resizeMode: 'contain', marginLeft: -5 }} />
                </LinearGradient>
            </View>
        
   
   <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.inputsWrapper}>
    <View style={styles.disclaimer}>
     <Text style={styles.disclaimerText}>
      Disclaimer: Hypothetical Scenarios. This will interest calcula
     </Text>
    </View>
    
    <View style={styles.card}>
     <Text style={styles.cardTitle}>Global Financial Crisis</Text>
     <Text style={styles.cardSubtitle}>2008 Crash</Text>
     <View style={styles.chartBox}>
      <Text style={styles.chartIcon}><Ionicons name="trending-down" size={18} color="#FFF" /></Text>
     </View>
    </View>
    
    <View style={styles.card}>
     <Text style={styles.label}>Virtual Balance:</Text>
     <Text style={styles.balanceAmount}>₹{investment.toLocaleString()}</Text>
     <Text style={styles.balanceLabel}>Monthly Investment (new)</Text>
     
     <View style={styles.progressBar}>
      <View style={[styles.progressFill, { width: `${returns}%` }]} />
     </View>
     
     <View style={styles.statsRow}>
      <View>
       <Text style={styles.statLabel}>Invested Amount:</Text>
       <Text style={styles.statValue}>₹{investment.toLocaleString()}</Text>
      </View>
      <View style={styles.statRight}>
       <Text style={styles.statLabel}>Returns:</Text>
       <Text style={styles.statValue}>{returns}%</Text>
      </View>
     </View>
    </View>
    
    <View style={styles.card}>
     <Text style={styles.label}>Expected Returns (% pa) </Text>
     <Text style={styles.percentValue}>12%</Text>
     
     <Text style={styles.label}>Estimated Value:</Text>
     <Text style={styles.percentValue}>+ ₹11,000 (15%)</Text>
    </View>
    
</View>

    <View style={styles.mascotContainer}>
     <Text style={styles.mascotIcon}></Text>
    </View>
    
    <TouchableOpacity style={styles.warningButton}>
     <Text style={styles.warningButtonText}>For learning only</Text>
    </TouchableOpacity>
   </ScrollView>
   
   <BottomNav active="Calculator" />
  </SafeAreaView>
 );
}

const styles = StyleSheet.create({
    headerWrapper: { paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 10 : 40, paddingBottom: 20 },
    headerCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.2)' },
    backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center' },

 container: { flex: 1, backgroundColor: '#D6EFE0',
 },
 headerIcon: {
  fontSize: 30,
 },
 headerTitle: { 
  ...FONTS.bodyBold,
  color: '#FFF', ...FONTS.headingBold, fontSize: 20 },
 scrollView: {
  flex: 1,
 },
 disclaimer: {
  backgroundColor: 'rgba(255, 255, 255, 0.08)',
  margin: 20,
  padding: 16,
  borderRadius: 24,
 },
 disclaimerText: {
  fontSize: 12,
  color: '#FFF',
  textAlign: 'center',
 },
 inputsWrapper: { backgroundColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 24, padding: 16, marginBottom: 24, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.2)' },
  card: { backgroundColor: 'rgba(255, 255, 255, 0.15)', borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1.5, borderColor: 'rgba(255, 255, 255, 0.4)' },
 cardTitle: {
  fontSize: 16,
  ...FONTS.bodyMedium,
  color: '#FFF',
 },
 cardSubtitle: {
  fontSize: 12,
  color: '#FFF',
  marginBottom: 16,
 },
 chartBox: {
  height: 160,
  backgroundColor: 'rgba(255, 255, 255, 0.08)',
  borderRadius: 24,
  justifyContent: 'center',
  alignItems: 'center',
 },
 chartIcon: {
  fontSize: 72,
 },
 label: {
  fontSize: 14,
  color: '#FFF',
  marginBottom: 4,
 },
 balanceAmount: {
  fontSize: 30,
  ...FONTS.bodyBold,
  color: '#FFF',
  marginBottom: 4,
 },
 balanceLabel: {
  fontSize: 12,
  color: '#FFF',
  marginBottom: 16,
 },
 progressBar: {
  height: 8,
  backgroundColor: 'rgba(255, 255, 255, 0.08)',
  borderRadius: 4,
  overflow: 'hidden',
  marginBottom: 20,
 },
 progressFill: {
  height: '100%',
  backgroundColor: 'rgba(255, 255, 255, 0.08)',
 },
 statsRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
 },
 statLabel: {
  fontSize: 14,
  color: '#FFF',
  marginBottom: 4,
 },
 statValue: {
  fontSize: 16,
  ...FONTS.bodyMedium,
  color: '#FFF',
 },
 statRight: {
  alignItems: 'flex-end',
 },
 percentValue: {
  fontSize: 20,
  ...FONTS.bodyBold,
  color: '#FFF',
  marginBottom: 16,
 },
 mascotContainer: {
  alignItems: 'center',
  marginVertical: 20,
 },
 mascotIcon: {
  fontSize: 96,
 },
 warningButton: {
  backgroundColor: 'rgba(255, 255, 255, 0.08)',
  marginHorizontal: 20,
  marginBottom: 32,
  paddingVertical: 16,
  borderRadius: 24,
  alignItems: 'center',
 },
 warningButtonText: {
  fontSize: 16,
  color: '#FFF',
  ...FONTS.bodyBold,
 },
});




