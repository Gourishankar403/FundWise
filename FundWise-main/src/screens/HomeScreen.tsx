import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import BottomNav from '../components/BottomNav';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>FundLingo</Text>
          <Text style={styles.subtitle}>Learn before you invest.</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Learning Journey Begins!</Text>
          <Text style={styles.progressLabel}>1/5 questions</Text>
          
          <View style={styles.progressSection}>
            <View style={styles.circularProgress}>
              <Text style={styles.progressPercent}>75%</Text>
              <Text style={styles.progressText}>Complete</Text>
            </View>
            
            <View style={styles.lessonInfo}>
              <Text style={styles.lessonTitle}>What is Mutual Fund?</Text>
              <View style={styles.progressDots}>
                {[1, 2, 3, 4].map((dot, i) => (
                  <View 
                    key={i}
                    style={[styles.dot, i < 3 && styles.dotActive]}
                  />
                ))}
              </View>
            </View>
          </View>
          
          <View style={styles.xpContainer}>
            <View style={styles.xpBadge}>
              <Text style={styles.xpIcon}>🪙</Text>
              <Text style={styles.xpText}>2500 XP</Text>
            </View>
            <View style={styles.xpBadge}>
              <Text style={styles.xpIcon}>🪙</Text>
              <Text style={styles.xpTextGreen}>280 XP</Text>
            </View>
            <View style={styles.xpBadge}>
              <Text style={styles.xpIcon}>🪙</Text>
            </View>
          </View>
          
          <View style={styles.mascotSection}>
            <Image 
              source={require('../../photos/mascott poses/guide.png')}
              style={styles.mascotImage}
              resizeMode="contain"
            />
            <View style={styles.speechBubble}>
              <Text style={styles.speechText}>💬</Text>
            </View>
          </View>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonIcon}>📚</Text>
              <Text style={styles.secondaryButtonText}>Revise</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonIcon}>📊</Text>
              <Text style={styles.secondaryButtonText}>Lessons</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => navigation.navigate('LearningMap')}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Start Learning</Text>
          </TouchableOpacity>
          
          <Text style={styles.disclaimer}>For learning only</Text>
        </View>
        
        <View style={styles.streakCard}>
          <Text style={styles.streakIcon}>🔥</Text>
          <Text style={styles.streakText}>Daily Streak: 5 Days</Text>
        </View>
      </ScrollView>
      
      <BottomNav active="Home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 20,
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  circularProgress: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: '#C8ECD0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  progressPercent: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#C8ECD0',
  },
  progressText: {
    fontSize: 11,
    color: '#999',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  progressDots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
  },
  dotActive: {
    backgroundColor: '#C8ECD0',
  },
  xpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  xpIcon: {
    fontSize: 20,
    marginRight: 6,
  },
  xpText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  xpTextGreen: {
    fontSize: 14,
    fontWeight: '600',
    color: '#C8ECD0',
  },
  mascotSection: {
    alignItems: 'center',
    marginVertical: 20,
    position: 'relative',
  },
  mascotImage: {
    width: 100,
    height: 100,
  },
  speechBubble: {
    position: 'absolute',
    right: 60,
    top: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  speechText: {
    fontSize: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    paddingVertical: 12,
    borderRadius: 20,
    gap: 8,
  },
  secondaryButtonIcon: {
    fontSize: 18,
  },
  secondaryButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: '#C8ECD0',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  disclaimer: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    margin: 20,
    marginTop: 0,
    padding: 16,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  streakIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  streakText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
});
