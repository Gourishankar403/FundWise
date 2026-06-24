import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion } from '../../types';

interface FillBlankQuestionProps {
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

export default function FillBlankQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: FillBlankQuestionProps) {
  // Shuffle options once per question
  const shuffledOptions = useMemo(() => {
    const opts = question.fill_options || [];
    return shuffleArray(opts);
  }, [question.id]);

  const options = shuffledOptions;
  const template = question.fill_template || '';
  
  // Parse template to get parts before and after blank
  const parts = template.split('___blank___');
  const beforeBlank = parts[0] || '';
  const afterBlank = parts[1] || '';

  const getOptionStyle = (option: string) => {
    const isSelected = selectedAnswer === option;
    const isCorrectOption = option === question.fill_correct;

    if (!showFeedback) {
      return isSelected 
        ? [styles.wordOption, styles.wordOptionSelected, { backgroundColor: themeColor, borderColor: themeColor }]
        : styles.wordOption;
    }

    if (isCorrectOption) {
      return [styles.wordOption, styles.wordOptionCorrect];
    }
    if (isSelected && !isCorrectOption) {
      return [styles.wordOption, styles.wordOptionWrong];
    }
    return [styles.wordOption, styles.wordOptionFaded];
  };

  const getBlankStyle = () => {
    if (!selectedAnswer) return styles.blankEmpty;
    if (!showFeedback) return [styles.blankFilled, { backgroundColor: themeColor + '15', borderColor: themeColor }];
    return isCorrect ? styles.blankCorrect : styles.blankWrong;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Question Card */}
      <View style={styles.questionCard}>
        <View style={[styles.typeTag, { backgroundColor: themeColor + '18' }]}>
          <Text style={[styles.typeTagText, { color: themeColor }]}>Fill in the Blank</Text>
        </View>
        
        <Text style={styles.questionText}>{question.question_text}</Text>
      </View>
      
      {/* Sentence with blank */}
      <View style={styles.sentenceContainer}>
        <View style={styles.sentenceCard}>
          <View style={styles.sentenceRow}>
            <Text style={styles.sentenceText}>{beforeBlank}</Text>
            <View style={[styles.blankContainer, getBlankStyle()]}>
              <Text style={[
                styles.blankText,
                selectedAnswer && !showFeedback && { color: themeColor },
                showFeedback && isCorrect && styles.blankTextCorrect,
                showFeedback && !isCorrect && styles.blankTextWrong,
              ]}>
                {selectedAnswer || '____'}
              </Text>
            </View>
            <Text style={styles.sentenceText}>{afterBlank}</Text>
          </View>
        </View>
        
        {/* Show correct answer if wrong */}
        {showFeedback && !isCorrect && (
          <View style={styles.correctAnswerBox}>
            <Text style={styles.correctAnswerLabel}>Correct answer:</Text>
            <Text style={styles.correctAnswerText}>{question.fill_correct}</Text>
          </View>
        )}
      </View>
      
      {/* Word options */}
      <View style={styles.optionsSection}>
        <Text style={styles.optionsLabel}>Choose the correct word:</Text>
        <View style={styles.wordOptionsContainer}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={getOptionStyle(option)}
              onPress={() => {
                if (!showFeedback) { haptics.selection(); onAnswer(option); }
              }}
              disabled={showFeedback}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.wordOptionText,
                selectedAnswer === option && !showFeedback && styles.wordOptionTextSelected,
                showFeedback && option === question.fill_correct && styles.wordOptionTextCorrect,
                showFeedback && selectedAnswer === option && option !== question.fill_correct && styles.wordOptionTextWrong,
              ]}>
                {option}
              </Text>
              {showFeedback && option === question.fill_correct && (
                <View style={styles.correctBadge}>
                  <Text style={styles.correctBadgeText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {/* Hint */}
      {question.hint && !showFeedback && (
        <View style={[styles.hintCard, { borderColor: themeColor + '40' }]}>
          <View style={[styles.hintBadge, { backgroundColor: themeColor }]}>
            <Text style={styles.hintBadgeText}>Hint</Text>
          </View>
          <Text style={styles.hintText}>{question.hint}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  typeTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 12,
  },
  typeTagText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 26,
  },
  sentenceContainer: {
    marginBottom: 24,
  },
  sentenceCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 22,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  sentenceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  sentenceText: {
    fontSize: 17,
    color: '#1A1A2E',
    lineHeight: 32,
    flexWrap: 'wrap',
  },
  blankContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 2,
    borderStyle: 'solid',
    marginHorizontal: 6,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blankEmpty: {
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  blankFilled: {
    borderStyle: 'solid',
  },
  blankCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: '#22C55E',
    borderStyle: 'solid',
  },
  blankWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
    borderStyle: 'solid',
  },
  blankText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#94A3B8',
  },
  blankTextCorrect: {
    color: '#22C55E',
  },
  blankTextWrong: {
    color: '#EF4444',
    textDecorationLine: 'line-through',
  },
  correctAnswerBox: {
    backgroundColor: '#DCFCE7',
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  correctAnswerLabel: {
    fontSize: 14,
    color: '#166534',
    fontWeight: '500',
  },
  correctAnswerText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#15803D',
  },
  optionsSection: {
    marginBottom: 20,
  },
  optionsLabel: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 14,
    fontWeight: '600',
  },
  wordOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  wordOption: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  wordOptionSelected: {
  },
  wordOptionCorrect: {
    backgroundColor: '#DCFCE7',
    borderColor: '#22C55E',
  },
  wordOptionWrong: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
  },
  wordOptionFaded: {
    opacity: 0.5,
  },
  wordOptionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  wordOptionTextSelected: {
    color: '#FFFFFF',
  },
  wordOptionTextCorrect: {
    color: '#166534',
  },
  wordOptionTextWrong: {
    color: '#991B1B',
    textDecorationLine: 'line-through',
  },
  correctBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  correctBadgeText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  hintCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FAFAFA',
    padding: 16,
    borderRadius: 14,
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
