import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, SafeAreaView, Image, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { LineChart } from 'react-native-chart-kit';
import BottomNav from '../components/BottomNav';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'QuizMiniGame'>;

const screenWidth = Dimensions.get('window').width;

interface Question {
  id: string;
  type: 'risk' | 'allocation' | 'concept';
  question: string;
  options: string[];
}

export default function QuizMiniGameScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [currentSlide, setCurrentSlide] = useState(0);

  const quizzes = [
    {
      title: 'Risk Assessment',
      description: 'Choose your risk appetite',
      options: [
        { title: 'High Risk', icon: '🚀', description: 'Higher returns, higher volatility' },
        { title: 'Low Risk', icon: '🛡️', description: 'Stable returns, low volatility' },
      ],
    },
    {
      title: 'Investment Style',
      description: 'What describes you best?',
      options: [
        { title: 'FDS 20%', description: 'Fixed Deposits' },
        { title: 'Mutual Funds 80%', description: 'Equity Funds' },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quiz & Mini-Game</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Mascot Section */}
        <View style={styles.mascotSection}>
          <Image 
            source={require('../../photos/mascott poses/professor1.png')}
            style={styles.mascot}
            resizeMode="contain"
          />
          <View style={styles.speechBubble}>
            <Text style={styles.speechText}>
              Let's test your knowledge! 🎯
            </Text>
          </View>
        </View>

        {/* Risk Assessment Quiz */}
        <View style={styles.quizCard}>
          <Text style={styles.quizTitle}>Risk Assessment</Text>
          <Text style={styles.quizSubtitle}>Choose your risk appetite</Text>
          
          <View style={styles.optionsGrid}>
            <TouchableOpacity style={[styles.optionCard, styles.highRisk]} activeOpacity={0.8}>
              <View style={styles.optionIcon}>
                <Text style={styles.optionEmoji}>🚀</Text>
              </View>
              <Text style={styles.optionTitle}>High Risk</Text>
              <Text style={styles.optionDescription}>Higher returns, higher volatility</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.optionCard, styles.lowRisk]} activeOpacity={0.8}>
              <View style={styles.optionIcon}>
                <Text style={styles.optionEmoji}>🛡️</Text>
              </View>
              <Text style={styles.optionTitle}>Low Risk</Text>
              <Text style={styles.optionDescription}>Stable returns, low volatility</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Investment Distribution */}
        <View style={styles.quizCard}>
          <Text style={styles.quizTitle}>Investment Style</Text>
          <Text style={styles.quizSubtitle}>What describes you best?</Text>
          
          <View style={styles.distributionGrid}>
            <TouchableOpacity style={styles.distributionCard} activeOpacity={0.8}>
              <View style={styles.distributionHeader}>
                <Text style={styles.distributionIcon}>🏦</Text>
                <Text style={styles.distributionPercent}>20%</Text>
              </View>
              <Text style={styles.distributionTitle}>FDS</Text>
              <Text style={styles.distributionSubtitle}>Fixed Deposits</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.distributionCard} activeOpacity={0.8}>
              <View style={styles.distributionHeader}>
                <Text style={styles.distributionIcon}>📈</Text>
                <Text style={styles.distributionPercent}>80%</Text>
              </View>
              <Text style={styles.distributionTitle}>Mutual Funds</Text>
              <Text style={styles.distributionSubtitle}>Equity Funds</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Moral Allocation Chart */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Moral Allocation</Text>
            <Image 
              source={require('../../photos/mascott poses/cheerleader.png')}
              style={styles.chartMascot}
              resizeMode="contain"
            />
          </View>

          <LineChart
            data={{
              labels: ['2020', '2021', '2022', '2023'],
              datasets: [{
                data: [20, 35, 55, 75, 100],
              }],
            }}
            width={screenWidth - 80}
            height={200}
            chartConfig={{
              backgroundColor: '#FFFFFF',
              backgroundGradientFrom: '#F8F9FA',
              backgroundGradientTo: '#FFFFFF',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: '6',
                strokeWidth: '2',
                stroke: '#4CAF50'
              }
            }}
            bezier
            style={styles.chart}
          />

          <View style={styles.chartLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.legendText}>Portfolio Growth</Text>
            </View>
          </View>
        </View>

        {/* Quick Concepts Quiz */}
        <View style={styles.conceptsCard}>
          <Text style={styles.conceptsTitle}>Quick Concepts 🎓</Text>
          
          <TouchableOpacity style={styles.conceptButton} activeOpacity={0.8}>
            <View style={styles.conceptContent}>
              <Text style={styles.conceptEmoji}>📊</Text>
              <View style={styles.conceptTextContainer}>
                <Text style={styles.conceptQuestion}>What is NAV?</Text>
                <Text style={styles.conceptAnswer}>Net Asset Value per unit</Text>
              </View>
            </View>
            <Text style={styles.conceptArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.conceptButton} activeOpacity={0.8}>
            <View style={styles.conceptContent}>
              <Text style={styles.conceptEmoji}>💰</Text>
              <View style={styles.conceptTextContainer}>
                <Text style={styles.conceptQuestion}>What is SIP?</Text>
                <Text style={styles.conceptAnswer}>Systematic Investment Plan</Text>
              </View>
            </View>
            <Text style={styles.conceptArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.conceptButton} activeOpacity={0.8}>
            <View style={styles.conceptContent}>
              <Text style={styles.conceptEmoji}>📈</Text>
              <View style={styles.conceptTextContainer}>
                <Text style={styles.conceptQuestion}>What is Equity?</Text>
                <Text style={styles.conceptAnswer}>Ownership in companies</Text>
              </View>
            </View>
            <Text style={styles.conceptArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Slide Indicators */}
        <View style={styles.indicators}>
          {[0, 1, 2, 3].map((index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                currentSlide === index && styles.indicatorActive,
              ]}
            />
          ))}
        </View>

        {/* Action Button */}
        <TouchableOpacity style={styles.continueButton} activeOpacity={0.8}>
          <Text style={styles.continueButtonText}>Continue Learning</Text>
        </TouchableOpacity>

        <View style={styles.bottomPadding} />
      </ScrollView>
      
      <BottomNav active="LearningMap" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backIcon: {
    fontSize: 28,
    color: '#1A1A1A',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  placeholder: {
    width: 28,
  },
  scrollView: {
    flex: 1,
  },
  mascotSection: {
    flexDirection: 'row',
    backgroundColor: '#E9F9EE',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C8ECD0',
  },
  mascot: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  speechBubble: {
    flex: 1,
  },
  speechText: {
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  quizCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  quizTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  quizSubtitle: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 20,
  },
  optionsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  optionCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
  },
  highRisk: {
    backgroundColor: '#FFF5F5',
    borderColor: '#FF6B6B',
  },
  lowRisk: {
    backgroundColor: '#F0FFF4',
    borderColor: '#4CAF50',
  },
  optionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionEmoji: {
    fontSize: 32,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  optionDescription: {
    fontSize: 12,
    color: '#7D7D7D',
    textAlign: 'center',
  },
  distributionGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  distributionCard: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  distributionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  distributionIcon: {
    fontSize: 32,
  },
  distributionPercent: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  distributionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  distributionSubtitle: {
    fontSize: 12,
    color: '#7D7D7D',
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  chartMascot: {
    width: 50,
    height: 50,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  chartLegend: {
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: '#7D7D7D',
  },
  conceptsCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  conceptsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  conceptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  conceptContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  conceptEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  conceptTextContainer: {
    flex: 1,
  },
  conceptQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  conceptAnswer: {
    fontSize: 13,
    color: '#7D7D7D',
  },
  conceptArrow: {
    fontSize: 20,
    color: '#C8ECD0',
    fontWeight: 'bold',
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
  },
  indicatorActive: {
    backgroundColor: '#C8ECD0',
    width: 24,
  },
  continueButton: {
    backgroundColor: '#C8ECD0',
    marginHorizontal: 20,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#C8ECD0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  bottomPadding: {
    height: 40,
  },
});
