import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  Animated,
  Dimensions,
} from 'react-native';
import { haptics } from '../../lib/haptics';
import { LevelQuestion } from '../../types';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;

interface SwipeQuestionProps {
  question: LevelQuestion;
  onAnswer: (answer: string) => void;
  selectedAnswer: string | null;
  showFeedback: boolean;
  isCorrect: boolean;
  themeColor: string;
}

export default function SwipeQuestion({
  question,
  onAnswer,
  selectedAnswer,
  showFeedback,
  isCorrect,
  themeColor,
}: SwipeQuestionProps) {
  const translateX = useRef(new Animated.Value(0)).current;

  const resetPosition = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
      tension: 40,
      friction: 7,
    }).start();
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    haptics.selection();
    const answer = direction === 'right' ? 'yes' : 'no';
    onAnswer(answer);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !showFeedback,
      onMoveShouldSetPanResponder: () => !showFeedback,
      onPanResponderMove: (_, gestureState) => {
        if (showFeedback) return;
        translateX.setValue(gestureState.dx);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (showFeedback) {
          resetPosition();
          return;
        }

        if (gestureState.dx > SWIPE_THRESHOLD) {
          Animated.timing(translateX, {
            toValue: width,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            handleSwipe('right');
            resetPosition();
          });
        } else if (gestureState.dx < -SWIPE_THRESHOLD) {
          Animated.timing(translateX, {
            toValue: -width,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            handleSwipe('left');
            resetPosition();
          });
        } else {
          resetPosition();
        }
      },
    })
  ).current;

  const cardStyle = {
    transform: [
      { translateX },
      {
        rotate: translateX.interpolate({
          inputRange: [-width, 0, width],
          outputRange: ['-12deg', '0deg', '12deg'],
        }),
      },
    ],
  };

  const leftOpacity = translateX.interpolate({
    inputRange: [-SWIPE_THRESHOLD, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const rightOpacity = translateX.interpolate({
    inputRange: [0, SWIPE_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const showResult = showFeedback && selectedAnswer;

  return (
    <View style={styles.container}>
      {/* Question Card */}
      <View style={styles.headerCard}>
        <View style={[styles.typeTag, { backgroundColor: themeColor + '18' }]}>
          <Text style={[styles.typeTagText, { color: themeColor }]}>
            Swipe to Answer
          </Text>
        </View>
        <Text style={styles.questionText}>{question.question_text}</Text>
        {question.question_subtext && (
          <Text style={styles.questionSubtext}>{question.question_subtext}</Text>
        )}
      </View>

      {/* Instructions */}
      <View style={styles.instructionsRow}>
        <View style={styles.instructionItem}>
          <View style={[styles.arrowBadge, styles.leftArrowBadge]}>
            <Text style={styles.arrowText}>←</Text>
          </View>
          <Text style={styles.instructionText}>NO</Text>
        </View>
        <View style={styles.instructionItem}>
          <Text style={styles.instructionText}>YES</Text>
          <View style={[styles.arrowBadge, styles.rightArrowBadge]}>
            <Text style={styles.arrowText}>→</Text>
          </View>
        </View>
      </View>

      {/* Swipe Zone */}
      <View style={styles.swipeZone}>
        {/* Left indicator */}
        <Animated.View style={[styles.sideIndicator, styles.leftIndicator, { opacity: leftOpacity }]}>
          <View style={styles.indicatorCircle}>
            <Text style={styles.indicatorIcon}>✗</Text>
          </View>
          <Text style={styles.indicatorLabel}>NO</Text>
        </Animated.View>

        {/* Right indicator */}
        <Animated.View style={[styles.sideIndicator, styles.rightIndicator, { opacity: rightOpacity }]}>
          <View style={[styles.indicatorCircle, styles.rightIndicatorCircle]}>
            <Text style={[styles.indicatorIcon, styles.rightIndicatorIcon]}>✓</Text>
          </View>
          <Text style={[styles.indicatorLabel, styles.rightIndicatorLabel]}>YES</Text>
        </Animated.View>

        {/* Swipe card */}
        <Animated.View
          style={[styles.swipeCard, cardStyle]}
          {...panResponder.panHandlers}
        >
          <View style={styles.cardContent}>
            <View style={[styles.cardIcon, { backgroundColor: themeColor + '18' }]}>
              <Text style={[styles.cardIconText, { color: themeColor }]}>?</Text>
            </View>
            <Text style={styles.cardText}>
              {showResult
                ? selectedAnswer === question.correct_answer
                  ? 'Correct!'
                  : 'Not quite!'
                : 'Drag left or right'}
            </Text>
            {!showResult && (
              <View style={styles.dragHint}>
                <View style={styles.dragLine} />
                <View style={[styles.dragCircle, { backgroundColor: themeColor }]} />
                <View style={styles.dragLine} />
              </View>
            )}
          </View>
        </Animated.View>
      </View>

      {/* Explanation */}
      {showResult && question.explanation && (
        <View style={[styles.explanationCard, { borderColor: isCorrect ? '#22C55E' : '#EF4444' }]}>
          <View style={[styles.explanationHeader, { backgroundColor: isCorrect ? '#22C55E' : '#EF4444' }]}>
            <Text style={styles.explanationHeaderText}>Explanation</Text>
          </View>
          <Text style={styles.explanationText}>{question.explanation}</Text>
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
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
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
    fontSize: 13,
    color: '#64748B',
    marginTop: 8,
    lineHeight: 19,
  },
  instructionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  arrowBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftArrowBadge: {
    backgroundColor: '#FEE2E2',
  },
  rightArrowBadge: {
    backgroundColor: '#DCFCE7',
  },
  arrowText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A2E',
  },
  instructionText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.5,
  },
  swipeZone: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 200,
  },
  swipeCard: {
    width: width * 0.78,
    height: width * 0.48,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  cardIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardIconText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  cardText: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    fontWeight: '500',
  },
  dragHint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 8,
  },
  dragLine: {
    width: 40,
    height: 3,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
  },
  dragCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  sideIndicator: {
    position: 'absolute',
    top: '50%',
    marginTop: -50,
    alignItems: 'center',
  },
  leftIndicator: {
    left: 8,
  },
  rightIndicator: {
    right: 8,
  },
  indicatorCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  rightIndicatorCircle: {
    backgroundColor: '#DCFCE7',
  },
  indicatorIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  rightIndicatorIcon: {
    color: '#22C55E',
  },
  indicatorLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EF4444',
    letterSpacing: 0.5,
  },
  rightIndicatorLabel: {
    color: '#22C55E',
  },
  explanationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 20,
    borderWidth: 2,
  },
  explanationHeader: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  explanationHeaderText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  explanationText: {
    fontSize: 14,
    color: '#1A1A2E',
    lineHeight: 21,
    padding: 16,
  },
});
