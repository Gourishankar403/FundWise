import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion, MCQOption } from '../../types';

const { width } = Dimensions.get('window');

interface TimeAttackQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
  timeLimit?: number; // Time limit in seconds per question
  onTimeUp?: () => void;
}

export default function TimeAttackQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
  timeLimit = 5,
  onTimeUp,
}: TimeAttackQuestionProps) {
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const progressAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const options = question.options || [];

  useEffect(() => {
    // Reset timer when question changes
    setTimeLeft(timeLimit);
    progressAnim.setValue(1);
    
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: timeLimit * 1000,
      useNativeDriver: false,
    }).start();
  }, [question.id, timeLimit]);

  useEffect(() => {
    if (showFeedback) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onTimeUp && !selectedAnswer) {
            onTimeUp();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [question.id, showFeedback, selectedAnswer, onTimeUp]);

  // Pulse animation when time is low
  useEffect(() => {
    if (timeLeft <= 3 && timeLeft > 0 && !showFeedback) {
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.1, duration: 150, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
      ]).start();
    }
  }, [timeLeft, showFeedback]);

  const getTimerColor = () => {
    if (timeLeft <= 2) return '#EF4444';
    if (timeLeft <= 4) return '#F59E0B';
    return themeColor;
  };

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

  return (
    <View style={styles.container}>
      {/* Timer Header */}
      <View style={styles.timerHeader}>
        <View style={[styles.timerBadge, { backgroundColor: getTimerColor() + '18' }]}>
          <View style={[styles.timerIcon, { backgroundColor: getTimerColor() }]}>
            <Text style={styles.timerIconText}>!</Text>
          </View>
          <Text style={[styles.timerBadgeText, { color: getTimerColor() }]}>TIME ATTACK</Text>
        </View>
        
        <Animated.View style={[styles.timerCircle, { transform: [{ scale: pulseAnim }], borderColor: getTimerColor() }]}>
          <Text style={[styles.timerText, { color: getTimerColor() }]}>{timeLeft}</Text>
        </Animated.View>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <Animated.View 
          style={[
            styles.progressBar,
            { 
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
              backgroundColor: getTimerColor(),
            }
          ]} 
        />
      </View>

      {/* Question */}
      <View style={styles.questionCard}>
        <Text style={styles.questionText}>{question.question_text}</Text>
      </View>

      {/* Options - Compact grid for speed */}
      <View style={styles.optionsGrid}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={getOptionStyle(option)}
            onPress={() => {
              if (!showFeedback) { haptics.selection(); onAnswer(option.id); }
            }}
            disabled={showFeedback || timeLeft === 0}
            activeOpacity={0.7}
          >
            <View style={[styles.optionLetter, { backgroundColor: themeColor + '18' }]}>
              <Text style={[styles.optionLetterText, { color: themeColor }]}>
                {String.fromCharCode(65 + index)}
              </Text>
            </View>
            <Text style={styles.optionText} numberOfLines={2}>
              {option.text}
            </Text>
            {showFeedback && option.id === question.correct_answer && (
              <View style={styles.correctBadge}>
                <Text style={styles.badgeText}>✓</Text>
              </View>
            )}
            {showFeedback && selectedAnswer === option.id && option.id !== question.correct_answer && (
              <View style={styles.wrongBadge}>
                <Text style={styles.badgeText}>✗</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Time's up message */}
      {timeLeft === 0 && !selectedAnswer && (
        <View style={styles.timeUpContainer}>
          <Text style={styles.timeUpText}>Time's up!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  timerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  timerIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerIconText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  timerBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  timerCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  timerText: {
    fontSize: 22,
    fontWeight: '800',
  },
  progressContainer: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 26,
    textAlign: 'center',
  },
  optionsGrid: {
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  optionSelected: {
    borderWidth: 2,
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
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionLetterText: {
    fontSize: 14,
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A2E',
    lineHeight: 20,
    fontWeight: '500',
  },
  correctBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  wrongBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  timeUpContainer: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 16,
    backgroundColor: '#FEE2E2',
    borderRadius: 14,
  },
  timeUpText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#DC2626',
  },
});
