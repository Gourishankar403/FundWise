import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion } from '../../types';

const { width } = Dimensions.get('window');

interface TrueFalseQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
}

export default function TrueFalseQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: TrueFalseQuestionProps) {
  const isMythFact = question.question_type === 'myth_fact';
  const leftValue = isMythFact ? 'myth' : 'true';
  const rightValue = isMythFact ? 'fact' : 'false';
  const leftLabel = isMythFact ? 'MYTH' : 'TRUE';
  const rightLabel = isMythFact ? 'FACT' : 'FALSE';

  const getButtonStyle = (value: string) => {
    const isSelected = selectedAnswer === value;
    const isCorrectValue = question.correct_answer === value;
    const isLeft = value === leftValue;

    if (!showFeedback) {
      if (isSelected) {
        return [
          styles.button,
          isLeft ? styles.leftButton : styles.rightButton,
          styles.buttonSelected,
          { borderColor: isLeft ? '#22C55E' : '#EF4444' }
        ];
      }
      return [styles.button, isLeft ? styles.leftButton : styles.rightButton];
    }

    if (isCorrectValue) {
      return [styles.button, isLeft ? styles.leftButton : styles.rightButton, styles.buttonCorrect];
    }
    if (isSelected && !isCorrectValue) {
      return [styles.button, isLeft ? styles.leftButton : styles.rightButton, styles.buttonWrong];
    }
    return [styles.button, isLeft ? styles.leftButton : styles.rightButton, styles.buttonFaded];
  };

  return (
    <View style={styles.container}>
      {/* Question Card */}
      <View style={styles.questionCard}>
        <View style={[styles.typeTag, { backgroundColor: themeColor + '18' }]}>
          <Text style={[styles.typeTagText, { color: themeColor }]}>
            {isMythFact ? 'Myth or Fact' : 'True or False'}
          </Text>
        </View>
        
        <Text style={styles.questionText}>{question.question_text}</Text>
        
        {question.question_subtext && (
          <Text style={styles.questionSubtext}>{question.question_subtext}</Text>
        )}
      </View>
      
      {/* True/False or Myth/Fact Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={getButtonStyle(leftValue)}
          onPress={() => {
          if (!showFeedback) { haptics.selection(); onAnswer(leftValue); }
        }}
          disabled={showFeedback}
          activeOpacity={0.8}
        >
          <View style={[styles.iconCircle, styles.leftIconCircle]}>
            <Text style={styles.iconText}>{isMythFact ? 'M' : 'T'}</Text>
          </View>
          <Text style={[styles.buttonText, styles.leftButtonText]}>{leftLabel}</Text>
          {showFeedback && question.correct_answer === leftValue && (
            <View style={styles.correctIndicator}>
              <Text style={styles.correctIndicatorText}>✓</Text>
            </View>
          )}
        </TouchableOpacity>
        
        <TouchableOpacity
          style={getButtonStyle(rightValue)}
          onPress={() => {
          if (!showFeedback) { haptics.selection(); onAnswer(rightValue); }
        }}
          disabled={showFeedback}
          activeOpacity={0.8}
        >
          <View style={[styles.iconCircle, styles.rightIconCircle]}>
            <Text style={styles.iconText}>{isMythFact ? 'F' : 'F'}</Text>
          </View>
          <Text style={[styles.buttonText, styles.rightButtonText]}>{rightLabel}</Text>
          {showFeedback && question.correct_answer === rightValue && (
            <View style={styles.correctIndicator}>
              <Text style={styles.correctIndicatorText}>✓</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
      
      {/* Visual guide */}
      <View style={styles.guideContainer}>
        <View style={styles.guideItem}>
          <View style={[styles.guideDot, styles.leftGuideDot]} />
          <Text style={styles.guideText}>{isMythFact ? 'Not True' : 'Correct'}</Text>
        </View>
        <View style={styles.guideDivider} />
        <View style={styles.guideItem}>
          <View style={[styles.guideDot, styles.rightGuideDot]} />
          <Text style={styles.guideText}>{isMythFact ? 'True' : 'Incorrect'}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  typeTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  typeTagText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 21,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 32,
    textAlign: 'center',
  },
  questionSubtext: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 20,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 32,
  },
  button: {
    width: (width - 72) / 2,
    aspectRatio: 0.95,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
    position: 'relative',
  },
  leftButton: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  rightButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  buttonSelected: {
    borderWidth: 4,
    transform: [{ scale: 1.02 }],
  },
  buttonCorrect: {
    backgroundColor: '#22C55E',
    borderColor: '#16A34A',
  },
  buttonWrong: {
    backgroundColor: '#EF4444',
    borderColor: '#DC2626',
  },
  buttonFaded: {
    opacity: 0.4,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  leftIconCircle: {
    backgroundColor: '#22C55E',
  },
  rightIconCircle: {
    backgroundColor: '#EF4444',
  },
  iconText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
  leftButtonText: {
    color: '#166534',
  },
  rightButtonText: {
    color: '#991B1B',
  },  guideContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  guideDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  leftGuideDot: {
    backgroundColor: '#22C55E',
  },
  rightGuideDot: {
    backgroundColor: '#EF4444',
  },
  guideText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  guideDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 24,
  },
  correctIndicator: {
    position: 'absolute',
    top: -10,
    right: -10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  correctIndicatorText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

