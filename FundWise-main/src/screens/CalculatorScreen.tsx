import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import BottomNav from '../components/BottomNav';

export default function CalculatorScreen() {
  const [investment] = useState(6000);
  const [returns] = useState(60);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🧮</Text>
        <Text style={styles.headerTitle}>Calculators</Text>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            Disclaimer: Hypothetical Scenarios. This will interest calcula
          </Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Global Financial Crisis</Text>
          <Text style={styles.cardSubtitle}>2008 Crash</Text>
          <View style={styles.chartBox}>
            <Text style={styles.chartIcon}>📉</Text>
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
          <Text style={styles.label}>Expected Returns (% pa) ↑</Text>
          <Text style={styles.percentValue}>12%</Text>
          
          <Text style={styles.label}>Estimated Value:</Text>
          <Text style={styles.percentValue}>+ ₹11,000 (15%)</Text>
        </View>
        
        <View style={styles.mascotContainer}>
          <Text style={styles.mascotIcon}>🦊</Text>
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
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop: 64,
    paddingBottom: 20,
    paddingHorizontal: 20,
    gap: 12,
  },
  headerIcon: {
    fontSize: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  scrollView: {
    flex: 1,
  },
  disclaimer: {
    backgroundColor: '#FEF2F2',
    margin: 20,
    padding: 16,
    borderRadius: 16,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#DC2626',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#7D7D7D',
    marginBottom: 16,
  },
  chartBox: {
    height: 160,
    backgroundColor: '#E9F9EE',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartIcon: {
    fontSize: 72,
  },
  label: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  balanceLabel: {
    fontSize: 12,
    color: '#7D7D7D',
    marginBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#C8ECD0',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statLabel: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  statRight: {
    alignItems: 'flex-end',
  },
  percentValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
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
    backgroundColor: '#FBBF24',
    marginHorizontal: 20,
    marginBottom: 32,
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
  },
  warningButtonText: {
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: 'bold',
  },
});
