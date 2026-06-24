import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import BottomNav from '../components/BottomNav';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'LearningMap'>;

interface World {
  id: number;
  title: string;
  level?: string;
  unlocked: boolean;
  position: { top: number; left?: number; right?: number };
}

export default function LearningMapScreen() {
  const navigation = useNavigation<NavigationProp>();

  const worlds: World[] = [
    { id: 1, title: 'What is Mutual Fund?', level: 'Level 1', unlocked: true, position: { top: 100, left: 50 } },
    { id: 2, title: 'Beginner', unlocked: true, position: { top: 200, right: 50 } },
    { id: 3, title: 'Unit-ed 1', unlocked: true, position: { top: 300, left: 70 } },
    { id: 4, title: 'Hepinvest', unlocked: false, position: { top: 400, right: 60 } },
    { id: 5, title: 'Debt fund', unlocked: false, position: { top: 500, left: 50 } },
    { id: 6, title: 'Negative beta', unlocked: false, position: { top: 600, right: 70 } },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.title}>What is Mutual Fund?</Text>
        <Text style={styles.subtitle}>🎯 Beginner</Text>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.mapContainer}>
          <View style={styles.pathLine} />
          
          {worlds.map((world, index) => (
            <TouchableOpacity
              key={world.id}
              style={[styles.worldNode, world.position]}
              onPress={() => world.unlocked && navigation.navigate('Lesson' as any)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.nodeCircle,
                !world.unlocked && styles.nodeCircleLocked
              ]}>
                <Text style={styles.nodeIcon}>
                  {world.unlocked ? (index === 0 ? '📚' : '🏠') : '🔒'}
                </Text>
              </View>
              <Text style={styles.nodeLabel}>{world.title}</Text>
              {world.level && <Text style={styles.nodeSubLabel}>{world.level}</Text>}
            </TouchableOpacity>
          ))}
          
          <View style={styles.mascotContainer}>
            <Text style={styles.mascotEmoji}>🦊</Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.floatingButton}>
          <Text style={styles.floatingButtonIcon}>⬆️</Text>
        </TouchableOpacity>
      </ScrollView>
      
      <BottomNav active="LearningMap" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C8ECD0',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  mapContainer: {
    minHeight: 800,
    padding: 20,
    position: 'relative',
  },
  pathLine: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#E9F9EE',
  },
  worldNode: {
    position: 'absolute',
    alignItems: 'center',
    width: 100,
  },
  nodeCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#C8ECD0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  nodeCircleLocked: {
    backgroundColor: '#CCC',
  },
  nodeIcon: {
    fontSize: 32,
  },
  nodeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C3E50',
    marginTop: 8,
    textAlign: 'center',
  },
  nodeSubLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  mascotContainer: {
    position: 'absolute',
    bottom: 50,
    right: 30,
  },
  mascotEmoji: {
    fontSize: 60,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    left: '50%',
    marginLeft: -30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#C8ECD0',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  floatingButtonIcon: {
    fontSize: 24,
  },
});
