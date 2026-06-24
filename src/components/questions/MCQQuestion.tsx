import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Animated,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion, MCQOption } from '../../types';

interface MCQQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
}

// Shuffle function
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function MCQQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: MCQQuestionProps) {
  // Shuffle options once per question (useMemo ensures it only shuffles when question.id changes)
  // Keep the same shuffled order throughout the question lifecycle for consistency
  const shuffledOptions = useMemo(() => {
    const opts = question.options || [];
    return shuffleArray(opts);
  }, [question.id]);

  const options = shuffledOptions;
  // Quick, subtle fade-in only — no heavy slide animation that causes "snap" feeling
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    fadeAnim.setValue(0.4);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [question.id]);

  const getOptionStyle = (option: MCQOption) => {
    const isSelected = selectedAnswer === option.id;
    const isCorrectOption = option.id === question.correct_answer;

    if (!showFeedback) {
      return isSelected 
        ? [styles.option, styles.optionSelected, { borderColor: themeColor, backgroundColor: themeColor + '12' }] 
        : styles.option;
    }

    if (isCorrectOption) {
      return [styles.option, styles.optionCorrect];
    }
    if (isSelected && !isCorrectOption) {
      return [styles.option, styles.optionWrong];
    }
    return [styles.option, styles.optionFaded];
  };

  const getCheckmark = (option: MCQOption) => {
    const isSelected = selectedAnswer === option.id;
    const isCorrectOption = option.id === question.correct_answer;

    if (!isSelected && !showFeedback) return null;
    
    if (showFeedback && isCorrectOption) {
      return (
        <View style={[styles.checkmark, styles.checkmarkCorrect]}>
          <Text style={styles.checkmarkIcon}>✓</Text>
        </View>
      );
    }
    if (showFeedback && isSelected && !isCorrectOption) {
      return (
        <View style={[styles.checkmark, styles.checkmarkWrong]}>
          <Text style={styles.checkmarkIcon}>✗</Text>
        </View>
      );
    }
    if (isSelected && !showFeedback) {
      return (
        <View style={[styles.checkmark, { backgroundColor: themeColor }]}>
          <Text style={styles.checkmarkIcon}>✓</Text>
        </View>
      );
    }
    return null;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <Animated.View style={{ opacity: fadeAnim }}>
        {/* Question Image */}
        {question.question_image_url && (
          <View style={styles.imageContainer}>
            <Image 
              source={{ uri: question.question_image_url }}
              style={styles.questionImage}
              resizeMode="cover"
            />
          </View>
        )}
        
        {/* Question Card */}
        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{question.question_text}</Text>
          {question.question_subtext && (
            <Text style={styles.questionSubtext}>{question.question_subtext}</Text>
          )}
        </View>
        
        {/* Options */}
        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={getOptionStyle(option)}
            onPress={() => {
              if (showFeedback) return;
              haptics.selection();
              onAnswer(option.id);
            }}
            disabled={showFeedback}
            activeOpacity={0.7}
          >
            {/* Option letter badge */}
            <View style={[styles.optionBadge, { backgroundColor: themeColor + '18' }]}>
              <Text style={[styles.optionBadgeText, { color: themeColor }]}>
                {String.fromCharCode(65 + index)}
              </Text>
            </View>
            
            {/* Option content */}
            <View style={styles.optionContent}>
              {option.image_url && (
                <Image 
                  source={{ uri: option.image_url }}
                  style={styles.optionImage}
                  resizeMode="cover"
                />
              )}
              <Text style={styles.optionText}>{option.text}</Text>
            </View>
            
            {/* Checkmark indicator */}
            {getCheckmark(option)}
          </TouchableOpacity>
        ))}
      </View>
      
        {/* Hint section */}
        {question.hint && !showFeedback && (
          <View style={[styles.hintCard, { borderColor: themeColor + '40' }]}>
            <View style={[styles.hintBadge, { backgroundColor: themeColor }]}>
              <Text style={styles.hintBadgeText}>Hint</Text>
            </View>
            <Text style={styles.hintText}>{question.hint}</Text>
          </View>
        )}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30, // Extra bottom padding for better spacing
  },
  imageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20, // Increased spacing
    backgroundColor: '#F0F0F0',
  },
  questionImage: {
    width: '100%',
    height: 160,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24, // More padding
    marginBottom: 24, // More spacing
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  questionText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 28,
  },
  questionSubtext: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 10,
    lineHeight: 20,
  },
  optionsContainer: {
    gap: 14, // More gap between options
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18, // More padding
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
    minHeight: 70, // Ensure consistent height
  },
  optionSelected: {
    borderWidth: 2,
    shadowOpacity: 0.08,
    elevation: 3,
  },
  optionCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: '#22C55E',
  },
  optionWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
  },
  optionFaded: {
    opacity: 0.5,
  },
  optionBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionBadgeText: {
    fontSize: 16,
    fontWeight: '700',
  },
  optionContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionImage: {
    width: 48,
    height: 48,
    borderRadius: 10,
    marginRight: 12,
  },
  optionText: {
    fontSize: 15,
    color: '#1A1A2E',
    flex: 1,
    lineHeight: 22,
    fontWeight: '500',
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  checkmarkCorrect: {
    backgroundColor: '#22C55E',
  },
  checkmarkWrong: {
    backgroundColor: '#EF4444',
  },
  checkmarkIcon: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hintCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FAFAFA',
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
    borderWidth: 1,
  },
  hintBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 12,
  },
  hintBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  hintText: {
    fontSize: 14,
    color: '#64748B',
    flex: 1,
    lineHeight: 20,
  },
});
