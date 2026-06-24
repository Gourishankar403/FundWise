import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion, MatchingPair } from '../../types';

const { width } = Dimensions.get('window');

interface MatchingQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: Record<string, string>) => void;
  selectedAnswer: Record<string, string> | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
}

export default function MatchingQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: MatchingQuestionProps) {
  const pairs = question.matching_pairs || [];
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [shuffledRight, setShuffledRight] = useState<string[]>([]);

  // Shuffle right options on mount
  useEffect(() => {
    const rights = pairs.map(p => p.right);
    setShuffledRight(shuffleArray(rights));
  }, []);

  const shuffleArray = (arr: string[]) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleLeftSelect = (left: string) => {
    if (showFeedback || matches[left]) return;
    haptics.selection();
    setSelectedLeft(selectedLeft === left ? null : left);
  };

  const handleRightSelect = (right: string) => {
    if (showFeedback || !selectedLeft) return;
    
    // Check if right is already matched
    const isRightUsed = Object.values(matches).includes(right);
    if (isRightUsed) return;
    
    haptics.selection();
    const newMatches = { ...matches, [selectedLeft]: right };
    setMatches(newMatches);
    setSelectedLeft(null);
    
    // Auto submit when all matched
    if (Object.keys(newMatches).length === pairs.length) {
      onAnswer(newMatches);
    }
  };

  const handleUnmatch = (left: string) => {
    if (showFeedback) return;
    haptics.selection();
    const newMatches = { ...matches };
    delete newMatches[left];
    setMatches(newMatches);
  };

  const isLeftMatched = (left: string) => !!matches[left];
  const isRightMatched = (right: string) => Object.values(matches).includes(right);
  
  const getMatchColor = (left: string) => {
    if (!showFeedback || !matches[left]) return themeColor;
    const pair = pairs.find(p => p.left === left);
    return matches[left] === pair?.right ? '#22C55E' : '#EF4444';
  };

  const correctAnswerMap = pairs.reduce((acc, pair) => {
    acc[pair.left] = pair.right;
    return acc;
  }, {} as Record<string, string>);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Question Card */}
      <View style={styles.questionCard}>
        <View style={[styles.typeTag, { backgroundColor: themeColor + '18' }]}>
          <Text style={[styles.typeTagText, { color: themeColor }]}>Match the Pairs</Text>
        </View>
        <Text style={styles.questionText}>{question.question_text}</Text>
        {question.question_subtext && (
          <Text style={styles.questionSubtext}>{question.question_subtext}</Text>
        )}
      </View>
      
      {/* Instructions */}
      <View style={styles.instructionBar}>
        <View style={[styles.stepIndicator, selectedLeft ? styles.stepActive : null, selectedLeft ? { backgroundColor: themeColor } : null]}>
          <Text style={[styles.stepNumber, selectedLeft && styles.stepNumberActive]}>1</Text>
        </View>
        <Text style={styles.instructionText}>
          {selectedLeft ? 'Now select the matching definition' : 'Select a term to start'}
        </Text>
        <View style={[styles.stepIndicator, !selectedLeft && Object.keys(matches).length > 0 ? styles.stepActive : null, !selectedLeft && Object.keys(matches).length > 0 ? { backgroundColor: themeColor } : null]}>
          <Text style={[styles.stepNumber, !selectedLeft && Object.keys(matches).length > 0 && styles.stepNumberActive]}>2</Text>
        </View>
      </View>
      
      {/* Matching area */}
      <View style={styles.matchingArea}>
        {/* Left column - Terms */}
        <View style={styles.column}>
          <Text style={styles.columnTitle}>TERMS</Text>
          {pairs.map((pair) => (
            <TouchableOpacity
              key={pair.id}
              style={[
                styles.item,
                styles.leftItem,
                selectedLeft === pair.left && [styles.itemSelected, { borderColor: themeColor, backgroundColor: themeColor + '10' }],
                isLeftMatched(pair.left) && [styles.itemMatched, { backgroundColor: getMatchColor(pair.left) + '15', borderColor: getMatchColor(pair.left) }],
              ]}
              onPress={() => isLeftMatched(pair.left) ? handleUnmatch(pair.left) : handleLeftSelect(pair.left)}
              disabled={showFeedback}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.itemText,
                isLeftMatched(pair.left) && { color: getMatchColor(pair.left), fontWeight: '600' }
              ]}>
                {pair.left}
              </Text>
              {isLeftMatched(pair.left) && (
                <View style={[styles.matchBadge, { backgroundColor: getMatchColor(pair.left) }]}>
                  <Text style={styles.matchBadgeText}>
                    {showFeedback ? (matches[pair.left] === correctAnswerMap[pair.left] ? '✓' : '✗') : '✓'}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Connection visual */}
        <View style={styles.connectionArea}>
          <View style={[styles.connectionLine, { backgroundColor: themeColor + '25' }]} />
        </View>
        
        {/* Right column - Definitions */}
        <View style={styles.column}>
          <Text style={styles.columnTitle}>DEFINITIONS</Text>
          {shuffledRight.map((right, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.item,
                styles.rightItem,
                isRightMatched(right) && styles.itemMatchedRight,
                selectedLeft && !isRightMatched(right) && [styles.itemHighlight, { borderColor: themeColor }],
              ]}
              onPress={() => handleRightSelect(right)}
              disabled={showFeedback || isRightMatched(right) || !selectedLeft}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.itemText,
                styles.rightItemText,
                isRightMatched(right) && styles.itemTextMatched
              ]}>
                {right}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {/* Progress indicator */}
      <View style={styles.progressSection}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { 
                width: `${(Object.keys(matches).length / pairs.length) * 100}%`,
                backgroundColor: themeColor 
              }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>
          {Object.keys(matches).length} of {pairs.length} matched
        </Text>
      </View>
      
      {/* Reset button */}
      {Object.keys(matches).length > 0 && !showFeedback && (
        <TouchableOpacity 
          style={styles.resetButton}
          onPress={() => setMatches({})}
        >
          <Text style={styles.resetButtonText}>Reset All</Text>
        </TouchableOpacity>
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
    padding: 20,
    marginBottom: 16,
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
    marginBottom: 10,
  },
  typeTagText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1A1A2E',
    lineHeight: 25,
  },
  questionSubtext: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
  },
  instructionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 10,
  },
  stepIndicator: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepActive: {
  },
  stepNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
  },
  stepNumberActive: {
    color: '#FFFFFF',
  },
  instructionText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
  },
  matchingArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    width: (width - 76) / 2,
  },
  columnTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    textAlign: 'center',
  },
  connectionArea: {
    width: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  connectionLine: {
    width: 4,
    height: '80%',
    borderRadius: 2,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    minHeight: 58,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  leftItem: {
    position: 'relative',
  },
  rightItem: {
  },
  itemSelected: {
    borderWidth: 2,
    transform: [{ scale: 1.02 }],
  },
  itemMatched: {
    borderWidth: 2,
  },
  itemMatchedRight: {
    opacity: 0.45,
    backgroundColor: '#F1F5F9',
  },
  itemHighlight: {
    borderStyle: 'dashed',
    borderWidth: 2,
  },
  itemText: {
    fontSize: 13,
    color: '#1A1A2E',
    fontWeight: '500',
    lineHeight: 18,
  },
  rightItemText: {
    fontSize: 12,
  },
  itemTextMatched: {
    color: '#94A3B8',
  },
  matchBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  matchBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressSection: {
    alignItems: 'center',
    marginTop: 24,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  resetButton: {
    alignSelf: 'center',
    marginTop: 18,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  resetButtonText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
});
