import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion, MCQOption } from '../../types';

interface SelectWrongQuestionProps {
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

export default function SelectWrongQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: SelectWrongQuestionProps) {
  // Shuffle options once per question
  const shuffledOptions = useMemo(() => {
    const opts = question.options || [];
    return shuffleArray(opts);
  }, [question.id]);

  const options = shuffledOptions;

  const getOptionStyle = (option: MCQOption) => {
    const isSelected = selectedAnswer === option.id;
    const isWrongOption = option.id === question.correct_answer; // The "correct" answer is the wrong/false statement

    if (!showFeedback) {
      return isSelected 
        ? [styles.option, styles.optionSelected, { borderColor: '#EF4444', backgroundColor: '#FEF2F2' }] 
        : styles.option;
    }

    if (isWrongOption) {
      // This is the false/wrong statement - highlight it
      return [styles.option, styles.optionTarget];
    }
    if (isSelected && !isWrongOption) {
      // User selected a true statement (wrong choice)
      return [styles.option, styles.optionMistake];
    }
    // These are correct statements
    return [styles.option, styles.optionCorrectStatement];
  };

  const getStatusIcon = (option: MCQOption) => {
    const isSelected = selectedAnswer === option.id;
    const isWrongOption = option.id === question.correct_answer;

    if (!showFeedback) {
      if (isSelected) {
        return (
          <View style={styles.selectedBadge}>
            <Text style={styles.selectedBadgeText}>?</Text>
          </View>
        );
      }
      return null;
    }

    if (isWrongOption) {
      return (
        <View style={styles.wrongBadge}>
          <Text style={styles.badgeText}>FALSE</Text>
        </View>
      );
    }

    return (
      <View style={styles.correctBadge}>
        <Text style={styles.correctBadgeText}>TRUE</Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Warning Header */}
      <View style={styles.warningHeader}>
        <View style={styles.warningIcon}>
          <Text style={styles.warningIconText}>!</Text>
        </View>
        <Text style={styles.warningText}>Find the INCORRECT statement</Text>
      </View>

      {/* Question Card */}
      <View style={styles.questionCard}>
        <View style={[styles.typeTag, { backgroundColor: '#FEF2F2' }]}>
          <Text style={[styles.typeTagText, { color: '#DC2626' }]}>Select the Wrong One</Text>
        </View>
        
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
            if (!showFeedback) { haptics.selection(); onAnswer(option.id); }
          }}
            disabled={showFeedback}
            activeOpacity={0.7}
          >
            {/* Option number */}
            <View style={[styles.optionNumber, { backgroundColor: themeColor + '15' }]}>
              <Text style={[styles.optionNumberText, { color: themeColor }]}>
                {index + 1}
              </Text>
            </View>
            
            {/* Option text */}
            <Text style={styles.optionText}>{option.text}</Text>
            
            {/* Status indicator */}
            {getStatusIcon(option)}
          </TouchableOpacity>
        ))}
      </View>

      {/* Explanation */}
      {showFeedback && question.explanation && (
        <View style={[styles.explanationCard, { borderColor: isCorrect ? '#22C55E' : '#EF4444' }]}>
          <View style={[styles.explanationHeader, { backgroundColor: isCorrect ? '#22C55E' : '#EF4444' }]}>
            <Text style={styles.explanationHeaderText}>
              {isCorrect ? 'Well spotted!' : 'Not quite right'}
            </Text>
          </View>
          <Text style={styles.explanationText}>{question.explanation}</Text>
        </View>
      )}
      
      {/* Hint */}
      {question.hint && !showFeedback && (
        <View style={styles.hintCard}>
          <View style={styles.hintBadge}>
            <Text style={styles.hintBadgeText}>Tip</Text>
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
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    gap: 10,
  },
  warningIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  warningIconText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  warningText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#DC2626',
    letterSpacing: 0.3,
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
  questionSubtext: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 10,
    lineHeight: 20,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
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
  optionTarget: {
    backgroundColor: '#FEE2E2',
    borderColor: '#EF4444',
    borderWidth: 2,
  },
  optionMistake: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    borderWidth: 2,
  },
  optionCorrectStatement: {
    backgroundColor: '#DCFCE7',
    borderColor: '#22C55E',
    opacity: 0.8,
  },
  optionNumber: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  optionNumberText: {
    fontSize: 16,
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A2E',
    lineHeight: 22,
    fontWeight: '500',
  },
  selectedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  selectedBadgeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  wrongBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 10,
  },
  correctBadge: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 10,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  correctBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  explanationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 24,
    borderWidth: 2,
  },
  explanationHeader: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  explanationHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  explanationText: {
    fontSize: 14,
    color: '#1A1A2E',
    lineHeight: 22,
    padding: 16,
  },
  hintCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFBEB',
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  hintBadge: {
    backgroundColor: '#F59E0B',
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
    color: '#92400E',
    flex: 1,
    lineHeight: 20,
  },
});
