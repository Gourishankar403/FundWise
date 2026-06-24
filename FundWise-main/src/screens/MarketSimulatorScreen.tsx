import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import BottomNav from '../components/BottomNav';

export default function MarketSimulatorScreen() {
  const [answer, setAnswer] = useState<boolean | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Market Events Simulator</Text>
        <TouchableOpacity>
          <Text style={styles.menuButton}>⋮</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.quizCard}>
          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={[
                styles.answerButton,
                answer === true && styles.answerButtonSelected
              ]}
              onPress={() => setAnswer(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.answerButtonText}>True</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.answerButton,
                answer === false && styles.answerButtonSelected
              ]}
              onPress={() => setAnswer(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.answerButtonText}>False</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.mascotContainer}>
            <Text style={styles.mascotIcon}>🦊</Text>
          </View>
          
          <Text style={styles.quizText}>
            Fetal you finud retares are guarnted dint lie you will not guaranteed.
          </Text>
        </View>
        
        <View style={styles.simulatorCard}>
          <Text style={styles.simulatorTitle}>Market Simulator</Text>
          <Text style={styles.simulatorSubtitle}>Jinux 30097</Text>
          
          <View style={styles.chartBox}>
            <Text style={styles.chartIcon}>📈</Text>
          </View>
        </View>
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
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingTop: 64,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  menuButton: {
    fontSize: 24,
    color: '#1A1A1A',
  },
  scrollView: {
    flex: 1,
  },
  quizCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 24,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  answerButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: '#C8ECD0',
  },
  answerButtonSelected: {
    opacity: 0.7,
  },
  answerButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  mascotContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  mascotIcon: {
    fontSize: 96,
  },
  quizText: {
    fontSize: 16,
    color: '#7D7D7D',
    textAlign: 'center',
    lineHeight: 24,
  },
  simulatorCard: {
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
  simulatorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  simulatorSubtitle: {
    fontSize: 12,
    color: '#7D7D7D',
    marginBottom: 16,
  },
  chartBox: {
    height: 208,
    backgroundColor: '#E9F9EE',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartIcon: {
    fontSize: 96,
  },
});
