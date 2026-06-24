import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar, SafeAreaView, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { haptics } from '../lib/haptics';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Quiz'>;

interface Question {
  question: string;
  options: string[];
  correct: number;
}

export default function QuizScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [selectedAnswer, setSelectedAnswer] = useState<number>(-1);
  const [currentQuestion, setCurrentQuestion] = useState(1);

  const questions: Question[] = [
    {
      question: 'What is a Mutual Fund?',
      options: [
        'A type of bank account',
        'A basket of stocks/bonds',
        'A government bond',
      ],
      correct: 1,
    },
  ];

  const handleNext = () => {
    haptics.light();
    if (currentQuestion < 3) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(-1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Quick Check!</Text>
          
          <View style={styles.mascotContainer}>
            <Image 
              source={require('../../photos/mascott poses/thinker.png')}
              style={styles.mascotImage}
              resizeMode="contain"
            />
            <View style={styles.bubble}>
              <Text style={styles.bubbleText}>💡</Text>
            </View>
          </View>
          
          <Text style={styles.question}>{questions[0].question}</Text>
          
          <View style={styles.optionsContainer}>
            {questions[0].options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  selectedAnswer === index && styles.selectedOption,
                ]}
                onPress={() => {
                haptics.selection();
                setSelectedAnswer(index);
              }}
                activeOpacity={0.7}
              >
                {selectedAnswer === index && (
                  <View style={styles.checkmark}>
                    <Text style={styles.checkmarkText}>✓</Text>
                  </View>
                )}
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>{currentQuestion}/3 Questions</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(currentQuestion / 3) * 100}%` }]} />
            </View>
            <Text style={styles.progressPercent}>{Math.round((currentQuestion / 3) * 100)}%</Text>
          </View>
          
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Your Recommended Level: Beginner</Text>
            <Text style={styles.resultSubtitle}>
              Based on answers, we suggest starting with the basics!
            </Text>
            
            <TouchableOpacity 
              style={styles.button}
              onPress={handleNext}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Start Learning!</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.disclaimer}>
            For educational purposes only. Not financial advice
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F4F8',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 20,
  },
  mascotContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  mascotImage: {
    width: 120,
    height: 120,
  },
  bubble: {
    position: 'absolute',
    right: -10,
    top: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bubbleText: {
    fontSize: 24,
  },
  question: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 20,
    textAlign: 'center',
  },
  optionsContainer: {
    width: '100%',
    gap: 12,
    marginBottom: 30,
  },
  option: {
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: '#E8F5E9',
    borderWidth: 2,
    borderColor: '#C8ECD0',
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#C8ECD0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkmarkText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionText: {
    fontSize: 16,
    color: '#2C3E50',
    flex: 1,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#C8ECD0',
  },
  progressPercent: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  resultContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  resultSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#C8ECD0',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#C8ECD0',
    fontWeight: 'bold',
  },
  disclaimer: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
