import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion } from '../../types';

const { width } = Dimensions.get('window');

interface ThisOrThatQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
}

export default function ThisOrThatQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: ThisOrThatQuestionProps) {
  const options = question.this_or_that_options || question.options || [];
  
  // Ensure we have exactly 2 options
  const optionA = options[0];
  const optionB = options[1];

  if (!optionA || !optionB) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Invalid question format</Text>
      </View>
    );
  }

  const getOptionStyle = (optionId: string) => {
    const isSelected = selectedAnswer === optionId;
    const isCorrectOption = optionId === question.correct_answer;

    if (!showFeedback) {
      if (isSelected) {
        return [styles.optionCard, styles.optionSelected, { borderColor: themeColor }];
      }
      return styles.optionCard;
    }

    if (isCorrectOption) {
      return [styles.optionCard, styles.optionCorrect];
    }
    if (isSelected && !isCorrectOption) {
      return [styles.optionCard, styles.optionWrong];
    }
    return [styles.optionCard, styles.optionFaded];
  };

  return (
    <View style={styles.container}>
      {/* Question Card */}
      <View style={styles.questionCard}>
        <View style={[styles.typeTag, { backgroundColor: themeColor + '18' }]}>
          <Text style={[styles.typeTagText, { color: themeColor }]}>This or That</Text>
        </View>
        
        <Text style={styles.questionText}>{question.question_text}</Text>
        
        {question.question_subtext && (
          <Text style={styles.questionSubtext}>{question.question_subtext}</Text>
        )}
      </View>

      {/* VS Section */}
      <View style={styles.vsContainer}>
        {/* Option A */}
        <TouchableOpacity
          style={getOptionStyle(optionA.id)}
          onPress={() => {
          if (!showFeedback) { haptics.selection(); onAnswer(optionA.id); }
        }}
          disabled={showFeedback}
          activeOpacity={0.8}
        >
          {optionA.image_url && (
            <Image 
              source={{ uri: optionA.image_url }}
              style={styles.optionImage}
              resizeMode="cover"
            />
          )}
          <View style={styles.optionContent}>
            <View style={[styles.optionBadge, { backgroundColor: themeColor + '18' }]}>
              <Text style={[styles.optionBadgeText, { color: themeColor }]}>A</Text>
            </View>
            <Text style={styles.optionText}>{optionA.text}</Text>
          </View>
          {showFeedback && optionA.id === question.correct_answer && (
            <View style={styles.correctIndicator}>
              <Text style={styles.correctIndicatorText}>✓</Text>
            </View>
          )}
          {showFeedback && selectedAnswer === optionA.id && optionA.id !== question.correct_answer && (
            <View style={styles.wrongIndicator}>
              <Text style={styles.wrongIndicatorText}>✗</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* VS Badge */}
        <View style={[styles.vsBadge, { backgroundColor: themeColor }]}>
          <Text style={styles.vsText}>VS</Text>
        </View>

        {/* Option B */}
        <TouchableOpacity
          style={getOptionStyle(optionB.id)}
          onPress={() => {
          if (!showFeedback) { haptics.selection(); onAnswer(optionB.id); }
        }}
          disabled={showFeedback}
          activeOpacity={0.8}
        >
          {optionB.image_url && (
            <Image 
              source={{ uri: optionB.image_url }}
              style={styles.optionImage}
              resizeMode="cover"
            />
          )}
          <View style={styles.optionContent}>
            <View style={[styles.optionBadge, { backgroundColor: themeColor + '18' }]}>
              <Text style={[styles.optionBadgeText, { color: themeColor }]}>B</Text>
            </View>
            <Text style={styles.optionText}>{optionB.text}</Text>
          </View>
          {showFeedback && optionB.id === question.correct_answer && (
            <View style={styles.correctIndicator}>
              <Text style={styles.correctIndicatorText}>✓</Text>
            </View>
          )}
          {showFeedback && selectedAnswer === optionB.id && optionB.id !== question.correct_answer && (
            <View style={styles.wrongIndicator}>
              <Text style={styles.wrongIndicatorText}>✗</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Instruction text */}
      {!showFeedback && (
        <View style={styles.instructionContainer}>
          <Text style={styles.instructionText}>Choose the better option</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    textAlign: 'center',
    marginTop: 40,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 22,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  typeTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 14,
  },
  typeTagText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 28,
    textAlign: 'center',
  },
  questionSubtext: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 20,
  },
  vsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  optionCard: {
    width: width - 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 3,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  optionSelected: {
    borderWidth: 3,
    transform: [{ scale: 1.02 }],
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
  optionImage: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginBottom: 14,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  optionBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionBadgeText: {
    fontSize: 18,
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 24,
  },
  correctIndicator: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  correctIndicatorText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  wrongIndicator: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wrongIndicatorText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  vsBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  vsText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  instructionContainer: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
  },
  instructionText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
});
